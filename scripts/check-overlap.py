"""Originality guard: flags passages in the notes that match a private source text.

Compares every note against a plain-text reference (for example, text extracted
from a book you studied) using word n-grams. The reference stays on your machine:
keep it under _private/ (git-ignored) and never commit it.

Usage:
    python scripts/check-overlap.py _private/reference.txt [--n 8] [--max 0.02]

Exits with status 1 if any note shares more than --max of its n-grams with the
reference, and prints the matching passages so they can be rewritten.
"""
import argparse
import pathlib
import re
import sys
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "src" / "content" / "docs"


def words(text: str) -> list[str]:
    text = unicodedata.normalize("NFKC", text).lower()
    return re.findall(r"[\wÀ-ÿ]+", text)


def strip_mdx(text: str) -> str:
    text = re.sub(r"^---.*?---", " ", text, flags=re.S)  # frontmatter
    text = re.sub(r"^import .*$", " ", text, flags=re.M)  # imports
    text = re.sub(r"```.*?```", " ", text, flags=re.S)  # code and diagrams
    return text


def ngrams(tokens: list[str], n: int) -> set[tuple[str, ...]]:
    return {tuple(tokens[i : i + n]) for i in range(len(tokens) - n + 1)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("reference", type=pathlib.Path)
    ap.add_argument("--n", type=int, default=8, help="n-gram size in words")
    ap.add_argument("--max", type=float, default=0.02, help="max shared ratio per note")
    args = ap.parse_args()

    ref = ngrams(words(args.reference.read_text(encoding="utf-8")), args.n)
    failed = False
    for note in sorted(DOCS.rglob("*.md*")):
        tokens = words(strip_mdx(note.read_text(encoding="utf-8")))
        grams = ngrams(tokens, args.n)
        if not grams:
            continue
        shared = grams & ref
        ratio = len(shared) / len(grams)
        status = "FAIL" if ratio > args.max else "ok"
        failed |= status == "FAIL"
        print(f"{status:4} {ratio:6.2%}  {note.relative_to(ROOT)}")
        for gram in list(shared)[:5]:
            print(f"        ~ {' '.join(gram)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
