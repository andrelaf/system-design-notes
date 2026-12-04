# System Design Notes

Notas autorais de System Design para consulta rápida: fundamentos, componentes, padrões, trade-offs e estudos de caso. Em português e inglês.

**Site:** https://andrelaf.github.io/system-design-notes/

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:4321/system-design-notes/
npm run build     # gera dist/
```

## Estrutura

```
src/
  assets/logo.svg          marca (bigorna + grafo)
  components/              componentes MDX do design system
  content/docs/            notas em pt-BR (locale raiz)
  content/docs/en/         as mesmas notas em inglês, com o mesmo slug
  styles/                  tokens (theme.css) e componentes (components.css)
scripts/check-overlap.py   verificação de originalidade
```

Trilhas ficam em pastas (`data/`, `performance/`, ...). Uma trilha aparece na barra lateral assim que sua pasta tem a primeira nota. A lista completa está em `astro.config.mjs`.

## Escrevendo uma nota

1. Crie `src/content/docs/<trilha>/<slug>.mdx` e a tradução em `src/content/docs/en/<trilha>/<slug>.mdx`.
2. Siga o esqueleto de [Como ler as notas](src/content/docs/how-to-read.mdx) e use os componentes de [Design system](src/content/docs/design-system.mdx).
3. Escreva com suas palavras, exemplos e números próprios e diagramas em Mermaid.
4. Rode a verificação de originalidade contra seu material de estudo privado:

```bash
python scripts/check-overlap.py _private/reference.txt
```

`_private/` e arquivos `*.pdf` são ignorados pelo Git: material de terceiros nunca entra no repositório.

## Licença

- Conteúdo (texto e diagramas): [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- Código: [MIT](LICENSE)
