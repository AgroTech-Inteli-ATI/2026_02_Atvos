---
sidebar_position: 5
sidebar_label: Anexo A — A decisão com seis grupos
slug: /sprint-3/anexo-seis-grupos
description: "Comparação da decisão nos recortes de quatro e de seis grupos de materiais MRO: base de dados, resultado econômico, sensibilidade, atendimento às unidades e aos materiais essenciais, impostos, payback, tratamento dos dois grupos adicionais e veredito de cada alternativa."
---

# Anexo A — A decisão com seis grupos

<div className="doc-meta">
  <span><strong>Referência:</strong> dezembro de 2026</span>
  <span><strong>Moeda:</strong> reais correntes de 2026, sem correção monetária</span>
  <span><strong>Recortes comparados:</strong> quatro grupos (escopo oficial) e seis grupos (escopo original do estudo)</span>
</div>

Este anexo não muda a recomendação do estudo. Ele existe para responder a uma pergunta que surgiu na revisão: **a decisão seria a mesma se o estudo tivesse mantido os seis grupos originais?** Em vez de repetir as seções 1 e 2 em outro recorte, ele coloca os dois recortes lado a lado, com as mesmas alternativas, as mesmas premissas e os mesmos três cenários, e traz em uma só página tudo o que é preciso para reproduzir a comparação.

| Seção | Pergunta |
| --- | --- |
| **A.1. Por que comparar os dois recortes** | O que os dois grupos retirados do escopo poderiam mudar na decisão? |
| **A.2. O que muda na base de dados** | Quanto de estoque, consumo e risco cada recorte cobre, e como são os dois grupos adicionais? |
| **A.3. Como a comparação foi feita** | De onde vem cada número, o que foi recalculado e o que não pode ser comparado diretamente? |
| **A.4. Resultado econômico** | Como fica o saldo de cada alternativa nos três cenários, o que mais pesa nele e qual o efeito do imposto? |
| **A.5. Atendimento às unidades e aos materiais essenciais** | O que muda no risco de falta por unidade, por grupo e nos materiais de que a operação mais depende? |
| **A.6. Payback** | O prazo de retorno de cada alternativa muda com seis grupos? |
| **A.7. Tratamento dos dois grupos adicionais** | Se transmissão e mangueiras e desgaste agrícola voltarem ao escopo, onde cada um deve ficar? |
| **A.8. O que muda e o que não muda** | A leitura muda em algum ponto relevante para a decisão? |
| **A.9. Veredito nos dois recortes** | A recomendação se mantém? |

---

## A.1. Por que comparar os dois recortes

O estudo começou com seis grupos de materiais: pneus, filtros, lubrificantes, rolamentos, mangueiras e peças de desgaste agrícola. Na Sprint 2, o escopo foi reduzido a quatro, e transmissão e mangueiras e desgaste agrícola saíram. As seções 1 e 2 já estão nesse recorte oficial.

A pergunta da revisão faz sentido porque os dois grupos retirados não são neutros. **Transmissão e mangueiras** é um grupo de uso esporádico, com muito estoque parado e repetido entre as usinas, o mesmo perfil dos rolamentos e exatamente o tipo de material que um ponto central resolve melhor. Sem ele, o CD do modelo híbrido ficou com basicamente um grupo para guardar. **Desgaste agrícola**, ao contrário, é um grupo de uso contínuo e muito sazonal, que tende a ficar na usina em qualquer alternativa. Se algum recorte favorece o CD, é o de seis grupos, e por isso ele é o teste mais exigente para a recomendação.

## A.2. O que muda na base de dados

**Tabela A.1 – Os dois recortes**

| Indicador | Quatro grupos (escopo oficial) | Seis grupos (escopo original) | Diferença |
| --- | ---: | ---: | ---: |
| Grupos incluídos | Pneus, filtros, lubrificantes e rolamentos | Os quatro, mais transmissão e mangueiras e desgaste agrícola | +2 grupos |
| Materiais | 2.475 | 3.201 | +726 |
| Combinações de unidade e material | 6.631 | 8.224 | +1.593 |
| Combinações com consumo nos últimos 12 meses | 4.262 | 5.263 | +1.001 |
| Estoque atual (R$ mi) | 19,79 | 23,96 | +4,17 |
| Consumo da safra 25/26 (R$ mi) | 58,37 | 72,35 | +13,98 |
| Participação das usinas de CNPJ próprio no consumo | 60,6% | 60,5% | Praticamente igual |
| Teto do potencial sem CD (R$ mi) | 4,32 | 4,93 | +0,61 |
| Combinações com risco alto de falta hoje | 569 | 712 | +143 |

**Tabela A.2 – Perfil dos dois grupos que entram no recorte de seis grupos**

| Indicador | Transmissão e mangueiras | Desgaste agrícola |
| --- | ---: | ---: |
| Materiais | 617 | 109 |
| Estoque atual (R$ mi) | 2,28 | 1,87 |
| Consumo da safra 25/26 (R$ mi) | 5,74 | 8,24 |
| Cobertura do estoque (meses) | 4,2 | 2,4 |
| Estoque em depósitos de obsoletos e baixo giro | 20,2% | 3,9% |
| Combinações com consumo em até 5 dos 34 meses | 56% | 30% |
| Consumo na safra frente à entressafra | 1,2 vez (sem sazonalidade forte) | 2,8 vezes (pico em julho) |
| Concentração de fornecedores | Pulverizada: 34 fornecedores; 63% do gasto em itens comprados de mais de um fornecedor | Concentrada: Bússola com 78% do valor |
| Combinações com risco alto hoje | 87 | 56 |
| Perfil de uso | Esporádico (cauda longa), com alguns itens contínuos de alto valor, como correntes de colhedora | Contínuo e concentrado em poucos itens (7 de 85 fazem 80% do consumo) |

*Fonte: bases de planejamento de materiais da Atvos (09 e 11/11/2026), com as mesmas regras de recorte e valorização usadas em todo o estudo; perfis de uso, sazonalidade e fornecedores conforme o diagnóstico de materiais e o mapeamento de fornecedores.*

## A.3. Como a comparação foi feita

**As alternativas, as premissas e os cenários são os mesmos nos dois recortes.** As faixas de ganho em compras, frete, instalação e redução de estoques são as da Tabela 2.2, e o porte, o investimento e o frete dos CDs seguem a mesma hipótese nos dois casos. Essa hipótese foi dimensionada para seis grupos, o que torna o recorte de seis grupos o mais favorável ao CD.

**De onde vem cada número:**

| Informação | Quatro grupos | Seis grupos |
| --- | --- | --- |
| Saldo, capital e risco da A0+, do A1, do A2 e do A3 | Seções 1 e 2 (Tabelas 1.3, 2.3 e 2.4) | Mesmas regras de cálculo, com os valores por grupo da estimativa de benefícios; a composição completa está na Tabela A.4 |
| A4 Otimizado + núcleo no Polo Norte | Calculada juntando estoque e demanda só das usinas BRM (seção 1.1) | **Recalculada neste anexo pelo mesmo método**, nos seis grupos |
| Risco por unidade, por grupo e materiais essenciais | Seção 1.4 | Estimativa de benefícios (A0, A0+, A1 e A2) e simulação deste anexo (A4 e materiais essenciais) |
| Participação dos CNPJs e otimização restrita à BRM | Calculadas a partir das bases da Atvos | Calculadas a partir das bases da Atvos |

Para garantir que os números recalculados seguem o mesmo método do estudo, a simulação foi refeita a partir das bases da Atvos e validada contra os valores já publicados. Ela reproduz o estoque de segurança das oito usinas e a redução por consolidação em cada grupo (R$ 10,10 mi e R$ 2,93 mi), a consolidação só entre as usinas BRM nos quatro grupos (R$ 0,09 mi em rolamentos e R$ 0,60 mi nos grupos contínuos), o teto do potencial sem CD (R$ 4,93 mi), o risco de falta atual (712 combinações com risco alto, inclusive por grupo), o risco do CD centralizado (366 e 406 combinações) e os indicadores de materiais essenciais da seção 1.4. Nos demais casos, as diferenças ficam em até duas combinações de risco, por desempates no rebalanceamento.

Em seis grupos, a consolidação entre as usinas BRM é de R$ 0,21 mi nos grupos esporádicos (R$ 0,09 mi em rolamentos e R$ 0,12 mi em transmissão e mangueiras) e de R$ 0,66 mi nos grupos contínuos. Aplicando as mesmas regras de aproveitamento dos cenários, a A4 libera R$ 3,72 mi no esperado, e não os R$ 3,80 mi estimados antes por proporção.

**O que não pode ser comparado diretamente.** O risco de falta parte de bases diferentes (569 combinações com risco alto hoje em quatro grupos e 712 em seis). Por isso, o atendimento é comparado pela variação percentual e pelo número de combinações que cada alternativa elimina, e não pelo total.

## A.4. Resultado econômico nos dois recortes

### A.4.1. Saldo por cenário

**Tabela A.3 – Saldo anual frente à situação atual, com investimento, antes de tributos (R$ mi/ano)**

| Alternativa | Favorável: 4 grupos / 6 grupos | Esperado: 4 grupos / 6 grupos | Desfavorável: 4 grupos / 6 grupos | Positivo em quantos cenários: 4 / 6 grupos |
| --- | --- | --- | --- | :---: |
| A0+ Atual otimizada | +0,66 / +0,77 | **+0,41 / +0,49** | **+0,16 / +0,20** | 3 / 3 |
| A1 CD centralizado | **+1,64 / +2,32** | −1,50 / −1,11 | −4,89 / −4,74 | 1 / 1 |
| A2 Modelo híbrido | +1,57 / +2,12 | −0,18 / +0,11 | −2,29 / −2,18 | 1 / 2 |
| A3 Otimizado + híbrido completo | +1,53 / +2,08 | −0,26 / +0,04 | −2,39 / −2,28 | 1 / 2 |
| A4 Otimizado + núcleo no Polo Norte | +0,65 / +0,78 | +0,36 / +0,45 | −0,09 / −0,03 | 2 / 2 |

**Tabela A.4 – Composição do saldo em seis grupos (R$ mi/ano)**

| Cenário | Alternativa | Economia de estoque | Ganho em compras | Alívio no frete de entrada | Equipe, espaço e sistemas | Frete de distribuição e transferências | Custo anual do investimento | **Saldo** | Capital liberado, efeito único (R$ mi) | Investimento (R$ mil) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Favorável | A0+ | +0,84 | 0,00 | 0,00 | 0,00 | −0,06 | −0,01 | **+0,77** | 4,19 | 57,5 |
| | A1 | +1,33 | +1,60 | +0,72 | −0,65 | −0,51 | −0,17 | **+2,32** | 6,65 | 920 |
| | A2 | +1,11 | +1,44 | +0,12 | −0,31 | −0,17 | −0,07 | **+2,12** | 5,56 | 398 |
| | A3 | +1,11 | +1,44 | +0,12 | −0,31 | −0,20 | −0,09 | **+2,08** | 5,56 | 456 |
| | A4 | +0,92 | 0,00 | 0,00 | −0,04 | −0,06 | −0,04 | **+0,78** | 4,61 | 205 |
| Esperado | A0+ | +0,60 | 0,00 | 0,00 | 0,00 | −0,10 | −0,02 | **+0,49** | 3,45 | 57,5 |
| | A1 | +0,95 | +0,78 | +0,36 | −0,94 | −1,93 | −0,33 | **−1,11** | 5,43 | 1.150 |
| | A2 | +0,76 | +0,62 | +0,06 | −0,46 | −0,72 | −0,15 | **+0,11** | 4,32 | 506 |
| | A3 | +0,76 | +0,62 | +0,06 | −0,46 | −0,77 | −0,16 | **+0,04** | 4,32 | 564 |
| | A4 | +0,65 | 0,00 | 0,00 | −0,04 | −0,10 | −0,06 | **+0,45** | 3,72 | 205 |
| Desfavorável | A0+ | +0,37 | 0,00 | 0,00 | 0,00 | −0,15 | −0,02 | **+0,20** | 2,47 | 57,5 |
| | A1 | +0,58 | +0,21 | 0,00 | −1,31 | −3,83 | −0,40 | **−4,74** | 3,88 | 1.380 |
| | A2 | +0,43 | +0,15 | 0,00 | −0,66 | −1,91 | −0,19 | **−2,18** | 2,84 | 651 |
| | A3 | +0,43 | +0,15 | 0,00 | −0,66 | −1,99 | −0,20 | **−2,28** | 2,84 | 709 |
| | A4 | +0,39 | 0,00 | 0,00 | −0,05 | −0,31 | −0,06 | **−0,03** | 2,60 | 205 |

*Mesmas premissas da Tabela 2.2, aplicadas a consumo de R$ 72,35 mi/ano, compras de R$ 20,76 mi/ano nos grupos pulverizados (filtros, rolamentos e transmissão) e R$ 51,59 mi/ano nos concentrados (pneus, lubrificantes e desgaste agrícola), e potencial sem CD de R$ 4,93 mi. No A3, as transferências da otimização que não passam pelo CD correspondem a 50% do estoque transferível (fora rolamentos e transmissão). Diferenças de até R$ 0,01 mi entre a soma das parcelas e o saldo decorrem de arredondamento. A composição em quatro grupos está na Tabela 2.4.*

**Tabela A.5 – Diferença frente à A0+ (R$ mi/ano) e capital liberado no esperado (R$ mi)**

| Alternativa | Favorável: 4 / 6 grupos | Esperado: 4 / 6 grupos | Desfavorável: 4 / 6 grupos | Capital liberado no esperado: 4 / 6 grupos | Parcela do capital que a A0+ já libera: 4 / 6 grupos |
| --- | --- | --- | --- | --- | --- |
| A0+ Atual otimizada | Referência | Referência | Referência | 3,02 / 3,45 | – |
| A1 CD centralizado | +0,98 / +1,55 | −1,92 / −1,60 | −5,05 / −4,94 | 4,64 / 5,43 | 65% / 64% |
| A2 Modelo híbrido | +0,91 / +1,35 | −0,60 / −0,38 | −2,45 / −2,39 | 3,64 / 4,32 | 83% / 80% |
| A3 Otimizado + híbrido completo | +0,87 / +1,31 | −0,67 / −0,44 | −2,55 / −2,48 | 3,64 / 4,32 | 83% / 80% |
| A4 Otimizado + núcleo no Polo Norte | −0,01 / +0,01 | −0,06 / −0,04 | −0,24 / −0,23 | 3,19 / 3,72 | 95% / 93% |

**Leitura dos resultados.** Com seis grupos, todas as alternativas melhoram, e as estruturas novas melhoram mais do que a otimização. O motivo é o que a seção A.1 antecipava: transmissão e mangueiras dá ao CD mais estoque repetido para consolidar e mais gasto pulverizado para negociar, e o porte do CD, dimensionado para seis grupos, passa a ser usado por completo. A maior mudança é a do híbrido, que sai de −R$ 0,18 mi para +R$ 0,11 mi por ano no esperado, e a do otimizado com híbrido completo, que sai de −R$ 0,26 mi para +R$ 0,04 mi.

O que não muda é a posição relativa. Mesmo no recorte mais favorável ao CD, **a otimização continua sendo a melhor alternativa no esperado e no desfavorável** e continua sendo a única positiva nos três cenários. O híbrido fica positivo no esperado, mas R$ 0,38 mi por ano abaixo da otimização, e a otimização sozinha continua liberando 80% do capital que ele liberaria.

### A.4.2. Sensibilidade e pontos de equilíbrio

**Tabela A.6 – Saldo do cenário esperado em seis grupos quando só uma variável muda (R$ mi/ano, valor favorável / valor desfavorável)**

| Variável alterada | A0+ | A1 | A2 | A3 | A4 |
| --- | --- | --- | --- | --- | --- |
| Nenhuma (esperado) | +0,49 | −1,11 | +0,11 | +0,04 | +0,45 |
| Volume atendido (compras e frete de entrada) | +0,49 / +0,49 | +0,07 / −2,04 | **+0,99** / −0,42 | **+0,92** / −0,49 | +0,45 / +0,45 |
| Frete de distribuição | +0,53 / +0,44 | +0,31 / −3,00 | **+0,66** / −1,08 | **+0,61** / −1,17 | +0,49 / +0,24 |
| Instalação (estrutura, equipe e investimento) | +0,49 / +0,49 | −0,66 / −1,55 | +0,33 / −0,13 | +0,27 / −0,20 | +0,47 / +0,45 |
| Redução de estoques | +0,72 / +0,25 | −0,73 / −1,48 | +0,47 / −0,22 | +0,40 / −0,29 | +0,72 / +0,19 |

*Em negrito, os casos em que a alternativa fica acima da A0+ na mesma situação. A sensibilidade em quatro grupos está na Tabela 2.5.*

**Tabela A.7 – Pontos de equilíbrio no cenário esperado**

| Pergunta | Quatro grupos | Seis grupos |
| --- | --- | --- |
| Distância média CD → usinas que zera o saldo do A1 | ≈ 28 km | ≈ 100 km |
| Distância média que faz o A1 empatar com a A0+ | Não empata nem a 0 km | ≈ 10 km |
| Distância média que zera o saldo do A2 | ≈ 210 km | ≈ 357 km |
| Distância média que faz o A2 empatar com a A0+ | ≈ 11 km | ≈ 122 km |
| Saldo no favorável sem o ganho em compras: A1 / A2 / A3 (A0+) | +0,39 / +0,45 / +0,40 (+0,66) | +0,72 / +0,68 / +0,64 (+0,77) |

*Referência de distância: o melhor ponto para um CD de oito usinas fica a 307 km em média; um estoque dentro do Polo Norte fica a 97 a 104 km das usinas BRM.*

**Leitura dos resultados.** A sensibilidade em seis grupos tem o mesmo desenho da de quatro grupos, com uma diferença importante: o híbrido passa a superar a otimização também com frete favorável (+R$ 0,66 mi contra +R$ 0,53 mi), e não só com ganho em compras favorável. Na prática, isso significa que, com seis grupos, um híbrido com distâncias curtas pode valer mais que a otimização. A Tabela A.7 mostra o tamanho dessa distância: cerca de 122 km, compatível com um estoque no Polo Norte atendendo as usinas BRM, que é justamente o desenho da A4. O CD centralizado continua sem saída: só supera a otimização com frete e volume atendido favoráveis juntos. E, como nos quatro grupos, **sem o ganho em compras nenhuma estrutura nova supera a otimização, nem no cenário favorável**.

### A.4.3. Imposto e otimização restrita à BRM

**Tabela A.8 – Saldo com empilhamento de impostos e com transferências restritas às usinas BRM (R$ mi/ano)**

| Alternativa | Consumo entre CNPJs (R$ mi/ano): 4 / 6 grupos | Imposto no empilhamento: 4 / 6 grupos | Favorável: 4 / 6 grupos | Esperado: 4 / 6 grupos | Desfavorável: 4 / 6 grupos |
| --- | --- | --- | --- | --- | --- |
| A0+ Atual otimizada, transferências só entre usinas BRM | 0 / 0 | 0 / 0 | +0,35 / +0,42 | +0,19 / +0,24 | +0,02 / +0,05 |
| A1 CD centralizado | 35,40 / 43,77 | 7,52 / 9,30 | −5,88 / −6,98 | −9,03 / −10,41 | −12,41 / −14,04 |
| A2 Modelo híbrido | 3,94 / 7,18 | 0,84 / 1,53 | +0,73 / +0,59 | −1,02 / −1,42 | −3,13 / −3,71 |
| A3 Otimizado + híbrido completo | 3,94 / 7,18 | 0,84 / 1,53 | +0,69 / +0,55 | −1,09 / −1,49 | −3,23 / −3,81 |
| A4 Otimizado + núcleo no Polo Norte | 0 / 0 | 0 / 0 | ≈ +0,65 / +0,78 | ≈ +0,36 / +0,45 | ≈ −0,09 / −0,03 |

*Consumo entre CNPJs: consumo da safra 25/26 de URC, USL, UEL e UCP no que passa pelo CD, calculado nas bases da Atvos (60,5% do consumo total e 59,5% dos grupos esporádicos em seis grupos). A estimativa de seis grupos da Sprint 2 usava 57%, emprestado da comparação de regiões; com o valor real, a exposição fiscal é um pouco maior. A0+ restrita às usinas BRM: potencial sem CD recalculado combinação a combinação, contando como transferível só o estoque parado em uma usina BRM e consumido em outra usina BRM; o teto cai para R$ 2,50 mi em quatro grupos e R$ 2,90 mi em seis.*

**Leitura dos resultados.** Mais grupos significam mais material cruzando CNPJs, e o imposto pesa ainda mais em seis grupos: no empilhamento, o CD centralizado perderia R$ 10,4 mi por ano no esperado, e o híbrido, que era positivo, passaria a −R$ 1,42 mi. Mesmo no favorável, com empilhamento, o híbrido (+R$ 0,59 mi) fica abaixo da otimização. Com as transferências restritas à BRM, a otimização continua positiva nos três cenários nos dois recortes.

## A.5. Atendimento às unidades e aos materiais essenciais

### A.5.1. Risco de falta no total

**Tabela A.9 – Risco alto de falta no esperado**

| Alternativa | Variação frente à situação atual: 4 / 6 grupos | Combinações eliminadas frente à A0+: 4 / 6 grupos | Paradas evitadas por ano para empatar com a A0+: 4 / 6 grupos (R$) | Custo por combinação eliminada: 4 / 6 grupos (R$ mil/ano) |
| --- | --- | --- | --- | --- |
| A0+ Atual otimizada | −12% / −11% | Referência | Referência | – |
| A1 CD centralizado | −49% / −49% | 209 / 271 | 1,92 mi / 1,60 mi | 9,2 / 5,9 |
| A2 Modelo híbrido | −30% / −32% | 101 / 151 | 0,60 mi / 0,38 mi | 5,9 / 2,5 |
| A3 Otimizado + híbrido completo | −30% / −32% | 101 / 151 | 0,67 mi / 0,44 mi | 6,6 / 2,9 |
| A4 Otimizado + núcleo no Polo Norte | −16% / −15% | 22 / ≈ 33 | 57 mil / 38 mil | 2,6 / 1,2 |

### A.5.2. Risco por unidade e por grupo

**Tabela A.10 – Combinações com risco alto por unidade em seis grupos (esperado)**

| Unidade | CNPJ | A0 | A0+ | A1 | A2 / A3 | A4 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Morro Vermelho (UMV), hub | BRM | 110 | 98 | 43 | 79 | 87 |
| Água Emendada (UAE) | BRM | 57 | 52 | 25 | 43 | 49 |
| Costa Rica (UCR) | BRM | 86 | 73 | 51 | 57 | 63 |
| Alto Taquari (UAT) | BRM | 71 | 63 | 34 | 49 | 54 |
| *Subtotal BRM* | | *324* | *286* | *153* | *228* | *253* |
| Rio Claro (URC) | Próprio | 108 | 96 | 61 | 71 | 96 |
| Santa Luzia (USL) | Próprio | 95 | 87 | 55 | 60 | 87 |
| Eldorado (UEL) | Próprio | 98 | 85 | 48 | 61 | 85 |
| Conquista do Pontal (UCP) | Próprio | 87 | 83 | 49 | 66 | 83 |
| *Subtotal CNPJ próprio* | | *388* | *351* | *213* | *258* | *351* |
| **Total** | | **712** | **637** | **366** | **486** | **≈ 604** |

**Tabela A.11 – Combinações com risco alto por grupo em seis grupos (esperado)**

| Grupo | A0 | A0+ | A1 | A2 / A3 | A4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Pneus | 67 | 62 | 44 | 62 | 62 |
| Filtros | 179 | 157 | 72 | 157 | 157 |
| Lubrificantes | 119 | 106 | 100 | 106 | 106 |
| Rolamentos | 204 | 174 | 73 | 73 | 150 |
| Transmissão e mangueiras | 87 | 84 | 34 | 34 | 75 |
| Desgaste agrícola | 56 | 54 | 43 | 54 | 54 |
| **Total** | **712** | **637** | **366** | **486** | **≈ 604** |

*A0, A0+, A1 e A2: estimativa de benefícios (Tabelas 12 e 13). A4: simulação deste anexo, aplicada sobre a base publicada da A0+. Em quatro grupos, os valores equivalentes estão nas Tabelas 1.16 e 1.18.*

**Leitura dos resultados.** O padrão por unidade é o mesmo dos quatro grupos. O núcleo no Polo Norte só mexe nas usinas BRM (de 286 para 253 combinações), e as quatro usinas de CNPJ próprio ficam como na otimização, com 58% do risco alto que sobra (55% em quatro grupos). O híbrido melhora mais justamente as usinas em que cada envio seria uma venda entre CNPJs: 62% da redução de risco dele frente à otimização acontece em URC, USL, UEL e UCP (59% em quatro grupos). Por grupo, transmissão e mangueiras se comporta como rolamentos: o estoque conjunto das oito usinas resolve quase todo o risco (de 84 para 34), e o núcleo das usinas BRM resolve uma parte menor (de 84 para 75). Desgaste agrícola muda pouco em qualquer alternativa, porque é um grupo de uso contínuo que fica na usina.

### A.5.3. Materiais essenciais

**Tabela A.12 – Como cada alternativa atende os materiais essenciais no esperado (4 grupos / 6 grupos)**

| Materiais essenciais | Tamanho: 4 / 6 grupos | A0 | A0+ | A1 | A2 / A3 | A4 |
| --- | --- | --- | --- | --- | --- | --- |
| **Uso quase todo mês** (10 a 12 meses), combinações com risco alto | 663 / 843 combinações | 262 / 345 | 241 / 323 | 153 / 199 | 206 / 258 | 234 / ≈ 311 |
| **Itens A da curva ABC**, combinações com risco alto | 91 / 119 materiais | 143 / 183 | 134 / 174 | 98 / 121 | 116 / 138 | 132 / 168 |
| **Críticos de baixo giro e alto valor**: das 9 combinações sem peça na unidade, quantas têm peça acessível em cerca de 5 dias | 29 / 31 materiais (R$ 1,15 mi / R$ 1,25 mi) | 0 / 0 | 5 / 5 | 9 / 9 | 2 / 2 | 1 / 1 |
| **Falta estrutural na rede** (estoque das oito usinas abaixo da demanda até a próxima entrega) | 268 / cerca de 350 materiais | Não resolvido | Não resolvido | Não resolvido | Não resolvido | Não resolvido |

*Itens A: curva ABC do diagnóstico (safra 25/26, A até 80% do valor acumulado). Críticos de baixo giro: preço unitário de R$ 5 mil ou mais e consumo em 1 a 5 dos últimos 12 meses na rede; em seis grupos entram 2 itens de transmissão, sem mudar as 9 combinações sem peça local, das quais 7 são pneus. Falta estrutural em seis grupos: 47 lubrificantes, 66 itens de transmissão e mangueiras e 18 de desgaste agrícola, entre outros.*

**Leitura dos resultados.** Os materiais essenciais contam a mesma história nos dois recortes. Só o CD centralizado reduz de forma relevante o risco dos itens de uso frequente e de maior valor, e ele faz isso tirando da usina os itens de uso contínuo. Os críticos de alto valor e baixo giro são praticamente os mesmos: a lacuna dos pneus críticos, que nem o híbrido nem o núcleo cobrem, continua existindo com seis grupos. E a falta estrutural cresce, porque transmissão e mangueiras acrescenta 66 materiais em que o estoque da rede inteira já não cobre o prazo do fornecedor; para esses itens, como para os lubrificantes, a solução é rever estoque mínimo e contrato, e não mudar o estoque de lugar.

## A.6. Payback nos dois recortes

**Tabela A.13 – Payback em seis grupos, pelo método da seção 1.3**

| Alternativa | Operacional, sem capital liberado (meses; descontado entre parênteses): fav. / esp. / desf. | Com capital liberado (mês em que o acumulado fica positivo; acumulado ao fim do horizonte, R$ mi): fav. / esp. / desf. | Incremental frente à A0+ (mês; diferença ao fim do horizonte, R$ mi): fav. / esp. / desf. |
| --- | --- | --- | --- |
| A0+ Atual otimizada | 13 (13) / **39 (48)** / não se paga | Mês 1, +5,53 / **mês 1, +3,52** / mês 1, +2,00 | Referência |
| A1 CD centralizado | 9 (9) / não se paga / não se paga | Mês 2, +20,53 / mês 4, mas negativo a partir do mês 34, −3,38 / não se paga, −21,60 | Mês 3, +15,00 / não se paga, −6,90 / não se paga, −23,60 |
| A2 Modelo híbrido | 5 (5) / não se paga / não se paga | Mês 1, +18,62 / mês 2, +2,10 / não se paga, −9,54 | Mês 2, +13,09 / empata no mês 12 e volta a perder no 14, −1,42 / não se paga, −11,54 |
| A3 Otimizado + híbrido completo | 5 (6) / não se paga / não se paga | Mês 1, +18,26 / mês 2, +1,79 / não se paga, −9,97 | Mês 2, +12,73 / não se paga, −1,73 / não se paga, −11,97 |
| A4 Otimizado + núcleo no Polo Norte | 29 (34) / não se paga / não se paga | Mês 1, +5,59 / mês 1, +3,48 / mês 2, +0,95 | Mês 5, +0,06 / empata no mês 8 e volta a perder no 45, −0,04 / não se paga, −1,05 |

*Horizonte de 10 anos no favorável e 5 anos no esperado e no desfavorável. Sem o ganho em compras, o A1, o A2 e o A3 chegam a empatar com a A0+ no favorável, mas voltam a ficar abaixo dela e terminam o horizonte negativos. Em quatro grupos, os valores equivalentes estão nas Tabelas 1.11 a 1.13.*

**Leitura dos resultados.** Em seis grupos, a otimização se paga até sem contar o capital liberado (39 meses no esperado), porque há mais estoque parado para liberar e mais perdas evitadas por ano; em quatro grupos, essa leitura passa dos 5 anos. Com o capital liberado, o investimento da otimização volta no primeiro mês nos dois recortes. As estruturas novas seguem o mesmo padrão: só se pagam frente à otimização no cenário favorável, e o retorno aparente do híbrido e da combinação completa no esperado vem do capital que a otimização já libera. O núcleo no Polo Norte chega a empatar com a otimização em seis grupos, mas não sustenta a vantagem até o fim do horizonte sem o valor das paradas evitadas.

## A.7. Tratamento dos dois grupos adicionais

Se transmissão e mangueiras e desgaste agrícola voltarem ao escopo, a recomendação por grupo da seção 2.3 (Tabela 2.14) precisa de duas linhas a mais. Elas seguem a mesma lógica: o que é esporádico e está no lugar errado vai para o ponto central; o que é de uso contínuo fica na usina, com parâmetros e contratos melhores.

**Tabela A.14 – Modelo recomendado para os dois grupos adicionais**

| Grupo | Modelo recomendado | Por quê | Usinas BRM | Usinas de CNPJ próprio |
| --- | --- | --- | --- | --- |
| **Transmissão e mangueiras** | Cauda longa no núcleo da UMV, se as paradas evitadas forem comprovadas; itens contínuos de alto valor na usina | Uso esporádico, 20% do estoque em depósitos de obsoletos e baixo giro e estoque no lugar errado: o estoque conjunto das usinas BRM tira 9 combinações do risco alto. Correntes de colhedora, como a que responde sozinha por R$ 3,7 mi de consumo em 34 meses, são de uso contínuo e precisam ficar à mão. | Mangueiras e correias de baixo giro no núcleo; correntes e itens de troca frequente na usina | Estoque do fornecedor para mangueiras, aproveitando os fornecedores regionais (Uberlândia e Dourados); transferência só com parecer fiscal |
| **Desgaste agrícola** | Na usina, com mínimos e máximos diferentes para safra e entressafra e contrato de reposição | Grupo mais sazonal do estudo (2,8 vezes mais consumo na safra, pico em julho), concentrado em 7 itens e com estoque que gira (3,9% em obsoletos e baixo giro). O ganho de centralizar é pequeno, e o risco está no fornecedor: a Bússola responde por 78% do valor. | Estoque reforçado antes de maio e reduzido a partir de novembro | Igual às usinas BRM |

Dois cuidados acompanham essa extensão. O primeiro é o **porte do ponto central**: com seis grupos, ele passaria a ter dois picos de trabalho no ano, o dos itens agrícolas em julho e agosto e o dos rolamentos em janeiro e fevereiro, nas reformas da entressafra. Equipe e espaço precisam ser dimensionados pelo mês mais cheio, não pela média. O segundo é a **dependência de fornecedor**: com desgaste agrícola, a Atvos passa a ter dois grupos com um fornecedor dominante (Petronas em lubrificantes e Bússola em desgaste agrícola), e os dois pedem contrato com prazo garantido e busca de um segundo fornecedor, em qualquer alternativa.

A **região** não muda. Com seis grupos, as usinas BRM respondem por 41% do consumo, contra 43% em quatro grupos, e a escolha de Mineiros para o núcleo depende sobretudo de o piloto já operar ali e das distâncias entre as usinas BRM, que são as mesmas nos dois recortes.

## A.8. O que muda e o que não muda

**O que muda com seis grupos:**

- **O híbrido e o otimizado com híbrido completo ficam positivos no esperado** (+R$ 0,11 mi e +R$ 0,04 mi por ano), o que não acontece nos quatro grupos.
- **Distâncias curtas passam a favorecer o híbrido.** Com frete favorável, ele supera a otimização, e o empate acontece a cerca de 122 km, distância compatível com um estoque no Polo Norte. Nos quatro grupos, isso exigiria cerca de 11 km.
- **O valor de paradas que justificaria as estruturas novas cai.** De R$ 0,60 mi para R$ 0,38 mi por ano no híbrido, e de R$ 57 mil para R$ 38 mil no núcleo do Polo Norte.
- **A otimização se paga sem contar o capital liberado** (39 meses), porque há mais estoque parado para liberar.
- **A exposição fiscal cresce.** Com a participação real das usinas de CNPJ próprio (60,5%), o empilhamento custaria R$ 9,3 mi por ano no CD centralizado e R$ 1,5 mi no híbrido.
- **Aparecem dois novos pontos de atenção:** a falta estrutural em 66 itens de transmissão e mangueiras e a dependência da Bússola em desgaste agrícola.

**O que não muda:**

- **A otimização sem CD é a melhor alternativa no esperado e no desfavorável**, e a única positiva nos três cenários, nos dois recortes, inclusive com as transferências restritas à BRM.
- **Nenhuma estrutura nova supera a otimização sem o ganho em compras**, em nenhum cenário e em nenhum recorte, e esse ganho pode ser buscado com contratos corporativos.
- **O CD centralizado não se sustenta**: negativo no esperado e no desfavorável, sem distância realista de equilíbrio e com exposição fiscal ainda maior em seis grupos.
- **O núcleo no Polo Norte fica praticamente empatado com a otimização** nos dois recortes, sem exposição fiscal, e depende das paradas evitadas para se justificar.
- **As usinas de CNPJ próprio continuam precisando de soluções que não troquem a propriedade do material**, e concentram mais da metade do risco que sobra.
- **Os pneus críticos de alto valor continuam fora do híbrido e do núcleo** e precisam ser incluídos explicitamente.

## A.9. Veredito nos dois recortes

**Tabela A.15 – Veredito por alternativa**

| Alternativa | Quatro grupos (escopo oficial) | Seis grupos (escopo original) | A recomendação muda? |
| --- | --- | --- | --- |
| A0+ Atual otimizada | **Vale a pena** | **Vale a pena** | Não |
| A4 Otimizado + núcleo no Polo Norte | Faltam dados: vale se as paradas evitadas passarem de cerca de R$ 57 mil por ano | Faltam dados: vale se as paradas evitadas passarem de cerca de R$ 38 mil por ano | Não; o limiar fica mais baixo, e o núcleo passa a incluir a cauda de transmissão e mangueiras |
| A2 Modelo híbrido | Não vale com os dados atuais | Não vale com os dados atuais: positivo, mas R$ 0,38 mi por ano abaixo da otimização | Não; fica mais perto da otimização |
| A3 Otimizado + híbrido completo | Não vale com os dados atuais | Não vale com os dados atuais | Não |
| A1 CD centralizado | Não vale | Não vale | Não |

**A recomendação da seção 2.3 se mantém nos dois recortes:** otimizar a rede agora, formalizar o piloto do Polo Norte como núcleo se as paradas evitadas forem comprovadas e só reavaliar o CD de oito usinas com solução fiscal. O recorte de seis grupos não muda a ordem das alternativas nem o veredito de nenhuma delas. O que ele mostra é que, se transmissão e mangueiras voltar ao escopo, o núcleo do Polo Norte e o híbrido ficam mais perto de se justificar, e o registro de paradas por falta de material, primeiro passo do caminho proposto, passa a ser ainda mais importante para a decisão.

**Limites desta comparação.** Os valores de seis grupos seguem as mesmas regras e premissas dos de quatro grupos, e a simulação usada neste anexo foi validada contra os números já publicados. O risco da A4 em seis grupos é uma aproximação, aplicada sobre a base publicada da A0+, e a contagem de falta estrutural em seis grupos é aproximada. Porte, investimento e frete dos CDs são os mesmos nos dois recortes. Todas as limitações das seções 1 e 2 continuam valendo: custos sem cotação, frete pelo piso da ANTT, impostos ilustrativos, risco simulado com o estoque de um único momento e sem criticidade operacional.

---

## A.10. Fontes

**Documentos do projeto:** AGROTECH INTELI. Análise final de viabilidade (comparação final, economia, payback e atendimento às unidades); Análise de cenários e recomendação final; Necessidades de materiais MRO; Mapeamento dos fornecedores prioritários; Organização dos dados e alternativas do estudo; Comparação dos modelos de abastecimento; Comparação de regiões para o CD; Estimativa do investimento e dos custos de funcionamento; Estimativa de benefícios e impactos. São Paulo, nov.–dez. 2026.

ATVOS. **Base de planejamento de materiais**: abas Base_Consumo e Base_Estoque_Atual. [*S. l.*]: Atvos, 2026. Documento interno, recebido em 9 nov. 2026.

ATVOS. **Planejamento de materiais**: aba Consolidado. [*S. l.*]: Atvos, 2026. Documento interno, recebido em 11 nov. 2026.

ATVOS. **Estoque compartilhado**: projeto Polo Norte. [*S. l.*]: Atvos, 2026. Apresentação interna (8 slides), recebida em 9 nov. 2026.

BRASIL. Agência Nacional de Transportes Terrestres (ANTT). **Pisos mínimos de frete rodoviário de cargas** (carga geral). Brasília, 2026.

SIMCHI-LEVI, D.; KAMINSKY, P.; SIMCHI-LEVI, E. **Cadeia de suprimentos**: projeto e gestão. 3. ed. Porto Alegre: Bookman, 2010.
