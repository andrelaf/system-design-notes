# System Design Notes

Base de conhecimento bilíngue (PT na raiz, EN em `/en/`) feita com Astro Starlight e publicada no
GitHub Pages a cada push em `main`.

- **Qualquer conteúdo novo ou alterado segue a skill `nova-nota`** (`.claude/skills/nova-nota/SKILL.md`):
  anatomia da nota, escrita, diagramas, glossário e checklist de publicação.
- O conteúdo é autoral. Nunca cite nem copie o livro de estudo privado; `_private/` e PDFs nunca vão
  para o git.
- Verificadores: `python -I scripts/check-notes.py` (padrão das notas) e
  `python -I scripts/check-overlap.py _private/reference.txt` (originalidade).
- Componentes MDX em `src/components/` (exportados por `index.ts`); textos de interface em `i18n.ts`.
- Trilhas em `TRACKS` no `astro.config.mjs` e em `src/components/TrackGrid.astro`.
- Design: um acento terracota sobre neutros de ardósia, fontes Geist e Geist Mono, tokens em
  `src/styles/theme.css`. A página `/design-system/` mostra os componentes ao vivo.
