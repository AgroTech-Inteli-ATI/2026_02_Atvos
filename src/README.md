# Planilha e painel de viabilidade MRO

Trabalho inicial de Ana Silvestre, integrado à `main` no PR #7 (05/12/2026). Consolidação de 09/12/2026: alternativas e dados das análises finais da equipe, com correção do cálculo de retorno.

## Abrir e gerar o site

Abra `src/index.html` no navegador. A planilha editável está em `src/assets/Planilha_Viabilidade_CD_MRO_Atvos.xlsx` e no botão de download.

```sh
cd docs
npm ci
npm run build
```

O `prebuild` copia `src` para `docs/static/painel`. O painel integra o artefato do Docusaurus em `/2026_02_Atvos/painel/`. A página “Planilha e painel de viabilidade” da Sprint 3 contém os links. O diretório copiado é gerado e não deve ser editado.

## Atualizar dados

- No Excel, selecione o cenário em `2_Viabilidade_Payback!B3`. Atualize as entradas em `1_Premissas_Fontes`, linhas 41–76, e a fonte/data na coluna I. Valores monetários em R$ mil. Taxas de perdas: C39:E39. Taxas de oportunidade: G39:I39.
- Tributos e giro estão excluídos por hipótese, com zero explícito nas linhas 16 e 23 das colunas das alternativas. Substitua pelos valores validados, registrando a evidência. Não interpretar como neutralidade fiscal aprovada.
- No painel, atualize `ALTERNATIVES_BASE[*].scenarios` em `src/js/data.js`: capital, compras, alívio de frete, equipe/espaço, distribuição e investimento já com contingência. `taxImpactK` representa a exposição anual do teste fiscal, multiplicada pelo controle do simulador. `workingCapitalK` é o desembolso adicional na partida.
- Excel e painel são cópias independentes. Atualizar um não importa dados no outro. Confira os dois após cada revisão.

## Fontes e escopos

As parcelas financeiras vêm da Tabela 2.4 de `Cenarios_Recomendacao.md`. O financeiro usa quatro grupos (estoque R$ 19,79 mi e consumo R$ 58,37 mi/ano), como a Tabela 1.12 de `Comparacao_Final_Atendimento.md`. Risco e consumo por unidade vêm das Tabelas 1.16–1.18 da mesma página: 569 combinações com risco alto hoje; 499 na otimização; 290 no centralizado; 398 no híbrido e completo; 477 no núcleo Norte.

Custos, investimento, perdas e redução de estoque continuam sendo estimativas. Não há cotações finais nem aprovação fiscal. O ranking de regiões está suspenso. Custos e notas históricos no Excel estão identificados como não validados. O mapa usa coordenadas aproximadas e rotas de referência do piloto.

As tabelas publicadas já têm arredondamento. O modelo usa as parcelas com uma casa decimal em R$ mil, como a planilha da comparação final; por isso, alguns totais podem diferir em até R$ 0,01 mi das tabelas. Na A4, por exemplo, R$ 3,19 mi × 4% − R$ 44 mil de equipe − R$ 100 mil de frete = −R$ 16 mil/ano de caixa, o mesmo valor da página de economia e payback.

## Cálculos e verificação

O saldo econômico inclui oportunidade; o caixa operacional a exclui. O capital liberado não entra na economia anual. O fluxo assume liberação linear em 12 meses, perdas evitadas proporcionais ao estoque já liberado e custos/compras desde o mês 1. Payback é o primeiro cruzamento do acumulado em 60 meses. O Excel apresenta o mês inteiro; o painel conserva a fração e arredonda a apresentação para cima. A curva anual descontada é amostrada do fluxo mensal. Não há valor residual ou recuperação de giro no fim do horizonte.

No Excel, `6_Fluxo_Mensal` mostra caixa operacional, descontado, com capital e incremental frente à A0+. Um primeiro mês positivo com capital pode ser seguido de déficit. Confira a curva e o saldo final. O horizonte é fixo em cinco anos em todos os cenários para comparação uniforme; o relatório original também apresenta uma leitura favorável de dez anos.

```sh
node --test tests/viabilidade.test.cjs
cd docs
npm run build
```

Os testes conferem caixa e payback contra cálculo independente, propagação de frete/taxa, cenários e fechamento dos riscos. A decisão final depende de cotações, frete contratado, cronograma, giro, VED e validação fiscal.
