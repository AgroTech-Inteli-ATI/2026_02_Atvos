---
sidebar_position: 2
sidebar_label: 1. Análise final de viabilidade
slug: /sprint-3/analise-final-viabilidade
description: "Análise final de viabilidade das alternativas de abastecimento (A0, A0+, A1, A2, A3 e A4) no recorte de quatro grupos: comparação de investimento, custos e benefícios, separação entre capital liberado e economia recorrente, payback e atendimento às oito unidades e aos materiais essenciais."
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 1. Análise final de viabilidade

<div className="doc-meta">
  <span><strong>Referência:</strong> dezembro de 2026</span>
  <span><strong>Moeda:</strong> reais correntes de 2026, sem correção monetária</span>
  <span><strong>Recorte:</strong> quatro grupos (pneus, filtros, lubrificantes e rolamentos), 2.475 materiais e oito unidades</span>
</div>

Esta seção consolida a análise final de viabilidade antes dos cenários e da recomendação ([seção 2](./Cenarios_Recomendacao.md)). Ela reúne a comparação final de investimento, custos e benefícios das alternativas, a separação entre capital liberado pela redução dos estoques e economia recorrente, o prazo de retorno do investimento (payback) e a verificação do atendimento às oito unidades e aos materiais essenciais. Todas as partes usam as mesmas alternativas, premissas e cenários da [análise de cenários](./Cenarios_Recomendacao.md) (Tabelas 2.1 a 2.4). Nenhum benefício ou custo novo foi acrescentado: o que muda entre as subseções é a forma de comparar, separar e ler os valores.

| Seção | Pergunta respondida |
| --- | --- |
| **1.1. Comparação final das alternativas** | Quanto cada alternativa exige de investimento, quanto custa por ano, quanto gera de benefício e qual o saldo frente à situação atual e à situação otimizada? |
| **1.2. Economia ou custo adicional** | Qual o resultado anual de cada alternativa frente à situação atual, separando o dinheiro liberado uma única vez pela redução dos estoques, o que é economia de caixa e o que é ganho econômico? |
| **1.3. Prazo para recuperar o investimento** | Qual o payback de cada alternativa, quando há dados suficientes e economia líquida positiva, com e sem o capital liberado, e frente à situação atual otimizada? |
| **1.4. Atendimento às unidades e aos materiais essenciais** | Cada alternativa atende melhor ou pior cada uma das oito usinas? E os materiais de que a operação mais depende? |

<div className="case-actions">
  <a className="case-btn case-btn--primary" href={useBaseUrl('/planilhas/Comparacao_Final_Atendimento.xlsx')}>Baixar planilha de apoio desta página (.xlsx)</a>
  <Link className="case-btn case-btn--secondary" to="/sprint-3/planilha-apoio-decisao/">Ver planilha consolidada e guia de uso</Link>
  <a className="case-btn case-btn--accent" href="https://atvos.vercel.app/" target="_blank" rel="noopener noreferrer">Abrir painel interativo</a>
</div>

*A planilha de apoio desta página contém a comparação com fórmulas e premissas editáveis, atendimento por unidade, por grupo e por material, e o detalhe das 4.262 combinações de unidade e material.*

:::info Recorte de quatro grupos
Desde a Sprint 2, o escopo do estudo é **pneus, filtros, lubrificantes e rolamentos**; mangueiras (transmissão) e peças de desgaste agrícola saíram. Os itens 3, 4 e 5 da Sprint 2 tinham mantido seis grupos até a unificação nesta sprint. Nesta página, todos os valores foram recalculados nos quatro grupos com as mesmas regras e premissas daqueles itens. Porte do CD, investimento e frete mantêm as hipóteses da Sprint 2, o que é conservador para o CD centralizado e o híbrido (seção 1.1.5). A verificação completa da decisão no recorte original de seis grupos está no [Anexo A](./Anexo_Seis_Grupos.md).
:::

:::tip Principais conclusões
1. **Em dinheiro, só duas alternativas ficam positivas no cenário esperado,** com o investimento incluído: a otimização sem CD (+R$ 0,41 mi/ano) e o otimizado com núcleo no Polo Norte (+R$ 0,36 mi/ano). O híbrido (−R$ 0,18 mi), o otimizado com híbrido completo (−R$ 0,26 mi) e o CD centralizado (−R$ 1,50 mi) custam mais do que geram.
2. **No atendimento, a ordem se inverte.** O CD centralizado reduz as combinações com risco alto de falta em 49%, o híbrido em 30%, o núcleo no Polo Norte em 16% e a otimização em 12%. Frente à otimização, o CD centralizado gasta cerca de R$ 9,2 mil por ano para cada combinação de risco alto que elimina, o híbrido R$ 5,9 mil e o núcleo no Polo Norte R$ 2,6 mil.
3. **O núcleo no Polo Norte só ajuda as quatro usinas BRM.** Ele tira 22 combinações do risco alto (UMV, UAE, UCR e UAT). As quatro usinas de CNPJ próprio (URC, USL, UEL e UCP) ficam iguais à situação otimizada e concentram 55% do risco alto que sobra.
4. **O híbrido melhora mais justamente as usinas em que cada envio seria uma venda entre CNPJs.** URC, USL, UEL e UCP somam 59% da redução de risco do híbrido.
5. **O CD centralizado tira da prateleira 87% do consumo e deixa três usinas a mais de 8 horas de estrada.** USL, UEL e UCP (R$ 27,5 mi de consumo por ano, 47% do total) não teriam envio de urgência no mesmo dia.
6. **Nenhuma alternativa resolve três problemas de material essencial:** os 268 materiais em que o estoque da rede inteira já não cobre o prazo do fornecedor (47 deles são lubrificantes), os pneus de alto valor e baixo giro, que ficam fora do híbrido e do núcleo, e os itens vitais de uso raro, ainda não classificados com a Manutenção.
:::

---

## 1.1. Comparação final das alternativas: investimento, custos e benefícios

### 1.1.1. Alternativas e critério de comparação

As alternativas são as mesmas da [Tabela 2.1](./Cenarios_Recomendacao.md#211-alternativas-avaliadas-e-critério-de-comparação): **A0** situação atual (linha de base), **A0+** atual otimizada sem CD, **A1** CD centralizado, **A2** modelo híbrido, **A3** otimizado com híbrido completo e **A4** otimizado com núcleo híbrido no Polo Norte. A3 e A4 respondem à pergunta da última revisão sobre juntar a situação atual otimizada com o modelo híbrido.

**Tabela 1.1 – Alternativas comparadas**

| Código | Alternativa | Estrutura | Onde fica o estoque |
| --- | --- | --- | --- |
| A0 | Situação atual | Oito almoxarifados e o piloto do Polo Norte | Em cada usina; UMV abastece UAE, UCR e UAT |
| A0+ | Atual otimizada (sem CD) | Mesma rede, com transferência do estoque parado, revisão dos máximos e venda ou baixa dos itens sem uso | Em cada usina |
| A1 | CD centralizado | CD de cerca de 1.500 m² e 10 pessoas | No CD, com reserva mínima nas usinas |
| A2 | Modelo híbrido | CD de cerca de 700 m² e 5 pessoas para as oito usinas | Rolamentos e parte dos itens de baixo giro dos outros grupos no CD; o restante de pneus, filtros e lubrificantes nas usinas |
| A3 | Otimizado + híbrido completo | A0+ em toda a rede e o CD do A2 | Como no A2, com a rede já otimizada |
| A4 | Otimizado + núcleo híbrido no Polo Norte | A0+ em toda a rede; formalização do piloto do Polo Norte, com rolamentos e parte dos itens de baixo giro das usinas BRM concentrados no almoxarifado da UMV e uma pessoa a mais | Como na A0+, exceto rolamentos e parte dos itens de baixo giro das usinas BRM, que ficam na UMV |

O saldo é sempre medido frente à situação atual (A0 = 0). A comparação que decide, porém, é **frente à situação otimizada (A0+)**: os ganhos que a Atvos consegue sem CD não são atribuídos a nenhuma estrutura nova.

### 1.1.2. Investimento inicial

**Tabela 1.2 – Investimento de implantação e transição (R$ mil, desembolso único)**

| Componente | A0+ | A1 | A2 | A3 | A4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Preparação do espaço | 0 | 300 | 120 | 120 | 0 |
| Equipamentos | 0 | 400 | 160 | 160 | 64 |
| Sistemas | 0 | 180 | 90 | 90 | 36 |
| Mudança, treinamento, partida e revisão de parâmetros | 50 | 120 | 70 | 120 | 78 |
| Contingência de 15% | 7,5 | 150 | 66 | 73,5 | 26,7 |
| **Total** | **57,5** | **1.150** | **506** | **563,5** | **204,7** |
| Custo anual equivalente (13,5% a.a., 5 anos) | 16,5 | 331,0 | 145,6 | 162,2 | 58,9 |

*Fonte: [Tabela 3.1](../002_Avaliacao_Inicial_Viabilidade/Investimento_Custos.md) da Sprint 2. A3 soma o investimento do A2 e da A0+. A4 soma a A0+ e o núcleo: 40% das parcelas de equipamentos, sistemas e partida do híbrido, sem preparação do espaço, mais 15% de contingência, como na [seção 2.1.2](./Cenarios_Recomendacao.md#212-premissas-e-construção-dos-cenários). Custo anual equivalente = investimento × 0,2878. São hipóteses da equipe, não cotações.*

### 1.1.3. Custos e benefícios anuais

**Tabela 1.3 – Custos, benefícios e saldo anual frente à situação atual (cenário esperado, R$ mi/ano, antes de tributos)**

| Componente | A0+ | A1 | A2 | A3 | A4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Economia recorrente de estoque | +0,53 | +0,81 | +0,64 | +0,64 | +0,56 |
| Ganho em compras | 0,00 | +0,59 | +0,47 | +0,47 | 0,00 |
| Alívio no frete de entrada | 0,00 | +0,29 | +0,03 | +0,03 | 0,00 |
| **Benefícios** | **+0,53** | **+1,70** | **+1,14** | **+1,14** | **+0,56** |
| Equipe adicional | 0,00 | −0,44 | −0,22 | −0,22 | −0,04 |
| Espaço, utilidades e sistemas | 0,00 | −0,50 | −0,24 | −0,24 | 0,00 |
| Frete de distribuição e transferências | −0,10 | −1,93 | −0,72 | −0,78 | −0,10 |
| Custo anual equivalente do investimento | −0,02 | −0,33 | −0,15 | −0,16 | −0,06 |
| **Custos** | **−0,12** | **−3,20** | **−1,33** | **−1,40** | **−0,20** |
| **Saldo anual** | **+0,41** | **−1,50** | **−0,18** | **−0,26** | **+0,36** |
| Saldo mensal (R$ mil) | +34,4 | −125,4 | −15,3 | −21,3 | +29,7 |
| **Diferença frente à A0+** | **–** | **−1,92** | **−0,60** | **−0,67** | **−0,06** |
| Saldo no favorável / desfavorável | +0,66 / +0,16 | +1,64 / −4,89 | +1,57 / −2,29 | +1,53 / −2,39 | +0,65 / −0,09 |

*Fontes: premissas das Tabelas 3.3 e 3.4 (Sprint 2) e da Tabela 2.2 (Sprint 3), aplicadas aos quatro grupos. Economia de estoque = capital liberado × 17,5% a.a. Compras: 2,5% sobre filtros e rolamentos (R$ 15,02 mi) e 0,5% sobre pneus e lubrificantes (R$ 43,35 mi) no A1; 80% disso no A2. Alívio de entrada: 0,5% do consumo que passa pelo CD (R$ 58,37 mi no A1 e R$ 6,32 mi no A2). A3: frete do A2 mais as transferências da A0+ que não são de rolamentos (54% do estoque transferível). Eventuais diferenças de R$ 0,01 mi decorrem de arredondamento.*

**Leitura dos resultados.**

- **Só a otimização e o núcleo no Polo Norte ficam positivos no esperado.** As duas têm custo anual baixo (R$ 0,12 mi e R$ 0,20 mi) porque não criam CD nem frota. A otimização é positiva nos três cenários; o núcleo, em dois, com −R$ 0,09 mi no desfavorável.
- **O frete é o custo que separa as alternativas.** No CD centralizado, a distribuição sozinha (R$ 1,93 mi) passa de toda a economia de estoque e de compras somadas (R$ 1,40 mi). No híbrido, consome 63% dos benefícios.
- **Com quatro grupos, o híbrido perde o pouco que ganhava.** Sem transmissão e mangueiras, o CD do híbrido guarda basicamente rolamentos (R$ 5,33 mi de estoque e R$ 6,32 mi de consumo por ano), mas carrega a mesma equipe, área e frota. Por isso o saldo cai de +R$ 0,11 mi (seis grupos) para −R$ 0,18 mi.
- **Juntar a otimização com o híbrido só vale com a camada pequena.** O híbrido completo (A3) fica R$ 0,67 mi abaixo da otimização porque paga um CD e uma frota para oito usinas. O núcleo no Polo Norte (A4) fica quase empatado com ela (−R$ 0,06 mi), por usar o almoxarifado e a rota que já existem.

### 1.1.4. Capital liberado e efeitos fora do saldo

O capital liberado entra uma única vez no caixa e já está representado no saldo pela economia de 17,5% ao ano. Por isso, aparece separado e não abate o investimento. O imposto entre CNPJs e o atendimento também ficam fora do saldo, porque ainda não podem ser somados a ele com segurança.

**Tabela 1.4 – Capital, impostos e atendimento por alternativa (cenário esperado)**

| Indicador | A0+ | A1 | A2 | A3 | A4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Capital liberado, efeito único (R$ mi) | 3,02 | 4,64 | 3,64 | 3,64 | 3,19 |
| Capital a mais que a A0+ (R$ mi) | – | 1,62 | 0,61 | 0,61 | 0,17 |
| Estoque depois da mudança (R$ mi, hoje R$ 19,79 mi) | 16,77 | 15,15 | 16,15 | 16,15 | 16,60 |
| Consumo que cruza CNPJs (R$ mi/ano) | Transferências pontuais | 35,40 | 3,94 | 3,94 | 0 |
| Imposto com empilhamento (R$ mi/ano, ilustrativo) | Não estimado | 7,52 | 0,84 | 0,84 | 0 |
| Saldo com empilhamento (R$ mi/ano) | ≈ +0,41 | −9,03 | −1,02 | −1,09 | +0,36 |
| Combinações com risco alto de falta (hoje 569) | 499 (−12%) | 290 (−49%) | 398 (−30%) | 398 (−30%) | 477 (−16%) |
| Custo anual por combinação de risco alto eliminada, frente à A0+ (R$ mil) | – | 9,2 | 5,9 | 6,6 | 2,6 |

*Capital liberado: aproveitamento de 70% do potencial sem CD (R$ 4,32 mi nos quatro grupos) mais a consolidação no CD ([Tabela 3 da estimativa de benefícios](../002_Avaliacao_Inicial_Viabilidade/Beneficios_Impactos.md), só pneus, filtros, lubrificantes e rolamentos). Consumo que cruza CNPJs: consumo da safra 25/26 de URC, USL, UEL e UCP no que passa pelo CD (61% do consumo no A1 e 62% dos rolamentos no A2). Empilhamento: 12% de ICMS + 9,25% de PIS/Cofins, valores ilustrativos e não um parecer tributário. Risco de falta: seção 1.4. Custo por combinação = diferença de saldo frente à A0+ ÷ combinações de risco alto a menos que a A0+.*

A última linha resume o dilema da decisão. Todas as estruturas novas melhoram o atendimento e todas custam mais do que a otimização. A pergunta passa a ser **quanto vale, para a Atvos, evitar uma combinação de risco alto de falta**. O núcleo no Polo Norte empata com a otimização se evitar cerca de R$ 57 mil por ano em paradas e compras emergenciais, o que uma ou duas paradas de colhedora ou de moenda tendem a superar. O híbrido precisaria evitar R$ 0,60 mi por ano e o CD centralizado, R$ 1,92 mi. A Atvos ainda não informou esse histórico.

### 1.1.5. Diferenças em relação às estimativas anteriores, em seis grupos

As estimativas da Sprint 2 e a primeira versão da Sprint 3 foram calculadas no recorte de seis grupos e estimaram a A4 por proporção (40% do que o híbrido acrescenta). Esta página usa os quatro grupos e calcula a A4 juntando estoque e demanda só das usinas BRM. Toda a Sprint 3 (incluindo as subseções de economia e payback a seguir e a [seção 2](./Cenarios_Recomendacao.md)) já está unificada neste recorte, de modo que todo o fechamento do estudo usa os mesmos valores. A Tabela 1.5 registra o efeito da mudança no cenário esperado.

**Tabela 1.5 – Estimativa anterior (seis grupos) e esta página (quatro grupos), cenário esperado**

| Alternativa | Saldo anual: estimativa anterior | Saldo anual: esta página | Diferença frente à A0+: anterior / esta página | Capital liberado: anterior / esta página | Risco alto: anterior / esta página |
| --- | ---: | ---: | ---: | ---: | ---: |
| A0+ | +0,49 | +0,41 | – | 3,45 / 3,02 | 637 / 499 |
| A1 | −1,11 | −1,50 | −1,60 / −1,92 | 5,43 / 4,64 | 366 / 290 |
| A2 | +0,11 | −0,18 | −0,38 / −0,60 | 4,32 / 3,64 | 486 / 398 |
| A3 | +0,04 | −0,26 | −0,44 / −0,67 | 4,32 / 3,64 | 486 / 398 |
| A4 | +0,46 | +0,36 | −0,03 / −0,06 | 3,80 / 3,19 | ≈ 569 / 477 |

*Valores em R$ mi e em combinações com risco alto. Os números de risco dos dois recortes não são comparáveis entre si, porque partem de bases diferentes (712 combinações com risco alto hoje em seis grupos e 569 em quatro). Sem investimento, esta página reproduz os valores já indicados para quatro grupos na comparação dos modelos (+0,43, −1,17 e −0,04).*

**O que muda e o que não muda.**

- **A ordem das alternativas e o veredito se mantêm:** a otimização é a melhor em dinheiro, a A4 a acompanha de perto, e o CD centralizado e o híbrido completo não se pagam.
- **O híbrido passa a ser negativo no esperado** (−R$ 0,18 mi) e positivo só no favorável. Na estimativa anterior, ele era positivo em dois de três cenários.
- **A camada do Polo Norte é menor do que a estimativa por proporção.** Com quatro usinas, a variação de consumo de uma compensa menos a das outras: juntar só os rolamentos das usinas BRM reduz o estoque de segurança em cerca de R$ 0,09 mi, um quarto dos R$ 0,35 mi das oito usinas, e não 40%. A A4 libera R$ 0,17 mi a mais que a otimização (e não R$ 0,35 mi) e tira 22 combinações do risco alto (e não cerca de 68).
- **A participação do consumo entre CNPJs** é de 61% no A1 e 62% no A2 nos quatro grupos, contra 57% na estimativa anterior.
- **Porte, investimento e frete do A1 e do A2 seguem as hipóteses da Sprint 2, feitas para seis grupos.** Com quatro grupos, o CD centralizado gere 17% menos estoque e o híbrido 30% menos. Mesmo reduzindo equipe, área, investimento e viagens do híbrido nessa proporção (de 3 para 2 viagens por semana), o saldo chegaria a cerca de +R$ 0,24 mi, ainda abaixo da otimização.
- **O payback incremental da A4 deixa de acontecer.** Com quatro grupos, o capital adicional da A4 (R$ 0,17 mi) não chega a pagar o investimento adicional (R$ 147 mil) e a pessoa a mais na UMV. Pelo método da seção 1.3, a A4 termina os 5 anos cerca de R$ 0,17 mi abaixo da otimização.

### 1.1.6. Síntese da comparação

**Tabela 1.6 – Quadro final das alternativas (cenário esperado)**

| Dimensão | A0+ Atual otimizada | A1 CD centralizado | A2 Híbrido | A3 Otimizado + híbrido completo | A4 Otimizado + núcleo no Polo Norte |
| --- | --- | --- | --- | --- | --- |
| Investimento | R$ 57,5 mil | R$ 1,15 mi | R$ 506 mil | R$ 564 mil | R$ 205 mil |
| Saldo anual, com investimento | +R$ 0,41 mi | −R$ 1,50 mi | −R$ 0,18 mi | −R$ 0,26 mi | +R$ 0,36 mi |
| Diferença frente à A0+ | Referência | −R$ 1,92 mi | −R$ 0,60 mi | −R$ 0,67 mi | −R$ 0,06 mi |
| Positivo em quantos cenários | 3 de 3 | 1 de 3 | 1 de 3 | 1 de 3 | 2 de 3 |
| Capital liberado | R$ 3,02 mi | R$ 4,64 mi | R$ 3,64 mi | R$ 3,64 mi | R$ 3,19 mi |
| Exposição fiscal | Baixa, se as transferências ficarem na BRM | Até R$ 7,5 mi/ano | Até R$ 0,8 mi/ano | Até R$ 0,8 mi/ano | Nenhuma |
| Risco alto de falta | −12% | −49% | −30% | −30% | −16% (só nas usinas BRM) |
| Itens de uso contínuo na prateleira | Sim | Só a reserva local | Sim | Sim | Sim |
| Ponto fraco | Ajuda pouco no atendimento | Frete, impostos e dependência de um único CD | CD inteiro para guardar só rolamentos | Paga CD e frota para oito usinas | Não atende as usinas de CNPJ próprio |

**Em dinheiro, a otimização é a melhor alternativa e o núcleo no Polo Norte a acompanha de perto. No atendimento, só as alternativas com CD reduzem o risco de forma relevante, e cada uma delas custa mais do que entrega com os dados atuais.** A escolha depende do valor das paradas evitadas e do parecer fiscal, tratados na [seção 2](./Cenarios_Recomendacao.md).

---

## 1.2. Economia ou custo adicional em relação à situação atual

As seções 1.2 e 1.3 respondem a duas perguntas que a Atvos precisa ter respondidas antes de comparar as alternativas pelo retorno: quanto cada uma economiza, ou passa a custar a mais, frente à situação atual, e em quanto tempo o investimento volta para o caixa. As duas respostas usam as mesmas alternativas, premissas e cenários da seção 1.1 (Tabela 1.3) e da [análise de cenários](./Cenarios_Recomendacao.md) (Tabelas 2.1 a 2.4). Nenhum benefício ou custo novo foi acrescentado: o que muda é a forma de separar e de ler os valores.

### 1.2.1. Como o resultado foi separado

A redução dos estoques produz dois efeitos diferentes, que não podem ser somados. O primeiro é o **dinheiro liberado**: o estoque que deixa de ser recomprado, transferido ou vendido volta para o caixa uma única vez, durante a transição. O segundo é a **economia recorrente**: enquanto o estoque ficar menor, a Atvos deixa de pagar todo ano o custo de mantê-lo. Essa economia recorrente tem, por sua vez, duas partes de natureza diferente, e a separação entre elas é o que permite calcular o payback na seção 1.3.

**Tabela 1.7 – Efeitos considerados e como cada um entra na conta**

| Efeito | Natureza | Taxa ou base (esperado) | Como entra |
| --- | --- | --- | --- |
| **Capital liberado** | Caixa, efeito único | Redução do estoque (R$ 3,02 mi a R$ 4,64 mi) | Uma única vez, ao longo da transição. Nunca é somado à economia anual. |
| **Perdas, seguro e obsolescência evitados** | Caixa, recorrente | 4,0% a.a. sobre o capital liberado (3% a 5% nos cenários) | Despesa que deixa de existir todo ano: baixas de itens obsoletos, avarias e seguro do estoque. |
| **Custo de oportunidade do capital** | Econômico, recorrente | 13,5% a.a. sobre o capital liberado (12% a 15% nos cenários) | Rendimento do dinheiro liberado. Só vira caixa se o dinheiro for usado, por exemplo, para reduzir dívida. É a mesma coisa que o capital liberado, vista ao longo do tempo: na conta de caixa, entra um ou outro, nunca os dois. |
| **Ganho em compras e alívio no frete de entrada** | Caixa, recorrente | Tabela 2.2 | Menor preço e menos fretes fracionados na compra. |
| **Equipe, espaço, sistemas e frete de distribuição** | Caixa, recorrente | Tabela 2.2 | Custos novos de funcionamento. |
| **Investimento** | Caixa, efeito único | R$ 57,5 mil a R$ 1,38 mi | Desembolso inicial. Na visão econômica, convertido em custo anual equivalente (13,5% a.a., 5 anos no esperado). |

*A economia recorrente de 17,5% a.a. usada desde a [Sprint 2](../002_Avaliacao_Inicial_Viabilidade/Beneficios_Impactos.md) (seção 4.1.3) é a soma das duas taxas: 13,5% de custo de oportunidade e 4,0% de perdas, seguro e obsolescência. Armazenagem física (espaço e equipe das usinas) não está nessa taxa, porque os almoxarifados continuam operando.*

As contas usadas nesta seção são:

```text
Resultado de caixa recorrente  = ganho em compras + alívio no frete de entrada
                                 − equipe, espaço e sistemas − frete de distribuição
                                 + taxa de perdas × capital liberado
Saldo econômico                = resultado de caixa recorrente
                                 + taxa de custo de oportunidade × capital liberado
                                 − custo anual equivalente do investimento
Capital liberado               = redução do estoque, efeito único (fora das duas linhas acima)
```

O saldo econômico é o mesmo da Tabela 2.3. O resultado de caixa recorrente é a parte dele que aparece no caixa todo ano, sem depender do que a Atvos faz com o dinheiro liberado.

### 1.2.2. Resultado no cenário esperado

**Tabela 1.8 – Economia (+) ou custo adicional (−) frente à situação atual, cenário esperado, antes de tributos (R$ mi/ano, salvo indicação)**

| Componente | A0+ Atual otimizada | A1 CD centralizado | A2 Modelo híbrido | A3 Otimizado + híbrido completo | A4 Otimizado + núcleo no Polo Norte |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ganho em compras | 0,00 | +0,59 | +0,47 | +0,47 | 0,00 |
| Alívio no frete de entrada | 0,00 | +0,29 | +0,03 | +0,03 | 0,00 |
| Equipe, espaço e sistemas | 0,00 | −0,94 | −0,46 | −0,46 | −0,04 |
| Frete de distribuição e transferências | −0,10 | −1,93 | −0,72 | −0,78 | −0,10 |
| *Variação dos custos de funcionamento* | *−0,10* | *−1,99* | *−0,67* | *−0,73* | *−0,14* |
| Perdas, seguro e obsolescência evitados (4,0%) | +0,12 | +0,19 | +0,15 | +0,15 | +0,13 |
| **Resultado de caixa recorrente** | **+0,02** | **−1,80** | **−0,53** | **−0,58** | **−0,02** |
| Custo de oportunidade do capital liberado (13,5%) | +0,41 | +0,63 | +0,49 | +0,49 | +0,43 |
| *Saldo econômico antes do investimento* | *+0,43* | *−1,17* | *−0,04* | *−0,09* | *+0,41* |
| Custo anual equivalente do investimento | −0,02 | −0,33 | −0,15 | −0,16 | −0,06 |
| **Saldo econômico com investimento (Tabela 2.3)** | **+0,41** | **−1,50** | **−0,18** | **−0,26** | **+0,36** |
| **Capital liberado, efeito único (R$ mi)** | **3,02** | **4,64** | **3,64** | **3,64** | **3,19** |
| … obtido só com a otimização (R$ mi) | 3,02 | 3,02 | 3,02 | 3,02 | 3,02 |
| … adicional da alternativa (R$ mi) | – | 1,62 | 0,61 | 0,61 | 0,17 |
| Investimento, desembolso único (R$ mil) | 57,5 | 1.150 | 506 | 564 | 205 |

*Parcelas de funcionamento e investimento conforme a Tabela 1.3 e a Tabela 2.4. Perdas e custo de oportunidade calculados sobre o capital liberado: por exemplo, na A0+, 3,02 × 4,0% = 0,12 e 3,02 × 13,5% = 0,41. Eventuais diferenças de até R$ 0,01 mi entre a soma das parcelas e os totais decorrem de arredondamento. O capital liberado obtido só com a otimização é o da A0+; o capital adicional é a diferença para ele.*

**Leitura dos resultados.**

- **O valor da otimização está no dinheiro liberado, não na economia mensal.** A A0+ libera R$ 3,02 mi de uma vez, mas o resultado de caixa recorrente é de só +R$ 21 mil por ano: as perdas evitadas (R$ 121 mil) pagam o frete das transferências (R$ 100 mil) com pouca sobra. O saldo de +R$ 0,41 mi por ano vem quase todo do rendimento do capital liberado, ou seja, do que a Atvos faz com esse dinheiro.
- **Os três CDs custam mais caixa por ano do que economizam.** O CD centralizado tem custo adicional de caixa de R$ 1,80 mi por ano; o híbrido, de R$ 0,53 mi; o otimizado com híbrido completo, de R$ 0,58 mi. Só a frota de distribuição do CD centralizado (R$ 1,93 mi) supera todo o ganho em compras e de frete de entrada (R$ 0,88 mi).
- **No recorte de quatro grupos, nem o rendimento do capital salva o híbrido.** O híbrido libera R$ 3,64 mi, mas o rendimento desse capital não cobre o custo adicional de caixa, e o saldo fica em −R$ 0,18 mi. Além disso, 83% desse capital (R$ 3,02 mi) sai também sem CD. O que o híbrido acrescenta, R$ 0,61 mi, rende R$ 0,11 mi por ano, bem menos que o custo de caixa de R$ 0,53 mi.
- **O núcleo no Polo Norte é praticamente neutro no caixa.** A A4 tem resultado de caixa de −R$ 16 mil por ano, um pouco abaixo da A0+, porque a pessoa a mais na UMV (R$ 44 mil) custa mais do que as perdas evitadas pelo capital adicional (R$ 7 mil). Em troca, libera R$ 0,17 mi a mais e reduz o risco de falta nas usinas BRM (Tabela 2.8).
- **A maior parte do capital liberado não depende de CD.** A otimização responde por 65,1% do capital liberado pelo CD centralizado, 83,1% do liberado pelo híbrido e pela combinação completa, e 94,7% do liberado pelo núcleo no Polo Norte.

### 1.2.3. Faixa entre os cenários

**Tabela 1.9 – Resultado de caixa recorrente, saldo econômico e capital liberado por cenário (favorável / esperado / desfavorável)**

| Alternativa | Caixa recorrente (R$ mi/ano) | Caixa recorrente sem ganho em compras (R$ mi/ano) | Saldo econômico com investimento (R$ mi/ano) | Capital liberado, único (R$ mi) | Capital adicional frente à A0+ (R$ mi) |
| --- | --- | --- | --- | --- | --- |
| A0+ Atual otimizada | +0,12 / +0,02 / −0,09 | Igual | +0,66 / +0,41 / +0,16 | 3,67 / 3,02 / 2,16 | – |
| A1 CD centralizado | +0,96 / −1,80 / −4,89 | −0,29 / −2,39 / −5,04 | +1,64 / −1,50 / −4,89 | 5,69 / 4,64 / 3,31 | 2,02 / 1,62 / 1,15 |
| A2 Modelo híbrido | +0,94 / −0,53 / −2,39 | −0,18 / −1,00 / −2,50 | +1,57 / −0,18 / −2,29 | 4,70 / 3,64 / 2,37 | 1,03 / 0,61 / 0,21 |
| A3 Otimizado + híbrido completo | +0,91 / −0,58 / −2,48 | −0,21 / −1,06 / −2,58 | +1,53 / −0,26 / −2,39 | 4,70 / 3,64 / 2,37 | 1,03 / 0,61 / 0,21 |
| A4 Otimizado + núcleo no Polo Norte | +0,10 / −0,02 / −0,29 | Igual | +0,65 / +0,36 / −0,09 | 3,96 / 3,19 / 2,21 | 0,29 / 0,17 / 0,05 |

*Taxa de perdas de 5% / 4% / 3% e de custo de oportunidade de 15% / 13,5% / 12% nos cenários favorável, esperado e desfavorável (Tabela 2.2). O ganho em compras foi retirado na segunda coluna porque não depende de CD e pode ser obtido com contratos corporativos (seção 2.2.2).*

**Leitura dos resultados.**

- **Os CDs só geram caixa no cenário favorável, e por causa do ganho em compras.** Sem esse ganho, o resultado de caixa recorrente do CD centralizado, do híbrido e da combinação completa é negativo nos três cenários.
- **A otimização fica negativa no caixa recorrente só no desfavorável, e o capital liberado cobre isso com folga.** Com frete de transferência mais caro, a A0+ passa a custar cerca de R$ 85 mil por ano em caixa. O capital liberado nesse mesmo cenário, R$ 2,16 mi, cobriria esse custo por cerca de 25 anos.
- **Com o empilhamento de impostos, o custo adicional dos CDs aumenta muito.** Somando o imposto nas vendas entre CNPJs (Tabela 2.7), o custo adicional de caixa no esperado chega a cerca de R$ 9,3 mi por ano no CD centralizado, R$ 1,4 mi no híbrido e R$ 1,4 mi na combinação completa. A A0+ restrita às usinas BRM e a A4 não têm essa parcela.
- **Nada disso inclui o valor das paradas evitadas.** A redução do risco de falta (Tabela 2.8) é a vantagem real dos CDs e do núcleo no Polo Norte, mas ainda não tem preço. Se a Atvos medir esse custo, ele entra como economia de caixa recorrente e melhora todas as linhas acima, na proporção da redução de risco de cada alternativa.

---

## 1.3. Prazo para recuperar o investimento (payback)

### 1.3.1. Quando o payback foi calculado

O payback só faz sentido quando há economia líquida positiva para recuperar o investimento e quando os dados permitem montar um fluxo de caixa mês a mês. Na [Sprint 2](../002_Avaliacao_Inicial_Viabilidade/Viabilidade_Inicial.md) (seção 5.3), ele não foi calculado porque faltavam fluxo de caixa, cronograma, tributos e capital de giro. A Tabela 1.10 mostra o que mudou desde então.

**Tabela 1.10 – Dados necessários para o payback e situação atual**

| Dado | Situação | Como foi tratado |
| --- | --- | --- |
| Investimento | Hipótese da equipe escalada pela área (Tabela 2.2); sem cotação | Desembolso integral no mês 0. Erros de 20% a 30% mudam pouco o resultado (seção 2.1.4). |
| Fluxo recorrente de caixa | Separado do saldo econômico na seção 1.2 (Tabela 1.8) | Ganho em compras, frete, equipe e espaço a partir do mês 1; perdas evitadas proporcionais ao capital já liberado. |
| Cronograma de liberação do estoque | Não informado | Capital liberado em parcelas iguais ao longo dos 12 primeiros meses, enquanto o estoque em excesso é consumido sem recompra, transferido ou vendido. É uma hipótese otimista para os itens com mais de 12 meses de cobertura, que dependem de venda. |
| Capital de giro de transição | A confirmar (Tabela 3.1 da Sprint 2) | Considerado zero. Se existir, alonga o payback de todas as alternativas. |
| Impostos entre CNPJs | Sem parecer fiscal | Fora da conta. Só piora o A1, o A2 e o A3; a A0+ restrita às usinas BRM e a A4 não são afetadas. |
| Taxa de desconto e horizonte | 13,5% a.a.; 5 anos (10 no favorável), suposições da equipe | Payback descontado a 1,06% ao mês (equivalente a 13,5% a.a.); "não se paga" quando o acumulado não fica positivo dentro do horizonte. |
| Economia líquida positiva | Ver Tabela 1.9 | Payback operacional só quando o caixa recorrente é positivo; nas demais leituras, o resultado é mostrado e marcado quando o acumulado volta a ficar negativo. |

**Os dados são suficientes para um payback indicativo, não definitivo.** Eles bastam para a A0+ e a A4, cujo investimento é pequeno e não depende de imóvel nem de frota. Para o A1, o A2 e o A3, o payback depende de frete, imposto e ganho em compras ainda não confirmados, e por isso o resultado indica só a direção.

### 1.3.2. Método

O fluxo foi montado mês a mês com as parcelas da Tabela 1.8 e da Tabela 2.4 de cada cenário:

```text
Mês 0           − investimento
Meses 1 a 12    + capital liberado ÷ 12                      (só nas leituras com capital liberado)
Todo mês        + (ganho em compras + alívio no frete de entrada
                   − equipe, espaço e sistemas − frete de distribuição) ÷ 12
                + taxa de perdas × capital já liberado ÷ 12
Payback simples     = primeiro mês em que o fluxo acumulado fica ≥ 0
Payback descontado  = idem, com cada mês descontado a 1,06% (13,5% a.a.)
```

O resultado foi lido de três formas, porque cada uma responde a uma pergunta diferente:

| Leitura | Pergunta que responde | Quando usar |
| --- | --- | --- |
| **Operacional (sem capital liberado)** | A estrutura se paga com o que economiza todo mês? | Leitura principal. Mostra se a alternativa se sustenta depois que a transição termina. |
| **Com capital liberado** | Quando o caixa acumulado da Atvos volta a ficar positivo? | Mostra o efeito total no caixa, mas, nos CDs, mistura o capital que a otimização já liberaria. |
| **Incremental frente à A0+** | O que o CD acrescenta, além da otimização, paga o investimento adicional? | Leitura que decide entre a otimização e os CDs, pela mesma regra da seção 2.1.1. |

**Por que não dividir o investimento pelo saldo econômico.** O saldo econômico inclui o custo de oportunidade de 13,5% sobre o capital liberado. Contar o capital no caixa e também o seu rendimento seria contar o mesmo dinheiro duas vezes. Essa divisão aparece na Tabela 1.14 só para conciliação.

### 1.3.3. Resultado

**Tabela 1.11 – Payback operacional, sem o capital liberado (meses: simples, com o descontado entre parênteses)**

| Alternativa | Favorável | Esperado | Desfavorável |
| --- | --- | --- | --- |
| A0+ Atual otimizada | 14 (15) | Não se paga em 5 anos: +R$ 21 mil/ano para R$ 57,5 mil (cerca de 5 anos e meio) | Não se paga: caixa recorrente de −R$ 0,09 mi/ano |
| A1 CD centralizado | 14 (15) | Não se paga: −R$ 1,80 mi/ano | Não se paga: −R$ 4,89 mi/ano |
| A2 Modelo híbrido | 7 (7) | Não se paga: −R$ 0,53 mi/ano | Não se paga: −R$ 2,39 mi/ano |
| A3 Otimizado + híbrido completo | 8 (8) | Não se paga: −R$ 0,58 mi/ano | Não se paga: −R$ 2,48 mi/ano |
| A4 Otimizado + núcleo no Polo Norte | 37 (46) | Não se paga: −R$ 16 mil/ano | Não se paga: −R$ 0,29 mi/ano |

**Tabela 1.12 – Payback com o capital liberado (mês em que o acumulado fica positivo; acumulado simples ao fim do horizonte, R$ mi)**

| Alternativa | Favorável (10 anos) | Esperado (5 anos) | Desfavorável (5 anos) |
| --- | --- | --- | --- |
| A0+ Atual otimizada | Mês 1; +4,77 | **Mês 1; +3,02** | **Mês 1; +1,65** |
| A1 CD centralizado | Mês 2; +14,24 | Mês 6, mas volta a ficar negativo no mês 23; −5,59 | Não se paga; −22,55 |
| A2 Modelo híbrido | Mês 1; +13,63 | Mês 3; +0,42 | Não se paga; −10,28 |
| A3 Otimizado + híbrido completo | Mês 2; +13,25 | Mês 3; +0,09 | Não se paga; −10,75 |
| A4 Otimizado + núcleo no Polo Norte | Mês 1; +4,63 | **Mês 1; +2,85** | **Mês 2; +0,52** |

**Tabela 1.13 – Payback incremental frente à A0+, com o capital liberado adicional (mês; diferença acumulada simples ao fim do horizonte, R$ mi)**

| Alternativa | Investimento adicional (R$ mil, esperado) | Favorável | Esperado | Desfavorável | Sem ganho em compras |
| --- | ---: | --- | --- | --- | --- |
| A1 CD centralizado | 1.092,5 | Mês 4; +9,47 | Não se paga; −8,61 | Não se paga; −24,19 | Não se paga em nenhum cenário |
| A2 Modelo híbrido | 448,5 | Mês 3; +8,87 | Não se paga; −2,60 | Não se paga; −11,93 | Não se paga em nenhum cenário |
| A3 Otimizado + híbrido completo | 506,0 | Mês 3; +8,48 | Não se paga; −2,93 | Não se paga; −12,40 | Não se paga em nenhum cenário |
| A4 Otimizado + núcleo no Polo Norte | 147,2 | Mês 8, mas volta a ficar negativo no mês 59; −0,14 | Não se paga; −0,17 | Não se paga; −1,13 | Igual (a A4 não tem ganho em compras) |

*Fluxo da alternativa menos o fluxo da A0+, mês a mês, no mesmo cenário. Investimento adicional = investimento da alternativa − R$ 57,5 mil. Sem o ganho em compras, o A1, o A2 e o A3 chegam a empatar com a A0+ no favorável entre o 6º e o 8º mês, mas voltam a ficar abaixo dela antes do terceiro ano e terminam o horizonte negativos.*

**Tabela 1.14 – Para conciliação: investimento ÷ saldo econômico antes do investimento (meses)**

| Alternativa | Favorável | Esperado | Desfavorável |
| --- | ---: | ---: | ---: |
| A0+ Atual otimizada | 1,0 | 1,6 | 4,0 |
| A1 CD centralizado | 6,1 | – | – |
| A2 Modelo híbrido | 2,9 | – | – |
| A3 Otimizado + híbrido completo | 3,4 | – | – |
| A4 Otimizado + núcleo no Polo Norte | 3,6 | 5,9 | – |

*"–": saldo econômico com investimento negativo (Tabela 2.3). Esta divisão inclui o custo de oportunidade do capital liberado e não é o payback adotado (seção 1.3.2).*

**Leitura dos resultados.**

- **A otimização é a alternativa cujo investimento volta mais rápido e com mais segurança.** Com o capital liberado, os R$ 57,5 mil voltam no primeiro mês nos três cenários: só nesse mês, a transição libera cerca de R$ 252 mil, quatro vezes o desembolso. Mesmo com as transferências restritas às usinas BRM, quando o capital liberado cai para cerca de R$ 1,75 mi (seção 2.1.5), o primeiro mês ainda libera cerca de R$ 146 mil, mais de duas vezes o desembolso. Sem contar o capital liberado, porém, a otimização não se paga em 5 anos no esperado: as perdas evitadas mal cobrem o frete das transferências, e o caixa recorrente de R$ 21 mil por ano levaria cerca de 5 anos e meio para devolver o investimento. Ou seja, o retorno da otimização depende de efetivamente liberar o estoque.
- **Os CDs só têm payback no cenário favorável, e só por causa do ganho em compras.** Nesse cenário, eles se pagam em 7 a 14 meses, mas, sem o ganho em compras, nenhum deles recupera o investimento adicional frente à otimização em nenhum cenário.
- **No esperado, o payback do CD centralizado com o capital liberado é ilusório.** O acumulado fica positivo no mês 6 porque o estoque liberado entra no caixa, mas volta a ficar negativo no mês 23: o CD consome o dinheiro liberado para pagar frete e equipe. Ao fim de 5 anos, o caixa está R$ 5,59 mi pior do que na situação atual, e R$ 8,61 mi pior do que com a otimização.
- **O híbrido e a combinação completa só parecem se pagar porque usam o capital que a otimização já libera.** Com o capital liberado, o acumulado fica positivo no mês 3 e termina os 5 anos em +R$ 0,42 mi e +R$ 0,09 mi. Frente à otimização, porém, os dois perdem R$ 2,60 mi e R$ 2,93 mi no mesmo período.
- **O núcleo no Polo Norte não recupera, sozinho, o investimento adicional.** No esperado, os R$ 0,17 mi de capital adicional não chegam a pagar os R$ 147,2 mil de investimento adicional e a pessoa a mais na UMV, e a A4 termina os 5 anos R$ 0,17 mi abaixo da otimização. No favorável, chega a empatar no mês 8, mas volta a ficar abaixo no fim do horizonte. A vantagem dela é o atendimento, e só aparece no caixa se as paradas evitadas forem medidas (seção 2.2.3).

### 1.3.4. Conclusão sobre o payback

**Tabela 1.15 – Payback por alternativa, cenário esperado**

| Alternativa | Economia líquida | Payback | Situação |
| --- | --- | --- | --- |
| A0+ Atual otimizada | Positiva nos três cenários (saldo econômico) | **Mês 1 com o capital liberado; cerca de 5 anos e meio só com a economia recorrente** | Calculado, indicativo. Depende de executar a liberação do estoque, inclusive a venda dos itens parados. |
| A4 Otimizado + núcleo no Polo Norte | Positiva no esperado e no favorável (saldo econômico) | **Mês 1 com o capital liberado; não recupera o investimento adicional frente à otimização (−R$ 0,17 mi em 5 anos)** | Calculado, indicativo. Só se paga frente à otimização se as paradas evitadas forem comprovadas (seção 2.2.3). |
| A2 Modelo híbrido | Negativa no esperado e no desfavorável | Não se paga frente à otimização | Não calculado como payback: o retorno aparente vem do capital que a otimização já libera. |
| A3 Otimizado + híbrido completo | Negativa no esperado e no desfavorável | Não se paga frente à otimização | Não calculado como payback, pelo mesmo motivo do A2. |
| A1 CD centralizado | Negativa no esperado e no desfavorável | Não se paga | Não calculado: não há economia líquida para recuperar o investimento. |

O payback confirma a conclusão da [seção 2.2](./Cenarios_Recomendacao.md): **o investimento que volta mais rápido e com mais segurança é o da otimização**, desde que o estoque seja de fato liberado. O núcleo no Polo Norte não recupera o próprio investimento adicional só com o capital que libera; ele depende do valor das paradas evitadas. Os CDs para as oito usinas não recuperam o investimento com os dados atuais.

Para que o payback deixe de ser indicativo, faltam quatro dados: a cotação do investimento, o cronograma real de liberação do estoque (aqui suposto em 12 meses), o capital de giro da transição e o custo das paradas e compras emergenciais evitadas. Esse último é o único que pode encurtar o payback dos CDs e da A4, porque entra como economia de caixa recorrente. Para a A0+, mesmo com a liberação estendida para 24 meses, cada mês libera cerca de R$ 126 mil, e o investimento continua voltando no primeiro mês.

---

## 1.4. Atendimento às unidades e aos materiais essenciais

### 1.4.1. Como medimos o atendimento

Simulamos cada alternativa com o estoque de hoje, nas **4.262 combinações de unidade e material** dos quatro grupos que tiveram consumo entre nov/2025 e out/2026. As regras são as mesmas da [Sprint 1](../001_Diagnostico_Abastecimento/Diagnostico_MRO.md) e do [item 4 da Sprint 2](../002_Avaliacao_Inicial_Viabilidade/Beneficios_Impactos.md):

- **Risco de falta** = probabilidade × impacto. A probabilidade é 3 quando o estoque não cobre a demanda até a próxima entrega, 2 quando está abaixo do ponto de pedido e 1 nos demais casos. O impacto vem da frequência de uso (3 para uso em 7 ou mais meses por ano, 2 para 4 a 6 meses, 1 para até 3 meses). Risco alto a partir de 6 pontos.
- **A0+:** o estoque parado em uma unidade (sem consumo em 12 meses) vai para as unidades com falta do mesmo material, começando pelas de maior risco.
- **A1:** cada material vira um estoque único das oito usinas, comparado com a demanda somada durante o prazo do fornecedor mais o tempo de entrega do CD (2, 5 e 8 dias nos cenários).
- **A2 e A3:** o mesmo cálculo, só para rolamentos; os demais grupos ficam como na A0+. Por isso, A2 e A3 têm o mesmo risco. O capital dessas alternativas considera também parte dos itens de baixo giro dos outros grupos; incluí-los na simulação tende a reduzir um pouco mais o risco, e por isso os resultados de risco do A2, do A3 e da A4 são conservadores.
- **A4:** o mesmo cálculo, só para rolamentos e só entre UMV, UAE, UCR e UAT; o resto fica como na A0+.

O ponto de partida bate com a [Tabela 7 da comparação dos modelos](../002_Avaliacao_Inicial_Viabilidade/Comparacao_Modelos.md): 569 combinações com risco alto hoje, 499 na otimizada, 290 no CD centralizado (289 publicadas) e 398 no híbrido. O cálculo mostra onde o risco muda, não faltas confirmadas: a base não tem pedidos em aberto nem a criticidade operacional (VED) dos itens.

### 1.4.2. Atendimento por unidade

**Tabela 1.16 – Combinações com risco alto de falta por unidade (cenário esperado)**

| Unidade | CNPJ | Consumo safra 25/26 (R$ mi) | A0 | A0+ | A1 | A2 / A3 | A4 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Morro Vermelho (UMV), hub | BRM | 6,82 | 93 | 82 | 34 | 68 | 74 |
| Água Emendada (UAE) | BRM | 3,24 | 50 | 44 | 20 | 37 | 43 |
| Costa Rica (UCR) | BRM | 8,28 | 68 | 55 | 40 | 44 | 48 |
| Alto Taquari (UAT) | BRM | 4,63 | 60 | 54 | 30 | 45 | 48 |
| *Subtotal BRM* | | *22,97* | *271* | *235* | *124* | *194* | *213* |
| Rio Claro (URC) | Próprio | 7,89 | 84 | 73 | 45 | 55 | 73 |
| Santa Luzia (USL) | Próprio | 11,98 | 71 | 63 | 46 | 50 | 63 |
| Eldorado (UEL) | Próprio | 6,81 | 82 | 70 | 38 | 50 | 70 |
| Conquista do Pontal (UCP) | Próprio | 8,72 | 61 | 58 | 37 | 49 | 58 |
| *Subtotal CNPJ próprio* | | *35,40* | *298* | *264* | *166* | *204* | *264* |
| **Total** | | **58,37** | **569** | **499** | **290** | **398** | **477** |
| Variação frente à A0 | | | – | −12% | −49% | −30% | −16% |

*Fonte: elaboração própria a partir das bases da Atvos (Base_Planejamento_Materiais, 09/11/2026, e Planejamento_Materiais, 11/11/2026). Consumo valorizado pelo custo unitário do estoque atual. Grupo de CNPJ conforme a reunião com a Atvos, ainda não confirmado por documento.*

**Tabela 1.17 – O que muda na rotina de cada unidade**

| Unidade | Consumo que passa a vir de um ponto central: A1 / A2-A3 / A4 | Distância ao CD de oito usinas (Chapadão do Sul) | Distância ao núcleo na UMV (A4) | Envio de urgência no mesmo dia (A1, A2) | Envio vira venda entre CNPJs (A1, A2, A3) |
| --- | --- | --- | --- | --- | --- |
| UMV | Quase todo / 10% / 0% (guarda o núcleo) | 166 km, 3h | – | Sim, R$ 2,9 mil | Não |
| UAE | Quase todo / 10% / 10% | 260 km, 4h45 | 138 km, 2h30 | Sim, R$ 4,1 mil | Não |
| UCR | Quase todo / 10% / 10% | 67 km, 1h15 | 124 km, 2h15 | Sim, R$ 1,5 mil | Não |
| UAT | Quase todo / 12% / 12% | 146 km, 2h40 | 105 km, 1h55 | Sim, R$ 2,6 mil | Não |
| URC | Quase todo / 12% / 0% | 201 km, 3h40 | – | Sim, R$ 3,3 mil | **Sim** |
| USL | Quase todo / 11% / 0% | 445 km, 8h05 | – | **Não, D+1**, R$ 6,6 mil | **Sim** |
| UEL | Quase todo / 13% / 0% | 490 km, 8h55 | – | **Não, D+1**, R$ 7,1 mil | **Sim** |
| UCP | Quase todo / 9% / 0% | 574 km, 10h25 | – | **Não, D+1**, R$ 8,3 mil | **Sim** |

*Consumo do A2 e da A4: participação dos rolamentos no consumo da safra 25/26 de cada unidade. "Quase todo" no A1: as unidades guardam só uma reserva de 15% a 25% dos itens de uso contínuo. Distâncias rodoviárias entre sedes municipais ([Tabela 2.7 da Sprint 2](../002_Avaliacao_Inicial_Viabilidade/Comparacao_Regioes_CD.md)) e, no A4, rotas reais do piloto (apresentação Estoque compartilhado). Chapadão do Sul é usado como referência para os CDs de oito usinas por ser o melhor ponto único encontrado. Tempo a 55 km/h. Custo da viagem de urgência, ida e volta, no piso ANTT do cenário esperado (R$ 6,625/km e R$ 654 de carga e descarga).*

**Leitura dos resultados.**

- **A otimização melhora todas as unidades, mas pouco** (de 3 a 13 combinações a menos por usina), porque pouco do estoque parado é de material que falta em outra usina.
- **O CD centralizado é o que mais reduz o risco em todas as unidades**, mas muda a rotina de todas: a usina passa a depender da entrega do CD para quase todo o consumo, e 87% dele é de itens usados em 6 ou mais meses por ano. Para USL, UEL e UCP, que somam R$ 27,5 mi de consumo (47% do total), o CD fica a mais de 8 horas: uma urgência só chega no dia seguinte e custa de R$ 6,6 mil a R$ 8,3 mil por viagem.
- **O híbrido melhora todas as unidades, e mais as de CNPJ próprio.** URC, USL, UEL e UCP saem de 264 para 204 combinações (−60), contra −41 nas usinas BRM. Ou seja, 59% da melhora do híbrido acontece onde cada envio do CD é uma venda entre empresas.
- **O núcleo no Polo Norte só mexe nas usinas BRM** (−22 combinações: UMV −8, UAE −1, UCR −7 e UAT −6). As quatro usinas de CNPJ próprio ficam como na otimização, com 264 das 477 combinações de risco alto que sobram (55%). URC continua sendo a segunda unidade com mais risco da rede.
- **A UMV é a unidade que mais muda em qualquer alternativa com estoque conjunto.** Ela tem o maior risco hoje (93) e, no núcleo, passa a guardar os rolamentos das outras três usinas. A suspeita da Sprint 1 de que o hub abastece os satélites antes de si mesmo precisa ser verificada antes de ampliar o papel dela.

### 1.4.3. Atendimento por grupo de materiais

**Tabela 1.18 – Combinações com risco alto por grupo e por cenário**

| Grupo | A0 | A0+ | A1 | A2 / A3 | A4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Pneus | 67 | 62 | 44 | 62 | 62 |
| Filtros | 179 | 157 | 72 | 157 | 157 |
| Lubrificantes | 119 | 105 | 100 | 105 | 105 |
| Rolamentos | 204 | 175 | 74 | 74 | 153 |
| **Total, esperado (5 dias do ponto central à usina)** | **569** | **499** | **290** | **398** | **477** |
| Total, favorável (2 dias) | 569 | 499 | 225 | 380 | 469 |
| Total, desfavorável (8 dias) | 569 | 499 | 325 | 412 | 479 |

- **Rolamentos:** o problema é estoque no lugar errado. Juntar o estoque das oito usinas resolve quase tudo (de 175 para 74, −58% frente à A0+). Juntar só o das usinas BRM resolve bem menos (de 175 para 153, −13%), porque 107 das 175 combinações de risco alto de rolamentos (61%) estão nas usinas de CNPJ próprio.
- **Filtros:** só o CD centralizado reduz a falta (de 157 para 72), mas filtros são de uso semanal. O caminho sem tirá-los da usina é o estoque do fornecedor dentro da unidade, que a Atvos já usa.
- **Lubrificantes:** nenhuma alternativa resolve (de 119 para 100 no melhor caso). A solução está no contrato e nos estoques mínimos com a Petronas.
- **Pneus:** risco mais baixo e itens volumosos de giro alto. O ganho de centralizar é pequeno, com uma exceção: os pneus de alto valor e baixo giro (seção 1.4.4).

### 1.4.4. Atendimento aos materiais essenciais

Como a Atvos ainda não informou a criticidade operacional (VED), usamos os conjuntos de materiais essenciais da [comparação dos modelos](../002_Avaliacao_Inicial_Viabilidade/Comparacao_Modelos.md) (Tabela 14), mais dois indicadores de uso frequente e de valor.

**Tabela 1.19 – Como cada alternativa atende os materiais essenciais (cenário esperado)**

| Materiais essenciais | Tamanho | Indicador | A0 | A0+ | A1 | A2 / A3 | A4 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Uso recorrente** (6 ou mais meses por ano na unidade) | 1.492 combinações, 87% do consumo | Ficam na prateleira da usina? | Sim | Sim | **Não, só a reserva** | Sim | Sim |
| **Uso quase todo mês** (10 a 12 meses) | 663 combinações, 69% do consumo | Combinações com risco alto | 262 | 241 | 153 | 206 | 234 |
| **Itens A da curva ABC** (80% do valor consumido) | 91 materiais do recorte | Combinações com risco alto | 143 | 134 | 98 | 116 | 132 |
| **Críticos de baixo giro e alto valor** (R$ 5 mil ou mais, uso em 1 a 5 meses na rede) | 29 materiais, R$ 1,15 mi: 13 pneus e 16 rolamentos | Das 9 combinações sem nenhuma peça na unidade, quantas têm peça acessível em cerca de 5 dias | 0 | 5 | 9 | 2 | 1 |
| **Falta estrutural na rede** (estoque das oito usinas somado abaixo da demanda até a próxima entrega) | 268 materiais e 354 combinações, R$ 10,4 mi de consumo; 47 lubrificantes | Materiais resolvidos | 0 | 0 | 0 | 0 | 0 |

*Fonte: elaboração própria. Itens A: classificação da curva ABC da Sprint 1. Críticos de baixo giro: as 9 combinações sem peça local têm a peça em outra usina. Na A0 a usina espera o fornecedor (prazo mediano de 25 dias para esses itens); na A0+ só há transferência se a peça estiver parada em uma usina que não a usa (5 casos); no A2, no A3 e na A4 só entram rolamentos. Falta estrutural: 219 dos 268 materiais não têm estoque em nenhuma usina e são comprados conforme a necessidade.*

**Leitura dos resultados.**

- **Itens de uso contínuo:** só o CD centralizado os tira da usina. Em todas as outras alternativas, 87% do consumo continua na prateleira, que é o que a Atvos pediu para itens de altíssimo giro após o estudo de Mineiros.
- **Itens de maior valor e uso frequente:** o CD centralizado é o que mais reduz o risco (de 143 para 98 combinações nos itens A), seguido do híbrido (116). O núcleo no Polo Norte e a otimização mudam pouco (132 e 134), porque os itens A são sobretudo óleos, pneus e filtros, que ficam nas usinas.
- **Críticos de baixo giro: o achado mais importante desta verificação.** A comparação dos modelos tratava esses itens como o centro do ponto central do híbrido, mas 13 dos 29 são pneus de alto valor (de R$ 5 mil a R$ 22 mil por unidade), e 7 das 9 combinações sem peça local são pneus. Como a lista do híbrido e do núcleo foi pensada a partir dos rolamentos, esses pneus não estão garantidos nela. **Incluir os pneus de alto valor e baixo giro na lista do ponto central** (ou numa regra de transferência entre usinas) custa pouco, porque são poucas peças, e fecha essa lacuna.
- **Falta estrutural:** nenhuma alternativa resolve, porque não dá para redistribuir o que a rede não tem. Esses materiais pedem revisão de estoque mínimo e contratos de reposição, com prioridade para os 47 lubrificantes.
- **Itens vitais de uso raro:** o impacto usado no risco vem da frequência de uso, e por isso um rolamento de moenda que sai uma vez por ano nunca aparece como risco alto. Enquanto a classificação VED não for feita com a Manutenção, vale a regra prática das sprints anteriores: **o item que para equipamento crítico e não tem substituto mantém uma unidade de reserva na usina**, mesmo que o restante do estoque vá para o ponto central.

### 1.4.5. Síntese: como cada alternativa atende unidades e materiais essenciais

**Tabela 1.20 – Atendimento por alternativa**

| Alternativa | Unidades | Materiais essenciais | Atende bem? |
| --- | --- | --- | --- |
| **A0 Situação atual** | 569 combinações com risco alto; espera de cerca de 25 dias quando falta | Itens contínuos na prateleira; críticos de baixo giro esperam o fornecedor | Não: estoque alto e falta ao mesmo tempo |
| **A0+ Atual otimizada** | Todas melhoram pouco (−12%) | Pouca mudança; transfere parte dos críticos parados | Parcialmente: libera capital, mas mexe pouco na falta |
| **A1 CD centralizado** | Todas melhoram muito (−49%), mas dependem do CD para quase todo o consumo; USL, UEL e UCP a mais de 8 horas | Melhor resultado em itens A, uso frequente e críticos; tira da usina os itens de uso contínuo | Em números sim, na rotina não: troca a falta por dependência de um único ponto distante |
| **A2 Híbrido e A3 Otimizado + híbrido completo** | Todas melhoram (−30%), sobretudo as de CNPJ próprio | Resolve rolamentos; não garante os pneus críticos | Sim em rolamentos, mas a melhora maior depende de venda entre CNPJs |
| **A4 Otimizado + núcleo no Polo Norte** | Só as usinas BRM melhoram (−9% nelas, −16% na rede frente à A0); as de CNPJ próprio ficam como na A0+ | Melhora rolamentos no Polo Norte; não alcança pneus críticos nem as outras quatro usinas | Sim no Polo Norte, sem risco fiscal; precisa de solução própria para as usinas de CNPJ próprio |

**Conclusão da verificação.** Nenhuma alternativa atende bem as oito unidades e todos os materiais essenciais ao mesmo tempo. A que mais reduz a falta (A1) é a que mais muda a rotina das usinas e a mais cara. A que melhor equilibra custo e atendimento sem risco fiscal (A4) só alcança metade da rede. Para as quatro usinas de CNPJ próprio, o atendimento precisa vir de soluções que não troquem a propriedade do material: **estoque do fornecedor na usina** (filtros), **contrato de reposição** (lubrificantes), **estoque central do fornecedor** para rolamentos e pneus de alto valor e **transferências** apenas quando a regra fiscal permitir. Essas condições entram na recomendação da [seção 2.3](./Cenarios_Recomendacao.md).

---

## 1.5. Metodologia e limitações

**Tabela 1.21 – Regras de cálculo desta página**

| Indicador | Regra |
| --- | --- |
| Recorte | Códigos classificados na aba `Base_Consumo` (09/11/2026) como pneus e acessórios, filtros e elementos, lubrificantes e fluidos ou rolamentos e vedação: 2.475 materiais, R$ 19,79 mi de estoque e R$ 58,37 mi de consumo na safra 25/26, como na [comparação dos modelos](../002_Avaliacao_Inicial_Viabilidade/Comparacao_Modelos.md). |
| Consumo e estoque | Consumo mensal da aba `Consolidado` (11/11/2026), valorizado pelo custo unitário do estoque atual; estoque de todos os depósitos (`Base_Estoque_Atual`). |
| Prazo de reposição | O da unidade; senão, a mediana do material nas outras unidades; senão, a mediana do grupo. |
| Demanda no prazo e ponto de pedido | Consumo médio mensal × prazo ÷ 30,4; ponto de pedido = demanda no prazo + 1,65 × desvio-padrão mensal × √(prazo ÷ 30,4). |
| Estoque conjunto (A1, A2, A3, A4) | Estoque somado das unidades do conjunto contra a demanda somada no prazo do fornecedor (mediana das unidades) mais o tempo do ponto central à usina. |
| Capital liberado | A0+: 70% (50% a 85%) do potencial sem CD por grupo. A1: + aproveitamento × (consolidação de rolamentos + consolidação dos grupos contínuos × (1 − reserva local)). A2: + aproveitamento × consolidação de rolamentos + migração dos itens de baixo giro dos grupos contínuos. Aproveitamento, reserva e migração como no item 4 da Sprint 2. |
| Camada do Polo Norte (A4) | Mesma regra do A2, com a consolidação calculada só entre as quatro usinas BRM: R$ 0,09 mi em rolamentos e R$ 0,60 mi nos grupos contínuos. |
| Itens A | Classificação da curva ABC da Sprint 1 (valor consumido na safra 25/26, A até 80% acumulado), nos materiais do recorte. |
| Críticos de baixo giro | Preço unitário de R$ 5 mil ou mais e consumo em 1 a 5 dos últimos 12 meses na rede. |
| Falta estrutural | Estoque das oito usinas somado abaixo da demanda somada no prazo do fornecedor mais 5 dias. |
| Custo por combinação eliminada | (Saldo da A0+ − saldo da alternativa) ÷ (risco alto da A0+ − risco alto da alternativa). |

**Limitações**

- **Porte e custos herdados.** Equipe, área, investimento e viagens do A1 e do A2 seguem as hipóteses da Sprint 2, feitas para seis grupos. São conservadores para os quatro grupos; a seção 1.1.5 mostra que, mesmo reduzidos, não mudam a ordem das alternativas.
- **Foto de um momento.** O risco usa o estoque atual, sem pedidos em aberto e sem simular a operação mês a mês ou a diferença entre safra e entressafra.
- **Impacto provisório.** A frequência de uso substitui a criticidade operacional; itens vitais de uso raro estão subestimados.
- **Estoque conjunto por material.** Quando o estoque passa a ser conjunto, todas as unidades daquele material recebem o mesmo nível de probabilidade. Por isso, poucas combinações que hoje estão bem abastecidas aparecem com risco alto no conjunto (14 no núcleo do Polo Norte e 17 no híbrido), quando o estoque somado não cobre a demanda somada.
- **Distâncias de referência.** O CD de oito usinas foi posicionado em Chapadão do Sul e as distâncias são entre sedes municipais; as rotas reais podem diferir em até 67 km.
- **Recorte por grupo da base de 09/11.** A comparação de regiões usa a descrição do material (R$ 18,0 mi de estoque) e a base de 17/11 tem grupos mais amplos. A lista oficial de códigos dos quatro grupos ainda precisa ser confirmada com a Atvos.
- **Impostos ilustrativos.** As alíquotas não constituem parecer tributário.
- **Estimativas, não resultados.** Investimento, custos e benefícios são hipóteses da equipe a confirmar com cotações, frete contratado e dados da Atvos.

---

## 1.6. Fontes

**Documentos do projeto:** AGROTECH INTELI. Necessidades de materiais MRO; Abastecimento atual e seus custos; Comparação dos modelos de abastecimento; Comparação de regiões para o CD; Estimativa do investimento e dos custos de funcionamento (Tabelas 3.1, 3.4, 3.7 e 3.8); Estimativa de benefícios e impactos (seção 4.1.3, Tabela 4); Planilha e conclusão inicial de viabilidade (seção 5.3); Análise de cenários e recomendação final (seções 2.1 e 2.2, Tabelas 2.1 a 2.8). São Paulo, nov.–dez. 2026.

ATVOS. **Base de planejamento de materiais**: abas Base_Consumo e Base_Estoque_Atual. [*S. l.*]: Atvos, 2026. Documento interno, recebido em 9 nov. 2026.

ATVOS. **Planejamento de materiais**: aba Consolidado. [*S. l.*]: Atvos, 2026. Documento interno, versões recebidas em 11 nov. 2026 e 17 nov. 2026.

ATVOS. **Estoque compartilhado**: projeto Polo Norte. [*S. l.*]: Atvos, 2026. Apresentação interna (8 slides), recebida em 9 nov. 2026.

ATVOS. **Reunião de alinhamento do projeto**. [*S. l.*], nov. 2026. Transcrição interna da equipe.

BRASIL. Agência Nacional de Transportes Terrestres (ANTT). **Pisos mínimos de frete rodoviário de cargas** (carga geral). Brasília, 2026.

SIMCHI-LEVI, D.; KAMINSKY, P.; SIMCHI-LEVI, E. **Cadeia de suprimentos**: projeto e gestão. 3. ed. Porto Alegre: Bookman, 2010.
