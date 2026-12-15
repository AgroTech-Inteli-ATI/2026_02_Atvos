---
sidebar_position: 1
sidebar_label: Sprint 3 — Viabilidade e recomendação final
slug: /sprint-3
description: "Sprint 3 do case Atvos: conclusão da viabilidade, análise de cenários, recomendação final, planilha editável, painel interativo e anexo de seis grupos."
---

import Link from '@docusaurus/Link';

# Sprint 3 — Conclusão da viabilidade e recomendação final

<div className="doc-meta">
  <span><strong>Período:</strong> 30/11 a 16/12/2026</span>
  <span><strong>Escopo oficial:</strong> 4 grupos MRO · 2.475 materiais · 8 unidades</span>
  <span><strong>Verificação adicional:</strong> 6 grupos no Anexo A</span>
</div>

Consolidar a viabilidade das alternativas e apresentar uma recomendação apoiada nos dados disponíveis, explicitando condições, riscos e próximos passos.

<div className="kpi-strip">
  <div className="kpi-card">
    <span className="kpi-card__label">Alternativa recomendada</span>
    <strong className="kpi-card__value">A0+ (e A4 na etapa 2)</strong>
    <span className="kpi-card__detail">Otimização sem CD em toda a rede; núcleo na UMV se paradas &gt; R$ 57 mil/ano</span>
  </div>
  <div className="kpi-card">
    <span className="kpi-card__label">Saldo anual (esperado)</span>
    <strong className="kpi-card__value">+R$ 0,41 mi/ano</strong>
    <span className="kpi-card__detail">Positiva nos 3 cenários (+R$ 0,16 mi a +R$ 0,66 mi)</span>
  </div>
  <div className="kpi-card">
    <span className="kpi-card__label">Capital liberado</span>
    <strong className="kpi-card__value">R$ 3,02 mi</strong>
    <span className="kpi-card__detail">Efeito único na transição · retorno no 1º mês (inv. R$ 57,5 mil)</span>
  </div>
  <div className="kpi-card">
    <span className="kpi-card__label">Veredito sobre CD novo</span>
    <strong className="kpi-card__value">Não vale agora</strong>
    <span className="kpi-card__detail">A1 (−R$ 1,50 mi) e A2 (−R$ 0,18 mi) negativos no esperado</span>
  </div>
</div>

:::info Unificação no recorte de quatro grupos e Anexo A
Toda a Sprint 3 está unificada no recorte oficial de **quatro grupos** (**pneus, filtros, lubrificantes e rolamentos**), nas oito unidades analisadas (estoque de R$ 19,79 mi e consumo de R$ 58,37 mi na safra 25/26). A comparação completa lado a lado com o escopo original de **seis grupos** (incluindo transmissão/mangueiras e desgaste agrícola) está documentada no [Anexo A](./Anexo_Seis_Grupos.md) e confirma a manutenção da recomendação.
:::

## Entregas previstas

- [Comparação final da situação atual, CD centralizado e modelo híbrido: investimento, custos, benefícios e atendimento às unidades](./Analise_Final_Viabilidade.md#11-comparação-final-das-alternativas-investimento-custos-e-benefícios) *(seções 1.1 e 1.4)*.
- [Estimativa da economia ou custo adicional, separando o capital liberado pela redução de estoques](./Analise_Final_Viabilidade.md#12-economia-ou-custo-adicional-em-relação-à-situação-atual) *(seção 1.2)*.
- [Estimativa de payback quando houver dados suficientes e economia líquida positiva](./Analise_Final_Viabilidade.md#13-prazo-para-recuperar-o-investimento-payback) *(seção 1.3)*.
- [Cenários favorável, esperado e desfavorável, variando volume, frete, instalação e redução dos estoques](./Cenarios_Recomendacao.md#21-comparação-de-cenários-favorável-esperado-e-desfavorável) *(seção 2.1)*.
- [Recomendação do modelo e da região quando os resultados permitirem, com riscos, informações pendentes e próximos passos](./Cenarios_Recomendacao.md#23-recomendação-do-modelo-e-da-região-com-riscos-e-ações-para-reduzi-los) *(seções 2.3 a 2.5)*.
- **Relatório e apresentação final**, consolidando diagnóstico, alternativas, resultados, fontes, suposições e próximos passos documentados nas páginas desta Sprint e das Sprints 1 e 2.
- [Planilha editável de viabilidade e apoio à decisão](./Planilha_Apoio_Decisao.mdx) *(seção 3)*, com valores ajustáveis, cálculos, gráficos, [painel interativo](https://atvos.vercel.app/) e instruções básicas de uso e atualização.

---

## Navegação rápida

<div className="case-grid">
  <Link className="case-card" to="/sprint-3/analise-final-viabilidade/">
    <span className="case-card__badge">Seção 1</span>
    <h3>1. Análise final de viabilidade</h3>
    <p>Comparação final de investimento, custos e benefícios (1.1), economia recorrente vs. capital liberado (1.2), payback (1.3) e atendimento às unidades e materiais essenciais (1.4).</p>
  </Link>
  <Link className="case-card" to="/sprint-3/cenarios-recomendacao-final/">
    <span className="case-card__badge">Seção 2</span>
    <h3>2. Análise de cenários e recomendação final</h3>
    <p>Cenários favorável, esperado e desfavorável, sensibilidade, exposição tributária, parecer sobre o CD, recomendação de modelo e região, riscos, lacunas e indicadores.</p>
  </Link>
  <Link className="case-card case-card--accent" to="/sprint-3/planilha-apoio-decisao/">
    <span className="case-card__badge case-card__badge--accent">Seção 3 · MVP</span>
    <h3>3. Planilha e painel de viabilidade</h3>
    <p>Download da planilha editável (.xlsx), acesso ao painel executivo interativo com simulador e mapa da rede, critérios de leitura e guia de atualização.</p>
  </Link>
  <Link className="case-card" to="/sprint-3/anexo-seis-grupos/">
    <span className="case-card__badge">Anexo A</span>
    <h3>Anexo A — A decisão com seis grupos</h3>
    <p>Comparação lado a lado entre o recorte oficial (4 grupos) e o escopo original (6 grupos), testando resultado econômico, atendimento, payback e veredito.</p>
  </Link>
</div>

---

## Estrutura organizada das entregas da Sprint 3

### [1. Análise final de viabilidade](./Analise_Final_Viabilidade.md)

- **1.1. Comparação final das alternativas:** investimento inicial, custos e benefícios anuais, capital liberado, exposição fiscal e conciliação com as estimativas anteriores em seis grupos (A0, A0+, A1, A2, A3 e A4).
- **1.2. Economia ou custo adicional:** separação rigorosa entre capital liberado (efeito único), caixa operacional recorrente e custo de oportunidade do capital nos três cenários.
- **1.3. Prazo para recuperar o investimento (payback):** método mês a mês e resultados nas leituras operacional, com capital liberado e incremental frente à A0+.
- **1.4. Atendimento às unidades e aos materiais essenciais:** risco alto de falta por unidade, por grupo de materiais e por categoria crítica (uso recorrente, curva ABC, críticos de baixo giro e falta estrutural).
- **1.5–1.6. Metodologia, limitações e fontes** completas da análise e planilha de apoio (`Comparacao_Final_Atendimento.xlsx`).

### [2. Análise de cenários e recomendação final](./Cenarios_Recomendacao.md)

- **2.1. Comparação de cenários:** comportamento das alternativas nos cenários favorável, esperado e desfavorável, sensibilidade univariada, pontos de equilíbrio, tributos entre CNPJs e nível de atendimento.
- **2.2. Conclusão sobre se o CD vale a pena:** fatores que inviabilizam o CD hoje, avaliação das combinações A3 e A4, condições mínimas para reavaliação, lacunas de informação e veredito por alternativa.
- **2.3. Recomendação do modelo e da região:** modelo recomendado por grupo de materiais (usinas BRM e usinas de CNPJ próprio), papel de Mineiros/UMV e demais regiões, riscos e ações de mitigação.
- **2.4. Dados, confirmações e estudos necessários:** plano de levantamento separado por área da Atvos e por etapa do caminho proposto.
- **2.5. Próximos passos e indicadores:** cronograma por etapa, metas de custo total, disponibilidade dos materiais essenciais, prazo de atendimento e giro de estoque, e gatilhos de decisão.

### [3. Planilha e painel de viabilidade](./Planilha_Apoio_Decisao.mdx)

- **Planilha editável (`.xlsx`) e painel executivo interativo:** consolidação das alternativas A0 a A4 com premissas ajustáveis, fluxos mensais, gráficos e mapa da rede.
- **Instruções de uso, atualização e critérios de leitura** de saldo econômico, caixa operacional, payback e escopos/limitações.

### [Anexo A — A decisão com seis grupos](./Anexo_Seis_Grupos.md)

- **Teste de robustez no escopo original (6 grupos):** base de dados, perfil de transmissão/mangueiras e desgaste agrícola, resultado econômico, sensibilidade, impostos, atendimento, payback, tratamento dos dois grupos adicionais e confirmação do veredito.
