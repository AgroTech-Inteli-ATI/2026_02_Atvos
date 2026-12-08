---
sidebar_position: 2
sidebar_label: 1. Economia, capital liberado e payback
slug: /sprint-3/analise-final-viabilidade
description: "Estimativa da economia ou do custo adicional de cada alternativa frente à situação atual, separando o capital liberado pela redução dos estoques da economia recorrente, e estimativa do prazo para recuperar o investimento (payback) quando há dados suficientes e economia líquida positiva."
---

# 1. Economia, capital liberado e prazo de retorno

**Referência:** dezembro de 2026 · **Moeda:** reais correntes de 2026, sem correção monetária.

Esta seção responde a duas perguntas que a Atvos precisa ter respondidas antes de comparar as alternativas pelo retorno: quanto cada uma economiza, ou passa a custar a mais, frente à situação atual, e em quanto tempo o investimento volta para o caixa. As duas respostas usam as mesmas alternativas, premissas e cenários da [análise de cenários](./Cenarios_Recomendacao.md) (Tabelas 2.1 a 2.4). Nenhum benefício ou custo novo foi acrescentado: o que muda é a forma de separar e de ler os valores.

| Seção | Conteúdo |
| --- | --- |
| **1.1. Economia ou custo adicional** | Resultado anual de cada alternativa frente à situação atual, separando o dinheiro liberado uma única vez pela redução dos estoques, o que é economia de caixa e o que é ganho econômico. |
| **1.2. Prazo para recuperar o investimento** | Payback de cada alternativa, quando há dados suficientes e economia líquida positiva, com e sem o capital liberado, e frente à situação atual otimizada. |

As alternativas são as mesmas da Tabela 2.1: **A0** situação atual (linha de base), **A0+** atual otimizada sem CD, **A1** CD centralizado, **A2** modelo híbrido, **A3** otimizado com híbrido completo e **A4** otimizado com núcleo híbrido no Polo Norte.

---

## 1.1. Economia ou custo adicional em relação à situação atual

### 1.1.1. Como o resultado foi separado

A redução dos estoques produz dois efeitos diferentes, que não podem ser somados. O primeiro é o **dinheiro liberado**: o estoque que deixa de ser recomprado, transferido ou vendido volta para o caixa uma única vez, durante a transição. O segundo é a **economia recorrente**: enquanto o estoque ficar menor, a Atvos deixa de pagar todo ano o custo de mantê-lo. Essa economia recorrente tem, por sua vez, duas partes de natureza diferente, e a separação entre elas é o que permite calcular o payback na seção 1.2.

**Tabela 1.1 – Efeitos considerados e como cada um entra na conta**

| Efeito | Natureza | Taxa ou base (esperado) | Como entra |
| --- | --- | --- | --- |
| **Capital liberado** | Caixa, efeito único | Redução do estoque (R\$ 3,45 mi a R\$ 5,43 mi) | Uma única vez, ao longo da transição. Nunca é somado à economia anual. |
| **Perdas, seguro e obsolescência evitados** | Caixa, recorrente | 4,0% a.a. sobre o capital liberado (3% a 5% nos cenários) | Despesa que deixa de existir todo ano: baixas de itens obsoletos, avarias e seguro do estoque. |
| **Custo de oportunidade do capital** | Econômico, recorrente | 13,5% a.a. sobre o capital liberado (12% a 15% nos cenários) | Rendimento do dinheiro liberado. Só vira caixa se o dinheiro for usado, por exemplo, para reduzir dívida. É a mesma coisa que o capital liberado, vista ao longo do tempo: na conta de caixa, entra um ou outro, nunca os dois. |
| **Ganho em compras e alívio no frete de entrada** | Caixa, recorrente | Tabela 2.2 | Menor preço e menos fretes fracionados na compra. |
| **Equipe, espaço, sistemas e frete de distribuição** | Caixa, recorrente | Tabela 2.2 | Custos novos de funcionamento. |
| **Investimento** | Caixa, efeito único | R\$ 57,5 mil a R\$ 1,38 mi | Desembolso inicial. Na visão econômica, convertido em custo anual equivalente (13,5% a.a., 5 anos no esperado). |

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

### 1.1.2. Resultado no cenário esperado

**Tabela 1.2 – Economia (+) ou custo adicional (−) frente à situação atual, cenário esperado, antes de tributos (R\$ mi/ano, salvo indicação)**

| Componente | A0+ Atual otimizada | A1 CD centralizado | A2 Modelo híbrido | A3 Otimizado + híbrido completo | A4 Otimizado + núcleo no Polo Norte |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ganho em compras | 0,00 | +0,78 | +0,62 | +0,62 | 0,00 |
| Alívio no frete de entrada | 0,00 | +0,36 | +0,06 | +0,06 | 0,00 |
| Equipe, espaço e sistemas | 0,00 | −0,94 | −0,46 | −0,46 | −0,04 |
| Frete de distribuição e transferências | −0,10 | −1,93 | −0,72 | −0,77 | −0,10 |
| *Variação dos custos de funcionamento* | *−0,10* | *−1,73* | *−0,50* | *−0,55* | *−0,14* |
| Perdas, seguro e obsolescência evitados (4,0%) | +0,14 | +0,22 | +0,17 | +0,17 | +0,15 |
| **Resultado de caixa recorrente** | **+0,04** | **−1,51** | **−0,33** | **−0,38** | **+0,01** |
| Custo de oportunidade do capital liberado (13,5%) | +0,47 | +0,73 | +0,58 | +0,58 | +0,51 |
| *Saldo econômico antes do investimento* | *+0,50* | *−0,78* | *+0,26* | *+0,21* | *+0,52* |
| Custo anual equivalente do investimento | −0,02 | −0,33 | −0,15 | −0,16 | −0,06 |
| **Saldo econômico com investimento (Tabela 2.3)** | **+0,49** | **−1,11** | **+0,11** | **+0,04** | **+0,46** |
| **Capital liberado, efeito único (R\$ mi)** | **3,45** | **5,43** | **4,32** | **4,32** | **3,80** |
| … obtido só com a otimização (R\$ mi) | 3,45 | 3,45 | 3,45 | 3,45 | 3,45 |
| … adicional da alternativa (R\$ mi) | – | 1,98 | 0,87 | 0,87 | 0,35 |
| Investimento, desembolso único (R\$ mil) | 57,5 | 1.150 | 506 | 564 | 205 |

*Parcelas de funcionamento e investimento conforme a Tabela 2.4. Perdas e custo de oportunidade calculados sobre o capital liberado: por exemplo, na A0+, 3,45 × 4,0% = 0,14 e 3,45 × 13,5% = 0,47. Eventuais diferenças de até R\$ 0,01 mi entre a soma das parcelas e os totais decorrem de arredondamento. O capital liberado obtido só com a otimização é o da A0+; o capital adicional é a diferença para ele.*

**Leitura dos resultados.**

- **O valor da otimização está no dinheiro liberado, não na economia mensal.** A A0+ libera R\$ 3,45 mi de uma vez, mas o resultado de caixa recorrente é de só +R\$ 38 mil por ano: as perdas evitadas (R\$ 138 mil) pagam o frete das transferências (R\$ 100 mil) com pouca sobra. O saldo de +R\$ 0,49 mi por ano vem quase todo do rendimento do capital liberado, ou seja, do que a Atvos faz com esse dinheiro.
- **Os três CDs custam mais caixa por ano do que economizam.** O CD centralizado tem custo adicional de caixa de R\$ 1,51 mi por ano; o híbrido, de R\$ 0,33 mi; o otimizado com híbrido completo, de R\$ 0,38 mi. Só a frota de distribuição do CD centralizado (R\$ 1,93 mi) supera todo o ganho em compras e de frete de entrada.
- **O saldo positivo do híbrido depende de um capital que a otimização já libera.** O híbrido só fica positivo (+R\$ 0,11 mi) porque o rendimento de R\$ 4,32 mi de capital liberado cobre o custo adicional de caixa. Mas 79,8% desse capital (R\$ 3,45 mi) sai também sem CD. O que o híbrido acrescenta, R\$ 0,87 mi, rende R\$ 0,15 mi por ano e não cobre o custo de caixa de R\$ 0,33 mi.
- **O núcleo no Polo Norte é praticamente neutro no caixa.** A A4 tem resultado de caixa de +R\$ 12 mil por ano, um pouco abaixo da A0+, porque a pessoa a mais na UMV (R\$ 44 mil) custa mais do que as perdas evitadas pelo capital adicional (R\$ 14 mil). Em troca, libera R\$ 0,35 mi a mais e reduz o risco de falta (Tabela 2.8).
- **A maior parte do capital liberado não depende de CD.** A otimização responde por 63,5% do capital liberado pelo CD centralizado, 79,8% do liberado pelo híbrido e pela combinação completa, e 90,8% do liberado pelo núcleo no Polo Norte.

### 1.1.3. Faixa entre os cenários

**Tabela 1.3 – Resultado de caixa recorrente, saldo econômico e capital liberado por cenário (favorável / esperado / desfavorável)**

| Alternativa | Caixa recorrente (R\$ mi/ano) | Caixa recorrente sem ganho em compras (R\$ mi/ano) | Saldo econômico com investimento (R\$ mi/ano) | Capital liberado, único (R\$ mi) | Capital adicional frente à A0+ (R\$ mi) |
| --- | --- | --- | --- | --- | --- |
| A0+ Atual otimizada | +0,15 / +0,04 / −0,08 | Igual | +0,77 / +0,49 / +0,20 | 4,19 / 3,45 / 2,47 | – |
| A1 CD centralizado | +1,49 / −1,51 / −4,81 | −0,11 / −2,29 / −5,02 | +2,32 / −1,11 / −4,74 | 6,65 / 5,43 / 3,88 | 2,46 / 1,98 / 1,41 |
| A2 Modelo híbrido | +1,36 / −0,33 / −2,33 | −0,08 / −0,95 / −2,48 | +2,12 / +0,11 / −2,18 | 5,56 / 4,32 / 2,84 | 1,37 / 0,87 / 0,37 |
| A3 Otimizado + híbrido completo | +1,33 / −0,38 / −2,41 | −0,11 / −1,00 / −2,56 | +2,08 / +0,04 / −2,28 | 5,56 / 4,32 / 2,84 | 1,37 / 0,87 / 0,37 |
| A4 Otimizado + núcleo no Polo Norte | +0,14 / +0,01 / −0,27 | Igual | +0,81 / +0,46 / −0,01 | 4,74 / 3,80 / 2,62 | 0,55 / 0,35 / 0,15 |

*Taxa de perdas de 5% / 4% / 3% e de custo de oportunidade de 15% / 13,5% / 12% nos cenários favorável, esperado e desfavorável (Tabela 2.2). O ganho em compras foi retirado na segunda coluna porque não depende de CD e pode ser obtido com contratos corporativos (seção 2.2.2).*

**Leitura dos resultados.**

- **Os CDs só geram caixa no cenário favorável, e por causa do ganho em compras.** Sem esse ganho, o resultado de caixa recorrente do CD centralizado, do híbrido e da combinação completa é negativo nos três cenários.
- **A otimização fica negativa no caixa recorrente só no desfavorável, e o capital liberado cobre isso com folga.** Com frete de transferência mais caro, a A0+ passa a custar R\$ 76 mil por ano em caixa. O capital liberado nesse mesmo cenário, R\$ 2,47 mi, cobriria esse custo por mais de 30 anos.
- **Com o empilhamento de impostos, o custo adicional dos CDs aumenta muito.** Somando o imposto nas vendas entre CNPJs (Tabela 2.7), o custo adicional de caixa no esperado chega a cerca de R\$ 10,3 mi por ano no CD centralizado e R\$ 1,8 mi no híbrido e na combinação completa. A A0+ restrita às usinas BRM e a A4 não têm essa parcela.
- **Nada disso inclui o valor das paradas evitadas.** A redução do risco de falta (Tabela 2.8) é a vantagem real dos CDs e do núcleo no Polo Norte, mas ainda não tem preço. Se a Atvos medir esse custo, ele entra como economia de caixa recorrente e melhora todas as linhas acima, na proporção da redução de risco de cada alternativa.

---

## 1.2. Prazo para recuperar o investimento (payback)

### 1.2.1. Quando o payback foi calculado

O payback só faz sentido quando há economia líquida positiva para recuperar o investimento e quando os dados permitem montar um fluxo de caixa mês a mês. Na [Sprint 2](../002_Avaliacao_Inicial_Viabilidade/Viabilidade_Inicial.md) (seção 5.3), ele não foi calculado porque faltavam fluxo de caixa, cronograma, tributos e capital de giro. A Tabela 1.4 mostra o que mudou desde então.

**Tabela 1.4 – Dados necessários para o payback e situação atual**

| Dado | Situação | Como foi tratado |
| --- | --- | --- |
| Investimento | Hipótese da equipe escalada pela área (Tabela 2.2); sem cotação | Desembolso integral no mês 0. Erros de 20% a 30% mudam pouco o resultado (seção 2.1.4). |
| Fluxo recorrente de caixa | Separado do saldo econômico nesta seção (Tabela 1.2) | Ganho em compras, frete, equipe e espaço a partir do mês 1; perdas evitadas proporcionais ao capital já liberado. |
| Cronograma de liberação do estoque | Não informado | Capital liberado em parcelas iguais ao longo dos 12 primeiros meses, enquanto o estoque em excesso é consumido sem recompra, transferido ou vendido. |
| Capital de giro de transição | A confirmar (Tabela 3.1 da Sprint 2) | Considerado zero. Se existir, alonga o payback de todas as alternativas. |
| Impostos entre CNPJs | Sem parecer fiscal | Fora da conta. Só piora o A1, o A2 e o A3; a A0+ e a A4 restritas às usinas BRM não são afetadas. |
| Taxa de desconto e horizonte | 13,5% a.a.; 5 anos (10 no favorável), suposições da equipe | Payback descontado a 1,06% ao mês (equivalente a 13,5% a.a.); "não se paga" quando o acumulado não fica positivo dentro do horizonte. |
| Economia líquida positiva | Ver Tabela 1.3 | Payback operacional só quando o caixa recorrente é positivo; nas demais leituras, o resultado é mostrado e marcado quando o acumulado volta a ficar negativo. |

**Os dados são suficientes para um payback indicativo, não definitivo.** Eles bastam para a A0+ e a A4, cujo investimento é pequeno e não depende de imóvel nem de frota. Para o A1, o A2 e o A3, o payback depende de frete, imposto e ganho em compras ainda não confirmados, e por isso o resultado indica só a direção.

### 1.2.2. Método

O fluxo foi montado mês a mês com as parcelas da Tabela 1.2 e da Tabela 2.4 de cada cenário:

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

**Por que não dividir o investimento pelo saldo econômico.** O saldo econômico inclui o custo de oportunidade de 13,5% sobre o capital liberado. Contar o capital no caixa e também o seu rendimento seria contar o mesmo dinheiro duas vezes. Essa divisão, usada como referência na seção 2.1.6 ("cerca de um mês e meio" para a A0+), aparece na Tabela 1.8 só para conciliação.

### 1.2.3. Resultado

**Tabela 1.5 – Payback operacional, sem o capital liberado (meses: simples, com o descontado entre parênteses)**

| Alternativa | Favorável | Esperado | Desfavorável |
| --- | --- | --- | --- |
| A0+ Atual otimizada | 13 (13) | **39 (48)** | Não se paga: caixa recorrente de −R\$ 0,08 mi/ano |
| A1 CD centralizado | 9 (9) | Não se paga: −R\$ 1,51 mi/ano | Não se paga: −R\$ 4,81 mi/ano |
| A2 Modelo híbrido | 5 (5) | Não se paga: −R\$ 0,33 mi/ano | Não se paga: −R\$ 2,33 mi/ano |
| A3 Otimizado + híbrido completo | 5 (6) | Não se paga: −R\$ 0,38 mi/ano | Não se paga: −R\$ 2,41 mi/ano |
| A4 Otimizado + núcleo no Polo Norte | 28 (33) | Não se paga em 5 anos: +R\$ 12 mil/ano para R\$ 205 mil (cerca de 17 anos) | Não se paga: −R\$ 0,27 mi/ano |

**Tabela 1.6 – Payback com o capital liberado (mês em que o acumulado fica positivo; acumulado simples ao fim do horizonte, R\$ mi)**

| Alternativa | Favorável (10 anos) | Esperado (5 anos) | Desfavorável (5 anos) |
| --- | --- | --- | --- |
| A0+ Atual otimizada | Mês 1; +5,53 | **Mês 1; +3,52** | **Mês 1; +2,00** |
| A1 CD centralizado | Mês 2; +20,50 | Mês 4, mas volta a ficar negativo no mês 34; −3,38 | Não se paga; −21,62 |
| A2 Modelo híbrido | Mês 1; +18,61 | Mês 2; +2,10 | Não se paga; −9,52 |
| A3 Otimizado + híbrido completo | Mês 1; +18,26 | Mês 2; +1,79 | Não se paga; −9,98 |
| A4 Otimizado + núcleo no Polo Norte | Mês 1; +5,80 | **Mês 1; +3,59** | **Mês 2; +1,02** |

**Tabela 1.7 – Payback incremental frente à A0+, com o capital liberado adicional (mês; diferença acumulada simples ao fim do horizonte, R\$ mi)**

| Alternativa | Investimento adicional (R\$ mil, esperado) | Favorável | Esperado | Desfavorável | Sem ganho em compras |
| --- | ---: | --- | --- | --- | --- |
| A1 CD centralizado | 1.092,5 | Mês 3; +14,97 | Não se paga; −6,90 | Não se paga; −23,62 | Não se paga em nenhum cenário |
| A2 Modelo híbrido | 448,5 | Mês 2; +13,08 | Mês 12, mas volta a ficar negativo no mês 14; −1,42 | Não se paga; −11,52 | Não se paga em nenhum cenário |
| A3 Otimizado + híbrido completo | 506,5 | Mês 2; +12,73 | Não se paga; −1,73 | Não se paga; −11,98 | Não se paga em nenhum cenário |
| A4 Otimizado + núcleo no Polo Norte | 147,5 | Mês 4; +0,26 | **Mês 6; +0,07** | Não se paga; −0,98 | Igual (a A4 não tem ganho em compras) |

*Fluxo da alternativa menos o fluxo da A0+, mês a mês, no mesmo cenário. Investimento adicional = investimento da alternativa − R\$ 57,5 mil.*

**Tabela 1.8 – Para conciliação: investimento ÷ saldo econômico antes do investimento (meses)**

| Alternativa | Favorável | Esperado | Desfavorável |
| --- | ---: | ---: | ---: |
| A0+ Atual otimizada | 0,9 | 1,4 | 3,1 |
| A1 CD centralizado | 4,4 | – | – |
| A2 Modelo híbrido | 2,2 | 23,7 | – |
| A3 Otimizado + híbrido completo | 2,5 | 32,9 | – |
| A4 Otimizado + núcleo no Polo Norte | 2,9 | 4,7 | – |

*"–": saldo econômico com investimento negativo (Tabela 2.3). Esta divisão inclui o custo de oportunidade do capital liberado e não é o payback adotado (seção 1.2.2).*

**Leitura dos resultados.**

- **A otimização é a única alternativa com payback em todas as leituras do cenário esperado.** Com o capital liberado, o investimento de R\$ 57,5 mil volta no primeiro mês: só nesse mês, a transição libera cerca de R\$ 288 mil, cinco vezes o desembolso. Mesmo sem contar o capital liberado, as perdas evitadas pagam o investimento em 39 meses (48 com desconto), dentro do horizonte de 5 anos. No desfavorável, o caixa recorrente fica negativo, mas o capital liberado mantém o acumulado em +R\$ 2,0 mi ao fim de 5 anos.
- **Os CDs só têm payback no cenário favorável, e só por causa do ganho em compras.** Nesse cenário, eles se pagam em 5 a 9 meses, mas, sem o ganho em compras, nenhum deles recupera o investimento adicional frente à otimização em nenhum cenário.
- **No esperado, o payback do CD centralizado com o capital liberado é ilusório.** O acumulado fica positivo no mês 4 porque o estoque liberado entra no caixa, mas volta a ficar negativo no mês 34: o CD consome o dinheiro liberado para pagar frete e equipe. Ao fim de 5 anos, o caixa está R\$ 3,38 mi pior do que na situação atual, e R\$ 6,90 mi pior do que com a otimização.
- **O híbrido e a combinação completa só parecem se pagar porque usam o capital que a otimização já libera.** Com o capital liberado, o acumulado fica positivo no mês 2 e termina os 5 anos em +R\$ 2,10 mi e +R\$ 1,79 mi. Frente à otimização, porém, os dois perdem R\$ 1,42 mi e R\$ 1,73 mi no mesmo período. O híbrido chega a empatar no mês 12, quando termina a liberação adicional, e volta a perder dois meses depois.
- **O núcleo no Polo Norte recupera o investimento adicional em 6 meses, mas o ganho é pequeno.** Os R\$ 0,35 mi de capital adicional pagam os R\$ 147,5 mil de investimento adicional e terminam os 5 anos com +R\$ 0,07 mi frente à otimização. Como a pessoa a mais custa mais do que as perdas que o capital adicional evita, essa vantagem cai cerca de R\$ 26 mil por ano depois da transição e só volta a crescer se as paradas evitadas forem confirmadas. No desfavorável, com uma viagem extra por semana, a A4 não se paga frente à otimização.

### 1.2.4. Conclusão sobre o payback

**Tabela 1.9 – Payback por alternativa, cenário esperado**

| Alternativa | Economia líquida | Payback | Situação |
| --- | --- | --- | --- |
| A0+ Atual otimizada | Positiva nos três cenários (saldo econômico) | **Mês 1 com o capital liberado; 39 meses (48 descontado) só com a economia recorrente** | Calculado, indicativo. Depende de executar a liberação no primeiro ano. |
| A4 Otimizado + núcleo no Polo Norte | Positiva no esperado e no favorável | **Mês 1 com o capital liberado; 6 meses para o investimento adicional frente à otimização** | Calculado, indicativo. Depende de não haver frota dedicada e de a equipe atual absorver parte do trabalho (seção 2.2.3). |
| A2 Modelo híbrido | Saldo econômico positivo, mas caixa recorrente negativo | Não se paga frente à otimização | Não calculado como payback: o retorno aparente vem do capital que a otimização já libera. |
| A3 Otimizado + híbrido completo | Saldo econômico positivo, mas caixa recorrente negativo | Não se paga frente à otimização | Não calculado como payback, pelo mesmo motivo do A2. |
| A1 CD centralizado | Negativa no esperado e no desfavorável | Não se paga | Não calculado: não há economia líquida para recuperar o investimento. |

O payback confirma a conclusão da [seção 2.2](./Cenarios_Recomendacao.md): **o investimento que volta mais rápido e com mais segurança é o da otimização**, e o núcleo no Polo Norte é a única camada adicional que recupera o próprio investimento no esperado, ainda que com margem pequena. Os CDs para as oito usinas não recuperam o investimento com os dados atuais.

Para que o payback deixe de ser indicativo, faltam quatro dados: a cotação do investimento, o cronograma real de liberação do estoque (aqui suposto em 12 meses), o capital de giro da transição e o custo das paradas e compras emergenciais evitadas. Esse último é o único que pode encurtar o payback dos CDs e da A4, porque entra como economia de caixa recorrente. Para a A0+, mesmo com a liberação estendida para 24 meses, cada mês libera cerca de R\$ 144 mil, e o investimento continua voltando no primeiro mês.

---

## Fontes

**Documentos do projeto:** AGROTECH INTELI. Análise de cenários e recomendação final (seções 2.1 e 2.2, Tabelas 2.1 a 2.8); Estimativa do investimento e dos custos de funcionamento (Tabelas 3.1, 3.4, 3.7 e 3.8); Estimativa de benefícios e impactos (seção 4.1.3, Tabela 4); Planilha e conclusão inicial de viabilidade (seção 5.3). São Paulo, nov.–dez. 2026.

ATVOS. **Base de planejamento de materiais**: abas Base_Consumo e Base_Estoque_Atual. [*S. l.*]: Atvos, 2026. Documento interno, recebido em 9 nov. 2026.

ATVOS. **Planejamento de materiais**: aba Consolidado. [*S. l.*]: Atvos, 2026. Documento interno, versões recebidas em 11 nov. 2026 e 17 nov. 2026.

BRASIL. Agência Nacional de Transportes Terrestres (ANTT). **Pisos mínimos de frete rodoviário de cargas** (carga geral). Brasília, 2026.

SIMCHI-LEVI, D.; KAMINSKY, P.; SIMCHI-LEVI, E. **Cadeia de suprimentos**: projeto e gestão. 3. ed. Porto Alegre: Bookman, 2010.
