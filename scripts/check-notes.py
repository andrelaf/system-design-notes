"""Style guard: checks that every note follows the house pattern.

The rules mirror .claude/skills/nova-nota/SKILL.md. Run from the repo root:

    python scripts/check-notes.py            # all notes
    python scripts/check-notes.py data/cdc   # only these slugs (PT and EN)

Exits with status 1 when any error is found. Warnings do not fail the run.
"""
import posixpath
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "src" / "content" / "docs"
LEVELS = {"fundamental", "intermediate", "advanced"}
DIAGRAMS = ("flowchart LR", "flowchart TB", "sequenceDiagram", "stateDiagram-v2", "quadrantChart")
# Note kinds: which components each one must use.
KIND_RULES = {
    "concept": ["TLDR", "Tradeoffs", "WhenToUse", "Pitfall", "Flashcards", "Related"],
    "case-study": ["TLDR", "Tradeoffs", "Pitfall", "Flashcards", "Related"],
    "reference": ["TLDR", "Flashcards", "Related"],
}
HEADINGS = {
    "pt": ("## Perguntas para treinar", "## Para aprofundar"),
    "en": ("## Practice questions", "## Further reading"),
}
CARDS = 4


def kind_of(slug):
    if slug.startswith("case-studies/"):
        return "case-study"
    if slug.startswith(("toolbox/", "exercises/")):
        return "reference"
    return "concept"


def frontmatter(src):
    m = re.match(r"---\n(.*?)\n---\n", src, re.S)
    if not m:
        return {}
    fm = {}
    for key in ("title", "description", "level"):
        k = re.search(rf"^{key}:\s*(.+)$", m.group(1), re.M)
        if k:
            fm[key] = k.group(1).strip()
    order = re.search(r"^\s+order:\s*(\d+)", m.group(1), re.M)
    fm["order"] = int(order.group(1)) if order else None
    return fm


def mermaid_blocks(src):
    return re.findall(r"```mermaid\n(.*?)```", src, re.S)


def check(slug, lang, path, errors, warnings):
    src = path.read_text(encoding="utf-8")
    where = f"{'en/' if lang == 'en' else ''}{slug}"

    def err(msg):
        errors.append(f"{where}: {msg}")

    def warn(msg):
        warnings.append(f"{where}: {msg}")

    fm = frontmatter(src)
    for key in ("title", "description", "level"):
        if key not in fm:
            err(f"frontmatter sem '{key}'")
    if fm.get("level") and fm["level"] not in LEVELS:
        err(f"level inválido: {fm['level']}")
    if fm.get("order") is None:
        err("frontmatter sem sidebar.order")
    if len(fm.get("description", "")) > 170:
        warn("description longa (>170 caracteres)")

    depth = "../../../../components" if lang == "en" else "../../../components"
    if f"from '{depth}'" not in src:
        err(f"import dos componentes deve vir de '{depth}'")

    body = re.sub(r"^---\n.*?\n---\n", "", src, flags=re.S)
    body = re.sub(r"^import .*$", "", body, flags=re.M).lstrip()
    if not body.startswith("<TLDR>"):
        err("a nota deve começar pelo <TLDR>")

    for comp in KIND_RULES[kind_of(slug)]:
        if f"<{comp}" not in src:
            err(f"falta o componente <{comp}>")

    practice, further = HEADINGS[lang]
    if "<Flashcards" in src and practice not in src:
        err(f"falta o título '{practice}' antes dos flashcards")
    if further not in src:
        err(f"falta a seção '{further}'")
    elif not src.rstrip().split("\n## ")[-1].startswith(further[3:]):
        err(f"'{further}' deve ser a última seção")
    pos = {c: src.find(f"<{c}") for c in ("Flashcards", "Related")}
    if pos["Flashcards"] > -1 and pos["Related"] > -1 and pos["Related"] < pos["Flashcards"]:
        err("<Related> deve vir depois de <Flashcards>")

    cards = len(re.findall(r"\{\s*q:", src))
    if "<Flashcards" in src and cards != CARDS:
        warn(f"{cards} flashcards (o padrão é {CARDS})")

    for i, block in enumerate(mermaid_blocks(src), 1):
        first = block.strip().split("\n")[0].strip()
        if not first.startswith(DIAGRAMS):
            err(f"diagrama {i}: tipo '{first}' fora do padrão {DIAGRAMS}")
        if "accTitle" not in block:
            err(f"diagrama {i}: sem accTitle (rode scripts/mermaid-a11y.py)")
        if re.search(r"^\s*(classDef|style|linkStyle)\b|:::", block, re.M):
            err(f"diagrama {i}: não use cores/estilos próprios; o tema cuida disso")
        if first.startswith("flowchart"):
            groups = set(re.findall(r"subgraph\s+(\w+)", block))
            # accDescr text is prose, not nodes.
            graph = re.sub(r"^\s*acc(Title|Descr):.*$", "", block, flags=re.M)
            nodes = set(re.findall(r"\b([A-Za-z]\w*)\s*(?:\[|\(|\{)", graph)) - groups
            if len(nodes) > 12:
                warn(f"diagrama {i}: {len(nodes)} nós; o limite é 12, divida em dois")
            bare = re.findall(r"\b[A-Za-z]\w*(\[[^\"\[(][^\]]*\])", block)
            if bare:
                warn(f"diagrama {i}: rótulos sem aspas {bare[:3]}")

    # Relative links must point to an existing note.
    note_dir = posixpath.join("/", slug) + "/"
    for link in re.findall(r"\]\((\.{1,2}/[^)#\s]*)", src):
        target = posixpath.normpath(posixpath.join(note_dir, link)).strip("/")
        if not ((DOCS / f"{target}.mdx").exists() or (DOCS / f"{target}.md").exists() or (DOCS / target / "index.mdx").exists()):
            err(f"link relativo quebrado: {link}")

    for rel in re.findall(r"<Related slugs=\{\[(.*?)\]\}", src, re.S):
        for s in re.findall(r"'([^']+)'", rel):
            if not (DOCS / f"{s}.mdx").exists():
                warn(f"Related aponta para nota inexistente: {s}")

    return {
        "level": fm.get("level"),
        "order": fm.get("order"),
        "diagrams": len(mermaid_blocks(src)),
        "cards": cards,
        "related": re.findall(r"<Related slugs=\{\[(.*?)\]\}", src, re.S),
    }


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    only = set(a.strip("/") for a in sys.argv[1:])
    errors, warnings = [], []
    pt = {p.relative_to(DOCS).with_suffix("").as_posix() for p in DOCS.glob("*/*.mdx") if p.parent.name != "en"}
    en = {p.relative_to(DOCS / "en").with_suffix("").as_posix() for p in (DOCS / "en").glob("*/*.mdx")}
    for slug in sorted(pt ^ en):
        if not only or slug in only:
            errors.append(f"{slug}: existe só em {'PT' if slug in pt else 'EN'}; toda nota precisa das duas línguas")
    for slug in sorted(pt & en):
        if only and slug not in only:
            continue
        if slug == "toolbox/glossary":
            continue
        a = check(slug, "pt", DOCS / f"{slug}.mdx", errors, warnings)
        b = check(slug, "en", DOCS / "en" / f"{slug}.mdx", errors, warnings)
        for key in ("level", "order", "diagrams", "cards", "related"):
            if a[key] != b[key]:
                errors.append(f"{slug}: PT e EN diferem em '{key}' ({a[key]} x {b[key]})")
    for w in warnings:
        print("aviso:", w)
    for e in errors:
        print("ERRO: ", e)
    checked = len(only) if only else len(pt & en)
    print(f"\n{checked} nota(s) verificada(s): {len(errors)} erro(s), {len(warnings)} aviso(s).")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
