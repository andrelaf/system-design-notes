---
name: nova-nota
description: Padrão da casa para criar ou alterar conteúdo do System Design Notes. Use sempre que o pedido for incluir, escrever, revisar ou expandir notas, trilhas, estudos de caso, diagramas, flashcards ou termos do glossário (ex.: "inclua uma nota sobre X", "cria a trilha Y", "adiciona um diagrama", "pode seguir para a próxima trilha").
---

# Nova nota: o padrão da casa

O objetivo de toda nota é **ser entendida na primeira leitura**. Consistência serve a isso: o leitor
aprende o formato uma vez e depois só presta atenção no conteúdo. Se uma regra abaixo atrapalhar a
clareza de um caso específico, a clareza vence, e a exceção é mencionada no relatório final.

## Regras inegociáveis

1. **Conteúdo autoral.** As notas nascem do estudo de um livro privado: nunca cite, nomeie ou
   parafraseie de perto esse livro. Escreva com exemplos próprios.
2. **Nunca versionar material privado.** `_private/` e `*.pdf` são ignorados pelo git; não mude isso.
3. **Duas línguas sempre.** Toda nota existe em PT (`src/content/docs/<trilha>/<slug>.mdx`) e EN
   (`src/content/docs/en/<trilha>/<slug>.mdx`) com o **mesmo slug**, mesmo `level`, mesmo
   `sidebar.order`, mesmo número de diagramas, mesmos 4 flashcards e mesmos `Related`.
4. **Referências externas** só com link verificado (HTTP 200) e apenas para fontes primárias:
   especificações, RFCs, documentação oficial, artigos e papers dos autores originais.

## Anatomia da nota

Três tipos, definidos pela pasta. O verificador (`scripts/check-notes.py`) cobra os componentes:

| Tipo | Onde | Componentes obrigatórios |
|---|---|---|
| Conceito | qualquer trilha | TLDR, Tradeoffs, WhenToUse, Pitfall, Flashcards, Related |
| Estudo de caso | `case-studies/` | TLDR, Tradeoffs, Pitfall, Flashcards, Related |
| Referência | `toolbox/`, `exercises/` | TLDR, Flashcards, Related |
| Guia de decisão | `decisions/` | como Conceito; o corpo traz perguntas que decidem, árvore de decisão e tabela comparativa |

Esqueleto de uma nota de conceito (PT):

```mdx
---
title: Nome curto do conceito
description: Uma frase, até ~160 caracteres, dizendo o que é e para que serve.
level: fundamental | intermediate | advanced
sidebar:
  order: 3
---

import { TLDR, Tradeoffs, WhenToUse, Pitfall, Flashcards, Related } from '../../../components';

<TLDR>
O problema em uma frase. A ideia central com **termos-chave em negrito**. Quando ela vale a pena.
Três a cinco frases, sem jargão não explicado.
</TLDR>

## O problema            ← cenário concreto que dói sem a técnica

## Como funciona         ← diagrama + explicação passo a passo

## <aspectos específicos> ← variações, tabela comparativa, exemplo em código/JSON/SQL

<Pitfall title="...">...</Pitfall>   ← 1 a 3, cada um um erro real de produção

<Tradeoffs pros={[...]} cons={[...]} />   ← 3 itens de cada lado, frases completas
<WhenToUse use={[...]} avoid={[...]} />   ← 2 a 4 itens de cada lado

## Perguntas para treinar
<Flashcards cards={[ {q, a} × 4 ]} />

<Related slugs={['trilha/slug', ...]} />   ← 3 a 4 notas existentes

## Para aprofundar         ← sempre a última seção
```

Em EN: import de `'../../../../components'`, títulos `## Practice questions` e `## Further reading`.
Em strings JSX com aspas simples, escape apóstrofos (`'it\'s'`).

Exercícios (`exercises/`) trazem 4 problemas numerados (`## 1. Título`), cada um com cenário, tarefa e a
resposta comentada num `<details><summary>Resposta comentada</summary>...</details>` (EN: `Worked answer`),
com linha em branco antes e depois do conteúdo interno.

Estudos de caso usam as seções `Requisitos`, `Estimativas`, `Arquitetura`, `Aprofundamentos`
(EN: `Requirements`, `Estimates`, `Architecture`, `Deep dives`) no lugar de "O problema/Como funciona".

## Escrita

- **Do concreto ao abstrato**: comece por um exemplo (um pedido, um pagamento, um chat), depois generalize.
- **Uma ideia por parágrafo**, parágrafos de 2 a 4 frases. Frases diretas, voz ativa.
- **Todo termo técnico é explicado na primeira vez** que aparece, entre parênteses ou na frase seguinte.
- **Negrito** só nos termos-chave que o leitor deve guardar (2 a 4 por seção, no máximo).
- **Tabelas** para comparar 3 ou mais opções em 2 ou mais critérios. A primeira coluna leva o nome em negrito.
- **Listas** com rótulo em negrito seguido de dois-pontos: `- **Durabilidade**: o dado sobrevive...`
- **Exemplos** com nomes do dia a dia de um e-commerce, banco ou app de mensagens (pedido, saldo, conversa).
  Em PT, nomes de domínio em português (`pedidoId`); em EN, em inglês (`orderId`).
- **Números** sempre com unidade e ordem de grandeza realista ("~5 ms dentro da zona", "10 mil req/s").
- Sem travessão longo como pausa de frase; use vírgula, dois-pontos ou ponto.
- EN não é tradução literal: reescreva com fluidez, mas mantenha a mesma estrutura e os mesmos fatos.
- `level`: **fundamental** = todo dev deveria saber; **intermediate** = usado em projeto real;
  **advanced** = sistemas distribuídos difíceis, raro no dia a dia.

### Flashcards

Exatamente 4. Misture: 1 de definição, 1 de "por quê", 1 de comparação ("X ou Y?"), 1 de cenário
("o que acontece se..."). Respostas com 1 a 2 frases que se sustentam sozinhas.

### Pitfalls

Título que nomeia o erro ("Split brain", "Tipo de evento sem versão"). O corpo diz o que acontece,
por que acontece e como evitar, em até 4 frases.

## Diagramas (Mermaid)

O diagrama existe para mostrar **o que o texto descreveria mal**: fluxo, sequência no tempo,
estados, topologia. Nunca é a única fonte da informação: o texto em volta explica o que ele mostra.

| Para mostrar | Use |
|---|---|
| Fluxo de dados, pipeline, causa → efeito | `flowchart LR` (padrão) |
| Hierarquia, camadas, topologia, árvore de decisão | `flowchart TB` |
| Troca de mensagens ao longo do tempo | `sequenceDiagram` |
| Ciclo de vida de uma entidade | `stateDiagram-v2` |
| Priorização em dois eixos | `quadrantChart` |

Regras:

- **No máximo 12 nós** (sem contar subgrafos). Se passar, divida em dois diagramas.
- **Largura**: a coluna de texto tem ~700 px. Se uma linha do diagrama tiver mais de 4 nós lado a lado
  (ex.: árvore TB com 7 folhas), o texto fica ilegível: troque para `LR`, que empilha as folhas.
- **Rótulos sempre entre aspas**: `A["Serviço de pedidos"]`. Até 3 linhas com `<br/>`, ~25 caracteres por linha.
- **Formas com significado fixo**:
  - `["..."]` serviço, componente ou passo
  - `[("...")]` banco ou armazenamento
  - `[["..."]]` fila, tópico ou log
  - `{"..."}` decisão
  - `(["..."])` ator externo, cliente ou início/fim
- **Setas**: `-->` fluxo principal; `-.->` assíncrono, opcional ou de falha; `<-->` bidirecional.
  Rótulos de aresta curtos e entre aspas: `A -->|"sim"| B`, `A -. "erro" .-> B`.
- **Subgrafos** para agrupar por fronteira (região, serviço, time): `subgraph R1["Região A"]`.
- **IDs curtos** (2 a 3 letras) e iguais em PT e EN; só os rótulos mudam de língua.
- `sequenceDiagram`: declare `participant X as Nome`; `->>` para chamada, `-->>` para resposta;
  `Note over` para explicar um passo crítico. No máximo 5 participantes e ~10 mensagens.
- **Sem cores, `classDef`, `style` ou `:::`**: o tema do site (`theme.css`) colore tudo em claro e escuro.
- **Acessibilidade**: depois de escrever, rode `python -I ../../../scripts/mermaid-a11y.py`
  **a partir de `src/content/docs`**; ele insere `accTitle`/`accDescr` nos diagramas que não têm.
- `quadrantChart`: título curto (até ~35 caracteres, senão é cortado) e pontos afastados ao menos 0.08 entre si.

## Glossário

Cada nota nova adiciona de 1 a 3 termos a `toolbox/glossary.mdx` e `en/toolbox/glossary.mdx`, no fim
da lista (antes de `  ]}\n/>`):

```
    { term: 'Nome', def: 'Definição em uma frase.', see: 'trilha/slug' },
```

## Nova trilha

1. Adicione `{ dir, pt, en }` em `TRACKS` (`astro.config.mjs`) na posição desejada. Trilhas vazias
   ficam ocultas automaticamente.
2. Adicione a entrada com título e frase curta em PT e EN em `src/components/tracks.ts` (alimenta a grade da home e o rótulo da capa de cada nota).
3. A home atualiza os números sozinha. Se uma nota nova for um tema muito consultado, ela pode entrar nos atalhos da home (`QuickLinks.astro`); os atalhos não têm ordem nem sugerem caminho de estudo.
4. Atualize a memória `content-roadmap.md`.

## Checklist antes de publicar

Rode na raiz do repositório:

0. **Revisão editorial**: passe os arquivos novos ou alterados (PT e EN) ao agente `editor`
   (`.claude/agents/editor.md`). Corrija tudo que for Grave ou Médio e reavalie os Leves.
1. `python -I scripts/check-notes.py` → 0 erros (avisos se justificam ou se corrigem).
2. `python -I scripts/check-overlap.py _private/reference.txt` → 0% em todas as notas novas.
3. `npm run build` → sem erros nem avisos.
4. Renderize as páginas com diagramas (copie `dist/` para uma pasta `system-design-notes/`, sirva com
   `python -I -m http.server`, abra no Edge headless com `--dump-dom`) e confirme que cada
   diagrama virou `<svg>` com `chart-title` e que não há "Syntax error". Mate só o PID do servidor.
5. Confira os links externos com `curl` usando cabeçalhos de navegador (sem `-k`).
6. Commit com mensagem curta em inglês ("Add <trilha> track" / "Add note on <tema>"), push em `main`,
   e acompanhe o deploy com `gh run watch`.
7. Relate ao usuário em português: notas criadas, o que cada uma cobre, verificações e link ao vivo.
