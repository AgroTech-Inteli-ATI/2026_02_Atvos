# Painel e Planilha de Viabilidade MRO — Atvos

Painel executivo interativo desenvolvido pela **AgroTech Inteli** em apoio à análise de viabilidade do Centro de Distribuição de materiais MRO da **Atvos** (8 unidades operacionais).

## Abrir e gerar o site

Abra `src/index.html` via servidor HTTP local (ou diretamente no navegador; todos os gráficos e o mapa oficial IBGE funcionam 100% offline). A planilha editável está em `src/assets/Planilha_Viabilidade_CD_MRO_Atvos.xlsx` e no botão de download da barra lateral.

```sh
node --test tests/viabilidade.test.cjs
cd docs
npm ci
npm run build
```

O `prebuild` (`scripts/prepare-dashboard.cjs`) copia recursivamente `src/index.html`, `src/js/`, `src/css/` e `src/assets/` para `docs/static/painel`. O diretório gerado em `docs/static/painel` não deve ser editado manualmente.

## Estrutura do painel

- **Recortes comparáveis:** alternância direta entre **4 Grupos (oficial)** (pneus, filtros, lubrificantes e rolamentos — 2.475 itens, R$ 19,79 mi de estoque, R$ 58,37 mi de consumo) e **6 Grupos (ampliado)** (inclui transmissão/mangueiras e desgaste agrícola — 3.201 itens, R$ 23,96 mi de estoque, R$ 72,35 mi de consumo), além da aba dedicada **4 vs 6 Grupos**.
- **Cenários:** **Conservador** (5 anos), **Esperado** (5 anos) e **Otimista** (10 anos), com simulador interativo de frete, estoque, compras, empilhamento tributário, CAPEX e teste de transferências restritas à BRM.
- **Visualizações offline (`src/js/vendor/`):** gráficos interativos em **Chart.js v4.4.7** (`chart.umd.min.js`) e mapa cartográfico oficial das UFs do **IBGE** (`br-states-ibge.js`).

## Atualizar dados

- **Planilha (.xlsx):** escolha o cenário em `2_Viabilidade_Payback!B3`, atualize as entradas por alternativa/cenário em `1_Premissas_Fontes` (linhas `41–76`, em R$ mil) e as taxas de perdas (`C39:E39`) e oportunidade (`G39:I39`). Tributos e giro ficam zerados por hipótese no caso-base.
- **Painel (`src/js/data.js`):** atualize os blocos `SCOPES['4g']` e `SCOPES['6g']` (alternativas por cenário, riscos por unidade/grupo, materiais essenciais, sensibilidades oficiais e pontos de equilíbrio) e rode `node --test tests/viabilidade.test.cjs`.
- Excel e painel são cópias independentes; após revisões, confira ambos.

## Fontes e conciliação

Os valores de **4 Grupos** conciliam com `Analise_Final_Viabilidade.md` (Tabelas 1.1–1.9), `Comparacao_Final_Atendimento.md` (Tabelas 1.10–1.20) e `Cenarios_Recomendacao.md` (Tabelas 2.1–2.24). Os valores de **6 Grupos** conciliam com `Anexo_Seis_Grupos.md` (Tabelas 4.1–4.15). Diferenças de até R$ 0,01 mi entre somas de parcelas e totais publicados decorrem de arredondamento.
