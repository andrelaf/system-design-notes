"""Add accTitle/accDescr to every Mermaid block in the docs (run from src/content/docs)."""
import glob
import os
import re


def clean(t):
    t = re.sub(r'<br\s*/?>', ' ', t)
    t = t.replace('"', '').replace(';', ',')
    return re.sub(r'\s+', ' ', t).strip()


def describe(body, lang):
    lines = body.split('\n')
    kind = lines[0].strip().split()[0]
    parts = []
    if kind == 'sequenceDiagram':
        names = {}
        for l in lines[1:]:
            m = re.match(r'\s*participant\s+(\S+)(?:\s+as\s+(.+))?', l)
            if m:
                names[m.group(1)] = clean(m.group(2) or m.group(1))
        if names:
            parts.append(('Participantes: ' if lang == 'pt' else 'Participants: ') + ', '.join(names.values()) + '.')
        steps = []
        for l in lines[1:]:
            m = re.match(r'\s*(\w+)\s*-[-)x>]*\s*(\w+)\s*:\s*(.+)', l)
            if m:
                a = names.get(m.group(1), m.group(1))
                b = names.get(m.group(2), m.group(2))
                steps.append(f'{a} → {b}: {clean(m.group(3))}')
            n = re.match(r'\s*Note over [^:]+:\s*(.+)', l)
            if n:
                steps.append(clean(n.group(1)))
        if steps:
            parts.append(('Passos: ' if lang == 'pt' else 'Steps: ') + ', '.join(steps) + '.')
    else:
        seen = []
        pattern = (
            r'(?:\[\[|\[\(|\(\[|\(\(|\[|\{|\()"([^"]+)"'
            r'|state "([^"]+)"'
            r'|\|"([^"]+)"\|'
            r'|-- "([^"]+)" --'
            r'|-\. "([^"]+)" \.-'
        )
        for m in re.finditer(pattern, body):
            t = clean(next(g for g in m.groups() if g))
            if t and t not in seen:
                seen.append(t)
        if kind.startswith('stateDiagram'):
            aliases = dict(re.findall(r'state "([^"]+)" as (\w+)', body))
            alias_ids = set(aliases.values())
            for m in re.finditer(r'(\w+|\[\*\])\s*-->\s*(\w+|\[\*\])(?:\s*:\s*(.+))?', body):
                for g in (m.group(1), m.group(2)):
                    if g != '[*]' and g not in alias_ids and g not in seen:
                        seen.append(g)
                if m.group(3):
                    t = clean(m.group(3))
                    if t not in seen:
                        seen.append(t)
        if seen:
            parts.append(('Elementos: ' if lang == 'pt' else 'Elements: ') + ', '.join(seen) + '.')
    return ' '.join(parts)[:600]


total = 0
for path in sorted(glob.glob('**/*.mdx', recursive=True)):
    lang = 'en' if path.replace(os.sep, '/').startswith('en/') else 'pt'
    src = open(path, encoding='utf-8').read()
    m = re.search(r'^title:\s*(.+)$', src, re.M)
    title = m.group(1).strip().strip('"') if m else ''
    lines = src.split('\n')
    out, heading, changed, i = [], None, False, 0
    while i < len(lines):
        l = lines[i]
        h = re.match(r'^##+\s+(.+)', l)
        if h:
            heading = h.group(1).strip()
        if l.strip() == '```mermaid':
            j = i + 1
            while lines[j].strip() != '```':
                j += 1
            block = lines[i + 1:j]
            if not any('accTitle' in b for b in block):
                where = (heading or title).replace(';', ',')
                acc_title = f'Diagrama: {where}' if lang == 'pt' else f'Diagram: {where}'
                desc = describe('\n'.join(block), lang)
                indent = re.match(r'\s*', block[1]).group(0) if len(block) > 1 else '    '
                indent = indent or '    '
                ins = [f'{indent}accTitle: {acc_title}']
                if desc:
                    ins.append(f'{indent}accDescr: {desc}')
                block = [block[0]] + ins + block[1:]
                changed = True
                total += 1
            out.append(l)
            out.extend(block)
            out.append(lines[j])
            i = j + 1
            continue
        out.append(l)
        i += 1
    if changed:
        open(path, 'w', encoding='utf-8').write('\n'.join(out))
print('diagrams annotated:', total)
