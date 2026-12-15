---
sidebar_position: 3
sidebar_label: 2. Análise de cenários e recomendação final
slug: /sprint-3/cenarios-recomendacao-final
description: "Cenários favorável, esperado e desfavorável para a situação atual otimizada, o CD centralizado, o modelo híbrido e as combinações da otimização com o híbrido, no recorte de quatro grupos; conclusão sobre a viabilidade do CD; recomendação do modelo e da região, com riscos e ações para reduzi-los."
---

# 2. Análise de cenários e recomendação final

<div className="doc-meta">
  <span><strong>Referência:</strong> dezembro de 2026</span>
  <span><strong>Moeda:</strong> reais correntes de 2026, sem correção monetária</span>
  <span><strong>Recorte:</strong> quatro grupos (pneus, filtros, lubrificantes e rolamentos), 2.475 materiais e oito unidades</span>
</div>

Esta seção fecha o estudo. Ela parte da [análise final de viabilidade](./Analise_Final_Viabilidade.md) (seção 1), que fixou o recorte de quatro grupos e calculou, para o cenário esperado, o investimento, os custos, os benefícios, o payback e o risco de falta de cada alternativa. A partir dessa base, testamos o que acontece quando as premissas melhoram ou pioram, e usamos o resultado para responder se o CD vale a pena e o que recomendar à Atvos.

| Seção | Conteúdo |
| --- | --- |
| **2.1. Comparação de cenários** | Como a situação atual otimizada, o CD centralizado, o modelo híbrido e as combinações da otimização com o híbrido se comportam nos cenários favorável, esperado e desfavorável, variando volume atendido, frete, instalação e redução de estoques. |
| **2.2. Conclusão sobre o CD** | Se o CD vale a pena, em quais condições ou se ainda faltam dados para decidir. |
| **2.3. Recomendação do modelo e da região** | Qual modelo e qual região recomendar, quando os resultados permitirem, com os riscos e as ações para reduzi-los. |
| **2.4. Dados, confirmações e estudos necessários** | O que ainda precisa ser obtido ou confirmado antes de uma possível implantação. |
| **2.5. Próximos passos e indicadores** | Como seguir e como acompanhar o resultado: custo total, disponibilidade de materiais essenciais, prazo de atendimento e giro de estoque. |

---

## 2.1. Comparação de cenários favorável, esperado e desfavorável

### 2.1.1. Alternativas avaliadas e critério de comparação

As alternativas são as cinco da comparação final. As três primeiras vêm da definição do estudo; as duas últimas surgiram na revisão da Sprint 2, quando a pergunta passou a ser se valeria juntar a otimização com o híbrido em vez de escolher entre eles.

**Tabela 2.1 – Alternativas avaliadas**

| Código | Alternativa | Na prática | O que muda para a usina | Estrutura nova |
| --- | --- | --- | --- | --- |
| A0 | **Situação atual** | Oito almoxarifados, cada um com o seu estoque. No Polo Norte, a UMV já abastece UAE, UCR e UAT pelo piloto de estoque compartilhado. | Nada. É a linha de base. | Nenhuma |
| A0+ | **Atual otimizada (sem CD)** | Mesma rede, com uma "arrumação da casa": o estoque parado em uma usina e consumido em outra é transferido, os máximos de reposição exagerados são revistos e os itens sem uso vão para venda, troca ou baixa. | Continua com o material na prateleira e recebe transferências pontuais de outras usinas. | Nenhuma (R$ 57,5 mil de revisão de parâmetros e transferências) |
| A1 | **CD centralizado** | Um CD de cerca de 1.500 m² e 10 pessoas guarda o estoque dos quatro grupos para as oito usinas, que ficam só com uma reserva mínima. | Passa a depender da entrega semanal do CD para quase tudo, inclusive para itens de uso diário. | CD novo, cerca de R$ 1,15 mi |
| A2 | **Modelo híbrido** | Um CD menor, de cerca de 700 m² e 5 pessoas, guarda os rolamentos das oito usinas e parte dos itens de baixo giro de pneus, filtros e lubrificantes. O que é de uso frequente continua em cada usina. | Itens de uso frequente ficam na prateleira; rolamentos e itens raros vêm do CD. | CD menor, cerca de R$ 506 mil |
| A3 | **Otimizado + híbrido completo** | A otimização é feita em toda a rede e, em cima dela, entra o CD do modelo híbrido para as oito usinas. | Como no híbrido, com a rede já otimizada. | CD menor e otimização, cerca de R$ 564 mil |
| A4 | **Otimizado + núcleo híbrido no Polo Norte** | A otimização é feita em toda a rede e, nas quatro usinas BRM (UMV, UAE, UCR e UAT), os rolamentos e parte dos itens de baixo giro passam a ficar só no almoxarifado da UMV, abastecendo as outras três pela rota semanal do piloto. Na prática, é formalizar e concentrar o piloto que já existe. | Nas usinas BRM, rolamentos e itens raros vêm da UMV; nas demais, nada muda além da otimização. | Sem galpão novo: uma pessoa a mais na UMV, estantes, endereçamento e sistema, cerca de R$ 205 mil com a otimização |

O critério de comparação é o mesmo de toda a Sprint 3: **o que decide não é se uma alternativa é melhor que a situação atual, e sim se ela é melhor que a situação atual otimizada.** Os ganhos que a Atvos consegue sem CD não são atribuídos a nenhuma estrutura nova. Cada alternativa vale só o que acrescenta além da otimização.

### 2.1.2. Premissas e construção dos cenários

O cenário esperado é o da comparação final (Tabela 1.3). Para montar os outros dois, variamos as quatro variáveis pedidas no entregável: o favorável junta os valores mais otimistas de todas elas ao mesmo tempo, e o desfavorável, os mais pessimistas. As faixas vêm dos dados levantados ao longo do estudo e de referências de mercado.

**Tabela 2.2 – Premissas por cenário**

| Variável | Premissa | Favorável | Esperado | Desfavorável |
| --- | --- | ---: | ---: | ---: |
| **Volume atendido** | Ganho em compras no A1: filtros e rolamentos (R$ 15,02 mi/ano) / pneus e lubrificantes (R$ 43,35 mi/ano) | 4,0% / 1,5% | 2,5% / 0,5% | 1,0% / 0,0% |
| | Parcela desse ganho capturada pelo A2 e pelo A3 | 90% | 80% | 70% |
| | Alívio no frete de entrada, sobre o consumo que passa pelo CD | 1,0% | 0,5% | 0,0% |
| | Consumo que passa pelo CD: A1 / A2 e A3 (R$ mi/ano) | 58,37 / 6,32 | 58,37 / 6,32 | 58,37 / 6,32 |
| **Frete** | Distância média CD → usinas (km, ida) | 150 | 300 | 450 |
| | Tarifa (R$/km) e carga e descarga (R$/viagem), piso ANTT | 4,00 e 436 | 6,625 e 654 | 9,25 e 872 |
| | Viagens por semana: A1 / A2 e A3 | 6 / 2 | 8 / 3 | 8 / 4 |
| | Frete adicional da A4 | Rota do piloto | Rota do piloto | Uma viagem extra por semana (cerca de 122 km) |
| **Instalação** | Investimento: A1 / A2 (R$ mil), proporcional à área do CD | 920 / 398 | 1.150 / 506 | 1.380 / 651 |
| | Investimento: A3 / A4 (R$ mil) | 456 / 205 | 564 / 205 | 709 / 205 |
| | Equipe do CD: A1 / A2 / A4 (pessoas) e encargos | 8 / 4 / 1 e 60% | 10 / 5 / 1 e 70% | 12 / 6 / 1 e 80% |
| | Ocupação, utilidades e sistemas (R$/m²/mês) | 22 | ≈ 28 | 35 |
| | Horizonte para anualizar o investimento (13,5% a.a.) | 10 anos | 5 anos | 5 anos |
| **Redução de estoques** | Aproveitamento do potencial sem CD (teto de R$ 4,32 mi) | 85% | 70% | 50% |
| | Aproveitamento da consolidação no CD | 95% | 80% | 60% |
| | Reserva local dos itens contínuos no A1 | 15% | 20% | 25% |
| | Itens de baixo giro de pneus, filtros e lubrificantes levados ao ponto central (A2, A3 e A4) | 35% | 20% | 0% |
| | Economia recorrente sobre o capital liberado | 20,0% a.a. | 17,5% a.a. | 15,0% a.a. |

*Porte, investimento e frete do A1 e do A2 mantêm as hipóteses dimensionadas para seis grupos, o que é conservador para os quatro grupos (seção 1.1.5). Na A4, a consolidação é calculada só entre as quatro usinas BRM: R$ 0,09 mi em rolamentos e R$ 0,60 mi nos grupos contínuos. O teto do potencial sem CD supõe que o estoque parado pode ser transferido entre quaisquer usinas; o efeito de limitar as transferências às usinas BRM é tratado na seção 2.1.5, junto com os impostos e o atendimento.*

Duas observações ajudam a ler os números. A primeira é que o capital liberado é um dinheiro que volta uma única vez, durante a transição. Ele aparece separado do saldo anual, que só carrega a economia recorrente sobre esse capital, para não contarmos o mesmo dinheiro duas vezes. A segunda é que o capital liberado é um teto: parte do estoque parado precisa ser vendida, e a venda de peças paradas costuma recuperar menos que o valor contábil.

### 2.1.3. Resultado econômico por cenário

**Tabela 2.3 – Saldo anual frente à situação atual, com investimento, antes de tributos (R$ mi/ano)**

| Alternativa | Favorável | Esperado | Desfavorável | Diferença frente à A0+ (fav. / esp. / desf.) | Positivo em quantos cenários |
| --- | ---: | ---: | ---: | --- | :---: |
| A0+ Atual otimizada | +0,66 | **+0,41** | **+0,16** | Referência | 3 de 3 |
| A1 CD centralizado | **+1,64** | −1,50 | −4,89 | +0,98 / −1,92 / −5,05 | 1 de 3 |
| A2 Modelo híbrido | +1,57 | −0,18 | −2,29 | +0,91 / −0,60 / −2,45 | 1 de 3 |
| A3 Otimizado + híbrido completo | +1,53 | −0,26 | −2,39 | +0,87 / −0,67 / −2,55 | 1 de 3 |
| A4 Otimizado + núcleo no Polo Norte | +0,65 | +0,36 | −0,09 | −0,01 / −0,06 / −0,24 | 2 de 3 |

**Tabela 2.4 – Composição do saldo por alternativa e cenário (R$ mi/ano)**

| Cenário | Alternativa | Economia de estoque | Ganho em compras | Alívio no frete de entrada | Equipe, espaço e sistemas | Frete de distribuição e transferências | Custo anual do investimento | **Saldo** | Capital liberado, efeito único (R$ mi) | Investimento (R$ mil) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Favorável | A0+ | +0,73 | 0,00 | 0,00 | 0,00 | −0,06 | −0,01 | **+0,66** | 3,67 | 57,5 |
| | A1 | +1,14 | +1,25 | +0,58 | −0,65 | −0,51 | −0,17 | **+1,64** | 5,69 | 920 |
| | A2 | +0,94 | +1,13 | +0,06 | −0,31 | −0,17 | −0,07 | **+1,57** | 4,70 | 398 |
| | A3 | +0,94 | +1,13 | +0,06 | −0,31 | −0,20 | −0,09 | **+1,53** | 4,70 | 456 |
| | A4 | +0,79 | 0,00 | 0,00 | −0,04 | −0,06 | −0,04 | **+0,65** | 3,96 | 205 |
| Esperado | A0+ | +0,53 | 0,00 | 0,00 | 0,00 | −0,10 | −0,02 | **+0,41** | 3,02 | 57,5 |
| | A1 | +0,81 | +0,59 | +0,29 | −0,94 | −1,93 | −0,33 | **−1,50** | 4,64 | 1.150 |
| | A2 | +0,64 | +0,47 | +0,03 | −0,46 | −0,72 | −0,15 | **−0,18** | 3,64 | 506 |
| | A3 | +0,64 | +0,47 | +0,03 | −0,46 | −0,78 | −0,16 | **−0,26** | 3,64 | 564 |
| | A4 | +0,56 | 0,00 | 0,00 | −0,04 | −0,10 | −0,06 | **+0,36** | 3,19 | 205 |
| Desfavorável | A0+ | +0,32 | 0,00 | 0,00 | 0,00 | −0,15 | −0,02 | **+0,16** | 2,16 | 57,5 |
| | A1 | +0,50 | +0,15 | 0,00 | −1,31 | −3,83 | −0,40 | **−4,89** | 3,31 | 1.380 |
| | A2 | +0,36 | +0,11 | 0,00 | −0,66 | −1,91 | −0,19 | **−2,29** | 2,37 | 651 |
| | A3 | +0,36 | +0,11 | 0,00 | −0,66 | −1,99 | −0,20 | **−2,39** | 2,37 | 709 |
| | A4 | +0,33 | 0,00 | 0,00 | −0,05 | −0,31 | −0,06 | **−0,09** | 2,21 | 205 |

*O cenário esperado reproduz a Tabela 1.3, e os saldos favorável e desfavorável reproduzem a faixa publicada nela. Diferenças de até R$ 0,01 mi entre a soma das parcelas e o saldo decorrem de arredondamento.*

**Leitura dos resultados.** O primeiro ponto que chama atenção é que **só a otimização fica positiva nos três cenários**. Mesmo no desfavorável, aproveitando só metade do estoque parado e pagando frete de transferência mais caro, ela ainda deixa +R$ 0,16 mi por ano. E é a melhor alternativa tanto no esperado quanto no desfavorável.

O segundo é que **o híbrido, que na avaliação inicial parecia se pagar, deixou de se pagar no recorte de quatro grupos**. Sem transmissão e mangueiras, o CD do híbrido passa a cuidar basicamente de rolamentos, mas continua com a mesma equipe, a mesma área e a mesma frota. No esperado, ele perde R$ 0,18 mi por ano e fica R$ 0,60 mi atrás da otimização.

O terceiro é a oscilação. Entre o melhor e o pior cenário, a otimização varia R$ 0,51 mi por ano e o núcleo no Polo Norte, R$ 0,74 mi. O híbrido varia R$ 3,86 mi, o otimizado com híbrido completo R$ 3,92 mi e o CD centralizado R$ 6,53 mi. Quanto mais estrutura nova uma alternativa exige, mais o resultado dela depende de premissas que ainda não foram confirmadas. No desfavorável, o frete do CD centralizado (R$ 3,83 mi) chega a quase oito vezes a economia de estoque que ele gera.

Por fim, **a otimização já entrega quase todo o capital que um CD liberaria**: 65% do capital do CD centralizado, de 78% a 91% do capital do híbrido e de 93% a 98% do capital do núcleo no Polo Norte, conforme o cenário. Os CDs só passam à frente no cenário favorável, e a próxima seção mostra de onde vem essa vantagem.

### 2.1.4. Sensibilidade e pontos de equilíbrio

Para entender o que move o resultado, levamos cada variável sozinha ao valor favorável e ao desfavorável, mantendo as demais no esperado.

**Tabela 2.5 – Saldo do cenário esperado quando só uma variável muda (R$ mi/ano, valor favorável / valor desfavorável)**

| Variável alterada | A0+ | A1 | A2 | A3 | A4 |
| --- | --- | --- | --- | --- | --- |
| Nenhuma (esperado) | +0,41 | −1,50 | −0,18 | −0,26 | +0,36 |
| Volume atendido (compras e frete de entrada) | +0,41 / +0,41 | −0,55 / −2,24 | **+0,50** / −0,58 | **+0,43** / −0,66 | +0,36 / +0,36 |
| Frete de distribuição | +0,45 / +0,36 | −0,08 / −3,40 | **+0,37** / −1,37 | **+0,32** / −1,47 | +0,40 / +0,14 |
| Instalação (estrutura, equipe e investimento) | +0,42 / +0,41 | −1,06 / −1,94 | **+0,04** / −0,43 | −0,03 / −0,50 | +0,38 / +0,35 |
| Redução de estoques | +0,62 / +0,21 | −1,18 / −1,82 | **+0,12** / −0,46 | **+0,05** / −0,54 | +0,59 / +0,13 |

*Em negrito, os casos em que a variável sozinha torna o saldo positivo ou o leva acima da A0+ (+R$ 0,41 mi).*

**Tabela 2.6 – Pontos de equilíbrio no cenário esperado**

| Pergunta | A1 CD centralizado | A2 Modelo híbrido | A3 Otimizado + híbrido completo | Comparação com a rede real |
| --- | ---: | ---: | ---: | --- |
| Distância média CD → usinas que zera o saldo | ≈ 28 km | ≈ 210 km | ≈ 176 km | O melhor ponto para um CD de oito usinas (Chapadão do Sul) fica a 307 km em média e a 574 km da UCP. |
| Distância média que empata com a A0+ | Não empata nem a 0 km | ≈ 11 km | Não empata nem a 0 km | Mesmo um CD dentro do Polo Norte fica a 97 a 104 km das usinas BRM. |
| Saldo no favorável sem o ganho em compras (A0+: +0,66) | +0,39 | +0,45 | +0,40 | O ganho em compras não depende de CD e pode ser obtido com contratos corporativos. |

**Leitura dos resultados.** No CD centralizado, quem manda é o frete. A diferença entre o frete favorável e o desfavorável é de R$ 3,32 mi por ano, mais do que todas as outras variáveis juntas. Ainda assim, nem com o frete mais barato ele fica positivo (−R$ 0,08 mi), e não existe distância que o faça empatar com a otimização: mesmo com o CD na porta das usinas, o custo de carga e descarga e da estrutura não fecha a conta. Ele só supera a otimização quando frete e volume atendido são favoráveis ao mesmo tempo (+R$ 0,87 mi).

No híbrido, a variável que decide é outra: o ganho em compras. É a única que, sozinha, o leva acima da otimização (+R$ 0,50 mi). Com o frete mais barato, ele fica positivo, mas ainda abaixo da otimização; para empatar só pela distância, o CD precisaria estar a cerca de 11 km das usinas.

Isso leva a uma conclusão importante: **sem o ganho em compras, nenhuma estrutura nova supera a otimização, em nenhum cenário.** No favorável, o CD centralizado, o híbrido e o otimizado com híbrido completo caem para +R$ 0,39 mi, +R$ 0,45 mi e +R$ 0,40 mi, todos abaixo dos +R$ 0,66 mi da otimização. E esse ganho vem de padronizar e juntar pedidos de filtros e rolamentos, algo que a Atvos pode buscar com contratos corporativos, com ou sem CD.

O núcleo no Polo Norte tem o comportamento oposto ao dos CDs. Como não exige galpão nem frota, nenhuma variável o tira do positivo; o pior caso é a redução de estoques desfavorável (+R$ 0,13 mi). Mas ele fica sempre um pouco abaixo da otimização, de R$ 0,03 mi a R$ 0,22 mi conforme a variável, porque a pessoa a mais na UMV custa mais do que o capital adicional rende. A maior diferença aparece com frete desfavorável, quando o núcleo passa a exigir uma viagem extra por semana.

Instalação e redução de estoques pesam pouco em todas as alternativas: errar o investimento em 20% a 30% muda o saldo em menos de R$ 0,45 mi por ano.

### 2.1.5. Efeitos fora do saldo: exposição tributária e nível de atendimento

Três efeitos ficaram fora do saldo porque ainda não podem ser somados a ele com segurança: o imposto nas movimentações entre CNPJs, o limite que esse imposto impõe às transferências da própria otimização e o efeito de cada alternativa na falta de material.

**Exposição tributária.** Entre CNPJs diferentes, mover estoque é vender. A partir do que a Atvos relatou, estimamos dois extremos: a estrutura neutra, em que o CD compra para revenda, usa os créditos e vende ao custo, com custo próximo de zero; e o empilhamento, em que a revenda não gera crédito e soma cerca de 12% de ICMS e 9,25% de PIS/Cofins. Os valores são ilustrativos e não constituem parecer tributário.

**Tabela 2.7 – Saldo com empilhamento de impostos e com transferências restritas às usinas BRM (R$ mi/ano)**

| Alternativa | Consumo entre CNPJs (R$ mi/ano) | Imposto no empilhamento | Favorável | Esperado | Desfavorável |
| --- | ---: | ---: | ---: | ---: | ---: |
| A0+ Atual otimizada, transferências entre quaisquer usinas | Transferências pontuais | Não estimado | ≈ +0,66 | ≈ +0,41 | ≈ +0,16 |
| **A0+ Atual otimizada, transferências só entre usinas BRM** | 0 | 0 | **+0,35** | **+0,19** | **+0,02** |
| A1 CD centralizado | 35,40 | 7,52 | −5,88 | −9,03 | −12,41 |
| A2 Modelo híbrido | 3,94 | 0,84 | +0,73 | −1,02 | −3,13 |
| A3 Otimizado + híbrido completo | 3,94 | 0,84 | +0,69 | −1,09 | −3,23 |
| A4 Otimizado + núcleo no Polo Norte | 0 | 0 | ≈ +0,65 | ≈ +0,36 | ≈ −0,09 |

*Consumo entre CNPJs: consumo da safra 25/26 de URC, USL, UEL e UCP no que passa pelo CD (61% no A1 e 62% dos rolamentos no A2 e no A3). A0+ restrita às usinas BRM: potencial sem CD recalculado combinação a combinação, contando como transferível só o estoque parado em uma usina BRM e consumido em outra usina BRM, e mantendo integralmente a revisão dos máximos. O teto cai de R$ 4,32 mi para R$ 2,50 mi.*

Com empilhamento, o CD centralizado fica negativo até no cenário favorável; para continuar positivo nesse cenário, o custo tributário teria de ficar abaixo de 4,6% do consumo entre CNPJs. O híbrido e o otimizado com híbrido completo resistem no favorável, mas praticamente empatados com a otimização (+R$ 0,73 mi e +R$ 0,69 mi, contra +R$ 0,66 mi).

O imposto também limita a própria otimização, e esse é um ponto que a análise precisa deixar explícito. A Tabela 2.3 supõe que o estoque parado pode ser transferido entre quaisquer usinas, mas, se as transferências ficarem só entre as usinas BRM, o capital que a otimização libera cai para 58% do estimado (R$ 1,75 mi no esperado) e o saldo esperado, para cerca de +R$ 0,19 mi por ano. A otimização continua positiva nos três cenários, ainda que por pouco no desfavorável (+R$ 0,02 mi), e a ordem das alternativas não muda, porque o CD centralizado, o híbrido e as combinações dependem da mesma base de otimização e perderiam o mesmo valor.

Há, porém, uma diferença entre fluxo recorrente e redistribuição pontual. Vender uma única vez uma peça parada a outra usina custa em torno de 21% do valor em imposto, enquanto a usina compradora deixaria de comprar a peça nova pelo valor cheio. No cenário esperado, redistribuir o estoque transferível que está fora da BRM custaria cerca de R$ 0,27 mi de imposto, uma única vez, para colocar em uso cerca de R$ 1,3 mi que hoje está parado. Tende a compensar, mas depende do parecer fiscal.

**Nível de atendimento.** É aqui que as estruturas novas mostram vantagem real.

**Tabela 2.8 – Combinações com risco alto de falta e tempo de espera por cenário**

| Alternativa | Risco alto: fav. / esp. / desf. | Variação no esperado | Espera quando falta o item (dias): fav. / esp. / desf. | Itens de uso quase todo mês com risco alto (esp.) |
| --- | --- | ---: | --- | ---: |
| A0 Situação atual | 569 / 569 / 569 | – | 25 / 25 / 50 | 262 |
| A0+ Atual otimizada | 499 / 499 / 499 | −12% | 2 / 3 / 5, só onde há estoque parado em outra usina | 241 |
| A1 CD centralizado | 225 / 290 / 325 | −49% | 2 / 5 / 8 | 153 |
| A2 Modelo híbrido | 380 / 398 / 412 | −30% | 2 / 5 / 8, nos itens do CD | 206 |
| A3 Otimizado + híbrido completo | 380 / 398 / 412 | −30% | 2 / 5 / 8, nos itens do CD | 206 |
| A4 Otimizado + núcleo no Polo Norte | 469 / 477 / 479 | −16% | 2 / 5 / 8, nos itens do núcleo, nas usinas BRM | 234 |

*Resultados da simulação da seção 1.4, com as 4.262 combinações de unidade e material que tiveram consumo entre nov/2025 e out/2026. A simulação do A2, do A3 e da A4 considera só os rolamentos no ponto central; levar também parte dos itens de baixo giro dos outros grupos tende a reduzir um pouco mais o risco. O risco da otimização supõe transferências entre quaisquer usinas; limitadas às usinas BRM, a redução de risco, que já é pequena, cai para cerca de um terço.*

O CD centralizado reduz o risco alto em quase metade, e o híbrido resolve a maior parte do risco em rolamentos, onde o problema não é falta de estoque, mas estoque no lugar errado. A otimização ajuda pouco no atendimento, porque só uma pequena parte do estoque parado é de material que falta em outra usina. O núcleo no Polo Norte tira 22 combinações do risco alto, todas nas usinas BRM; as quatro usinas de CNPJ próprio continuam como na otimização e ficam com 55% do risco alto que sobra.

Há dois limites que nenhuma alternativa supera. O CD centralizado reduz a falta à custa de tirar da prateleira da usina itens de uso recorrente que respondem por 87% do consumo. E nenhuma alternativa resolve os 268 materiais em que o estoque da rede inteira já não cobre o prazo do fornecedor, 47 deles lubrificantes: não dá para redistribuir o que a rede não tem.

O problema é que essa vantagem ainda não tem preço. Para empatar com a otimização no cenário esperado, cada estrutura nova precisaria evitar, por ano, em paradas e compras emergenciais: R$ 1,92 mi no CD centralizado (cerca de R$ 9,2 mil por combinação de risco alto eliminada frente à otimização), R$ 0,60 mi no híbrido (R$ 5,9 mil por combinação), R$ 0,67 mi no otimizado com híbrido completo (R$ 6,6 mil) e cerca de R$ 57 mil no núcleo no Polo Norte (R$ 2,6 mil). A Atvos ainda não tem esse histórico registrado de forma que permita a conta.

### 2.1.6. Síntese: alternativa mais favorável

O cenário em que o CD parece melhor é o favorável, com o CD centralizado em +R$ 1,64 mi por ano. Quando olhamos o que esse cenário pede, porém, vemos que ele depende de cinco condições acontecendo juntas, e nenhuma delas está comprovada.

**Tabela 2.9 – O que o cenário favorável exige**

| Condição | O que os dados mostram |
| --- | --- |
| Distância média de 150 km entre o CD e as oito usinas | Não existe esse ponto na rede: o melhor lugar para um CD único fica a 307 km em média. Com 307 km, o CD centralizado cai para +R$ 1,25 mi, ainda dependente das demais condições. |
| Frete pago no piso mínimo da ANTT | O piso é o mínimo legal, e o frete contratado tende a ser maior. A Atvos já desistiu de um armazém em Mineiros justamente pelo custo do transporte dedicado. |
| Ganho de 4% nas compras de filtros e rolamentos | Falta confirmar se os contratos já são corporativos; se forem, esse ganho fica perto de zero. Sem ele, nenhum CD supera a otimização, e ele também não exige CD. |
| Aproveitamento de 95% da consolidação de estoques | Quando o prazo entre o CD e a usina entra no estoque de segurança, a consolidação tende a ser menor do que a estimada. |
| Imposto neutro nas vendas entre CNPJs | O padrão relatado pela Atvos é o empilhamento, que deixa o CD centralizado negativo e o híbrido empatado com a otimização mesmo no favorável. |

**Por isso, a alternativa mais favorável em resultado econômico é a situação atual otimizada.** Ela é a melhor no esperado e no desfavorável, nunca fica negativa e não depende de imóvel, frota ou mudança fiscal. Mesmo no caso mais restrito, com transferências só entre as usinas BRM, continua positiva. O investimento é pequeno (R$ 57,5 mil) e, pelo método de payback da seção 1.3, volta já no primeiro mês da transição, quando a liberação do estoque passa de R$ 0,2 mi. As estruturas novas só a superam no cenário em que tudo dá certo ao mesmo tempo, e sempre por causa de um ganho em compras que também está ao alcance da otimização.

**Quando o atendimento entra na conta, o núcleo no Polo Norte é a única estrutura nova que fica perto da otimização.** Ele perde só R$ 0,06 mi por ano no esperado, não tem exposição fiscal, oscila pouco entre cenários e reduz o risco alto de falta em 16% frente à situação atual, contra 12% da otimização sozinha. O ganho é pequeno e concentrado nas quatro usinas BRM, mas é o único que não exige construir nada. O híbrido e o otimizado com híbrido completo, ao contrário, ficam negativos no esperado e pagam um CD novo e uma frota para oito usinas para guardar, basicamente, rolamentos.

---

## 2.2. Conclusão sobre se o CD vale a pena

### 2.2.1. Parecer sobre a viabilidade do CD

**Com os dados disponíveis hoje, o CD não vale a pena.** No recorte de quatro grupos, nenhuma alternativa com CD novo tem saldo positivo no cenário esperado: o CD centralizado perde R$ 1,50 mi por ano, o híbrido R$ 0,18 mi e o otimizado com híbrido completo R$ 0,26 mi. Todos ficam abaixo da otimização sem CD (+R$ 0,41 mi), e só a superam no cenário favorável graças a um ganho em compras que não depende de CD.

Isso não quer dizer que centralizar não tenha valor. O que os cenários mostram é que, **com as distâncias e as regras fiscais atuais**, o valor da centralização está em reduzir a falta de material, e não em economizar dinheiro. E a única forma de buscar esse valor sem perder para a otimização é usar a estrutura que já existe no Polo Norte.

### 2.2.2. Fatores que inviabilizam o CD

Os motivos se reforçam entre si, e vale entendê-los um a um, porque são eles que dizem o que teria de mudar para o CD voltar à mesa.

**A maior parte do ganho não depende de um CD.** No esperado, a otimização sozinha libera 65% do capital do CD centralizado e 83% do capital do híbrido. O que o CD acrescenta, R$ 1,62 mi no centralizado e R$ 0,61 mi no híbrido, rende R$ 0,28 mi e R$ 0,11 mi por ano, menos do que ele custa para funcionar.

**O frete custa mais do que o CD economiza.** O CD centralizado passaria a movimentar cerca de R$ 58 mi por ano em mercadoria, quase tudo item de uso contínuo que hoje vai direto do fornecedor para a usina. Só a distribuição custaria R$ 1,93 mi por ano no esperado, mais do que a economia de estoque e o ganho em compras somados (R$ 1,40 mi). A rede é um arco de cerca de 750 km, e USL, UEL e UCP ficariam a mais de 8 horas do melhor ponto para um CD único.

**O CD do híbrido ficou grande demais para o que guarda.** No recorte de quatro grupos, ele cuida basicamente de rolamentos (R$ 5,33 mi de estoque e R$ 6,32 mi de consumo por ano), com a equipe, a área e a frota pensadas para dois grupos. Mesmo ajustando o porte nessa proporção, o saldo chegaria a cerca de +R$ 0,24 mi, ainda abaixo da otimização.

**As usinas não encolhem.** Os quatro grupos são só uma parte do MRO de cada usina, que continua com almoxarifado, equipe e espaço. O custo do CD se soma ao que já existe, sem economia do outro lado.

**O imposto entre CNPJs pode apagar qualquer ganho.** 61% do consumo que passaria pelo CD centralizado e 62% dos rolamentos do híbrido estão em usinas de CNPJ próprio. No empilhamento, isso custaria até R$ 7,5 mi por ano no CD centralizado e R$ 0,8 mi no híbrido.

**O ganho em compras não é exclusivo do CD.** Os R$ 0,59 mi do centralizado e os R$ 0,47 mi do híbrido vêm de padronizar e juntar pedidos, o que pode ser feito com contratos corporativos. Tirando esse ganho, nenhuma estrutura nova supera a otimização em nenhum cenário.

**A vantagem que só o CD entrega ainda não tem valor em reais.** O CD reduz a falta de material, mas, sem o histórico de paradas e compras emergenciais, não é possível dizer se isso compensa os R$ 0,60 mi a R$ 1,92 mi por ano de diferença frente à otimização.

### 2.2.3. Combinação da otimização com o modelo híbrido

A otimização e o híbrido não competem. A otimização arruma o estoque que já existe; o híbrido muda onde parte dele fica guardada. Por isso, tratamos a pergunta da revisão como uma escolha de **qual camada de híbrido colocar em cima da otimização**, e as duas respostas possíveis entraram nos cenários como A3 e A4.

**A camada completa (A3) não se paga.** O CD novo e a frota para oito usinas custam mais do que os R$ 0,61 mi de capital adicional rendem. A A3 fica R$ 0,67 mi por ano abaixo da otimização no esperado, R$ 2,55 mi abaixo no desfavorável, e só passa à frente no favorável por causa do ganho em compras. Ela ainda carrega a mesma exposição fiscal do híbrido.

**A camada pequena (A4) fica quase empatada com a otimização, mas não se paga sozinha.** Juntar os estoques de só quatro usinas reduz pouco o estoque de segurança, porque, com poucas usinas, a variação de consumo de uma compensa menos a das outras. Na prática, a A4 libera R$ 0,17 mi a mais que a otimização, e o rendimento desse capital (cerca de R$ 30 mil por ano) não paga a pessoa a mais na UMV (cerca de R$ 44 mil). Por isso, ela fica de R$ 0,01 mi a R$ 0,24 mi abaixo da otimização nos três cenários e não recupera o investimento adicional em cinco anos.

O valor da A4 está no atendimento, e ele precisa ser medido. A camada tira 22 combinações do risco alto nas usinas BRM e, para empatar com a otimização no esperado, basta evitar cerca de R$ 57 mil por ano em paradas ou compras emergenciais nessas quatro usinas. Uma ou duas paradas de colhedora ou de moenda por falta de rolamento tendem a passar desse valor. Se a equipe atual da UMV absorver o trabalho, sem pessoa adicional, a camada comporta até cerca de R$ 100 mil de investimento só com o capital que libera.

Dois cuidados completam a leitura. O primeiro é que **a A4 é, na prática, o piloto do Polo Norte formalizado.** A UMV já abastece as outras três usinas BRM sob demanda, e ainda não sabemos se a posição de estoque usada no estudo já reflete o efeito do piloto. Se refletir, parte do ganho calculado para o núcleo já foi capturada, e o que resta é concentrar e organizar o que existe. O segundo é que **o núcleo precisa incluir os itens críticos de alto valor**, e não só os rolamentos. Sete das nove combinações de itens críticos de alto valor e baixo giro sem peça na própria usina são pneus de R$ 5 mil a R$ 22 mil, e são poucas peças, o que torna barato incluí-los.

A camada também pode ser complementada no transporte. Consolidar em Ribeirão Preto as cargas dos fornecedores de SP reduziria em até 69% os recebimentos fracionados, sem troca de CNPJ. Para pneus, essa consolidação já acontece pela transportadora; o ganho novo estaria nos demais grupos, e o valor dele depende do frete atual (CIF ou FOB) e da tarifa do operador.

Por isso, **juntar a otimização com o híbrido só faz sentido com a camada pequena e condicionada a dados de atendimento**: primeiro a otimização em toda a rede, já registrando as paradas e compras emergenciais por falta de material; depois o núcleo no Polo Norte, dentro da estrutura do piloto, se essas paradas superarem o custo da camada. A camada completa, com CD novo para as oito usinas, não deve ser somada à otimização com os dados atuais.

### 2.2.4. Condições para a viabilidade do CD

O resultado pode mudar, e a Tabela 2.10 mostra o que teria de acontecer para cada estrutura nova voltar a ser candidata.

**Tabela 2.10 – Condições mínimas para reavaliar o CD**

| Condição | Valor de referência | Alternativa que ela destrava |
| --- | --- | --- |
| Paradas e compras emergenciais evitadas | Acima de R$ 57 mil por ano nas usinas BRM (A4), R$ 0,60 mi (A2), R$ 0,67 mi (A3) ou R$ 1,92 mi (A1) na rede | A4, A2, A3, A1 |
| Custo tributário entre CNPJs | Estrutura neutra para qualquer estoque que atenda URC, USL, UEL e UCP. A reforma tributária, com CBS a partir de 2027 e IBS a partir de 2029, pode trazer crédito amplo para material de uso e consumo. | A1, A2, A3 |
| Ganho em compras que só o CD consiga capturar | Comprovar que contratos corporativos não alcançam o ganho de 2,5% em filtros e rolamentos | A1, A2, A3 |
| Porte do CD do híbrido ajustado ao que ele guarda | Equipe, área e frota proporcionais ao estoque gerido; mesmo assim, o saldo estimado (+R$ 0,24 mi) fica abaixo da otimização sem as condições acima | A2, A3 |
| Estrutura do núcleo no Polo Norte | Sem frota dedicada; com a equipe atual da UMV, investimento de até cerca de R$ 100 mil | A4 |
| Redução de estrutura nas usinas | Qualquer economia confirmada de espaço ou equipe nas unidades soma diretamente ao saldo do CD | A1, A2, A3 |

### 2.2.5. Lacunas de informação e impacto na decisão

A direção da conclusão é segura. A otimização vence no esperado e no desfavorável, continua positiva mesmo com as transferências limitadas à BRM, e o cenário favorável depende de um ganho em compras que não exige CD e de uma distância que a rede não tem. Os valores em reais, porém, ainda dependem de dados que não recebemos, e alguns deles podem mudar a recomendação.

**Tabela 2.11 – Dados que faltam e o que cada um pode mudar**

| Dado | Por que falta | O que pode mudar |
| --- | --- | --- |
| Histórico de paradas e compras emergenciais por falta de material, por usina e material | Não consta nas bases recebidas | É o dado que decide a A4 (a partir de R$ 57 mil por ano nas usinas BRM) e o único que pode tornar o híbrido melhor que a otimização. |
| Parecer fiscal sobre transferências e vendas entre CNPJs, estoque do fornecedor e estoque de outra UF | A análise de impostos usou só alíquotas nominais | Define quanto da otimização pode ser feito fora da BRM e se qualquer estoque compartilhado pode atender as usinas de CNPJ próprio. |
| Grau atual de centralização das compras e contratos corporativos | Não informado | Se os contratos já forem corporativos, o ganho em compras some e nenhuma estrutura nova supera a otimização. |
| Efeito do piloto do Polo Norte na posição de estoque | Não se sabe se a base de 09/11 já reflete o piloto | Evita atribuir à otimização ou ao núcleo um ganho que já foi capturado. |
| Valor real de venda dos itens parados e cronograma de liberação do estoque | O capital liberado foi estimado pelo valor contábil | Pode reduzir o capital liberado e alongar a transição, sobretudo nos R$ 3,6 mi com mais de 12 meses de cobertura. |
| Custo atual dos almoxarifados, equipe e frete (CIF ou FOB) | Os cenários medem variações, não o custo total da rede | Mostra se alguma estrutura nas usinas deixaria de existir, o que melhora o saldo do CD. |
| Frete contratado e frequência real de entregas | O frete foi estimado pelo piso da ANTT | O frete real tende a ser maior, o que piora os CDs. |
| Porte do CD dimensionado para os quatro grupos e cotações de imóvel, equipamentos e sistema | Porte e investimento seguem a hipótese feita para seis grupos | Reduz o custo do híbrido, mas não o leva acima da otimização. |
| Lista oficial de códigos dos quatro grupos e classificação VED dos itens | O recorte vem da base de 09/11, e a criticidade foi aproximada pela frequência de uso | Pode incluir itens vitais de uso raro que precisam ficar na usina e mudar o risco de falta. |
| Confirmação dos CNPJs, em especial o da URC | A Atvos informou os grupos de CNPJ em reunião, sem documento | Se a URC for da BRM, ela pode entrar no núcleo do Polo Norte, a cerca de 222 km da UMV. |

*Outros limites: o risco de falta foi simulado com o estoque de um único momento, sem pedidos em aberto; as alíquotas de impostos são ilustrativas e não constituem parecer tributário; investimento, custos e benefícios são hipóteses da equipe, a confirmar com cotações, frete contratado e dados da Atvos.*

### 2.2.6. Veredito e caminho recomendado

Olhando os três cenários juntos, o padrão é claro: as estruturas novas só se pagam quando tudo dá certo ao mesmo tempo, enquanto a otimização se paga em qualquer cenário. A conclusão fica assim:

**Tabela 2.12 – Veredito por alternativa**

| Alternativa | Veredito | Por quê |
| --- | --- | --- |
| A0+ Atual otimizada | **Vale a pena** | Positiva nos três cenários, inclusive com transferências restritas à BRM, investimento mínimo e retorno no primeiro mês da transição. Depende de execução e de disciplina para manter os máximos revisados. |
| A4 Otimizado + núcleo híbrido no Polo Norte | **Faltam dados para decidir: vale a pena se as paradas evitadas forem comprovadas** | Fica R$ 0,06 mi por ano abaixo da otimização no esperado e não tem risco fiscal. Reduz 22 combinações com risco alto nas usinas BRM e empata se evitar cerca de R$ 57 mil por ano em paradas. |
| A2 Modelo híbrido para as oito usinas | **Não vale a pena com os dados atuais** | Negativo no esperado (−R$ 0,18 mi por ano) e R$ 0,60 mi abaixo da otimização. Só supera a otimização com o ganho em compras, que não depende de CD. |
| A3 Otimizado + híbrido completo | **Não vale a pena com os dados atuais** | Negativo no esperado (−R$ 0,26 mi por ano) e R$ 0,67 mi abaixo da otimização, com a mesma exposição fiscal do híbrido. |
| A1 CD centralizado | **Não vale a pena** | Negativo no esperado e no desfavorável, não empata com a otimização em nenhuma distância, exposição fiscal de até R$ 7,5 mi por ano e frete incompatível com a rede. |

**Tabela 2.13 – Caminho proposto**

| Etapa | O que fazer | Investimento | Critério para seguir |
| --- | --- | --- | --- |
| 1. Otimizar a rede (A0+) | Transferir o estoque parado entre as usinas BRM; nas demais, vender, trocar ou baixar os itens parados até haver parecer fiscal; revisar os máximos; começar a registrar paradas e compras emergenciais por falta de material. Em paralelo, buscar o ganho em compras com contratos corporativos para filtros e rolamentos. | R$ 57,5 mil | Capital liberado medido frente ao estimado; histórico de paradas por usina e material. |
| 2. Núcleo no Polo Norte (A4) | Se as paradas evitáveis nas usinas BRM passarem de cerca de R$ 57 mil por ano, formalizar o piloto: concentrar no almoxarifado da UMV os rolamentos, os itens de baixo giro e os pneus críticos de alto valor das usinas BRM, mantendo em cada usina uma unidade de reserva dos itens vitais. | Até cerca de R$ 100 mil com a equipe atual da UMV | Paradas evitadas acima do custo da camada; espera dos itens do núcleo de até 5 dias. |
| 3. Reavaliar o CD | Estender o modelo às usinas de CNPJ próprio só com estrutura fiscal neutra ou estoque do fornecedor. | A definir | Parecer fiscal, custo das paradas, frete real e porte ajustado aos quatro grupos. |

---

## 2.3. Recomendação do modelo e da região, com riscos e ações para reduzi-los

Os resultados permitem recomendar o modelo com segurança, porque a ordem das alternativas se mantém nos três cenários e também quando as transferências ficam restritas à BRM. A região só pode ser recomendada para o papel que os dados sustentam hoje, o de núcleo de estoque das usinas BRM. A comparação de regiões ainda usa custos sem cotação, e os filtros fiscal e de prazo dos itens críticos não foram validados.

### 2.3.1. Modelo recomendado

**Recomendamos não implantar um CD novo agora e adotar a situação atual otimizada (A0+) em toda a rede, com o núcleo no Polo Norte (A4) como segunda etapa, condicionada à comprovação das paradas evitadas.** Na prática, isso significa arrumar a rede que já existe e formalizar o piloto do Polo Norte, em vez de expandi-lo para as oito usinas enquanto não houver solução fiscal.

A recomendação não é a mesma para todos os materiais. O diagnóstico já mostrava que os grupos têm comportamentos diferentes, e a análise do atendimento confirmou que cada um pede uma forma própria de abastecimento.

**Tabela 2.14 – Modelo recomendado por grupo de materiais**

| Grupo | Modelo recomendado | Por quê | Usinas BRM (UMV, UAE, UCR e UAT) | Usinas de CNPJ próprio (URC, USL, UEL e UCP) |
| --- | --- | --- | --- | --- |
| **Rolamentos** | Otimização agora; núcleo na UMV se as paradas evitadas forem comprovadas | Uso esporádico, estoque parado e falta ao mesmo tempo: o problema é estoque no lugar errado (175 combinações com risco alto na otimizada, 74 com estoque conjunto das oito usinas). Parte dos rolamentos grandes sem giro pode ser reserva estratégica e precisa ser validada antes de vender. | Núcleo no almoxarifado da UMV, com a rota semanal do piloto | Transferência só onde a regra fiscal permitir; avaliar estoque central do fornecedor para itens de alto valor |
| **Filtros** | Na usina, com estoque do fornecedor dentro da unidade; itens de baixo giro podem ir ao núcleo | Uso semanal e fornecedores pulverizados. Só o CD centralizado reduziria a falta (de 157 para 72 combinações), mas tiraria da prateleira itens de uso diário. O estoque do fornecedor na usina já funciona na Atvos. | Ampliar o estoque do fornecedor; baixo giro no núcleo | Ampliar o estoque do fornecedor, se os fornecedores aceitarem |
| **Lubrificantes** | Na usina, com contrato de reposição e revisão dos estoques mínimos | Nenhuma alternativa resolve a falta (no melhor caso, de 119 para 100 combinações), porque 47 lubrificantes têm estoque da rede inteira abaixo do prazo do fornecedor. A Petronas responde por 93% do valor com fornecedor identificado. | Contrato com prazo garantido | Contrato com prazo garantido |
| **Pneus** | Na usina, com entrega direta; pneus críticos de alto valor no núcleo | Giro alto, itens volumosos e risco mais baixo. O crescimento recente (43% em uma safra, com um pico atípico em Santa Luzia) precisa ser explicado antes de virar parâmetro de reposição. A consolidação em Ribeirão Preto já existe pela transportadora, e a gestão de pneus pelo fabricante, com pagamento por uso, é uma alternativa a avaliar. | Incluir os pneus críticos de alto valor e baixo giro no núcleo da UMV | Regra de transferência ou estoque do fornecedor para os pneus críticos de alto valor |
| **Itens sem consumo** (todos os grupos) | Saneamento: venda, troca com outras empresas ou baixa | Não devem ocupar espaço em nenhuma estrutura, nova ou existente. A venda tende a recuperar menos que o valor contábil. | Venda ou troca | Venda ou troca |

As quatro usinas de CNPJ próprio merecem atenção à parte. Elas ficam com 55% do risco alto que sobra depois da otimização e do núcleo, e qualquer estoque compartilhado da Atvos com elas depende de parecer fiscal. Enquanto isso, o atendimento delas precisa vir de soluções que **não troquem a propriedade do material**: estoque do fornecedor na usina, contrato de reposição e estoque central do fornecedor.

### 2.3.2. Região recomendada

A comparação de regiões já havia mostrado que o imposto pesa mais do que a distância: só as quatro usinas BRM compartilham estoque sem venda entre CNPJs. Por isso, a escolha de região, hoje, só pode ser feita entre as três cidades do Polo Norte capazes de receber um estoque da BRM. Chapadão do Sul (CD único para as oito usinas) e Ribeirão Preto (consolidação de cargas na origem) têm papéis diferentes e não entram na mesma comparação.

**Tabela 2.15 – Regiões para o estoque compartilhado das usinas BRM (nota indicativa)**

| Região | Pior trecho até uma usina BRM | Custo total anual estimado (R$ mil) | Acesso (1 a 5) | Atendimento (1 a 5) | Nota com pesos 50/30/20 | Nota com 40/40/20 | Nota com 60/20/20 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Mineiros/GO (UMV)** | 172 km entre sedes (rotas reais do piloto: 105 a 138 km) | 928 | 3,6 | 4,5 | **4,57** | **4,52** | **4,62** |
| Alto Taquari/MT (UAT) | 207 km | 1.015 | 3,4 | 4,1 | 4,20 | 4,15 | 4,24 |
| Costa Rica/MS (UCR) | 238 km | 1.082 | 3,2 | 3,8 | 3,92 | 3,87 | 3,97 |

*Pesos na ordem custo / atendimento / acesso. Nota de custo = 5 × menor custo ÷ custo da região. Custos e notas de acesso e de atendimento são estimativas da planilha de viabilidade (aba 4_Regioes_Decisao), sem cotação e ainda não validadas com Logística e Manutenção. Os custos se referem a um CD BRM com transporte próprio; o núcleo recomendado, que usa a estrutura e a rota do piloto, custa bem menos. Os filtros eliminatórios (estrutura fiscal validada e prazo compatível com os itens críticos) estão pendentes nas três regiões.*

**A região recomendada para o núcleo é Mineiros, no almoxarifado da UMV.** Ela lidera nos três conjuntos de pesos, mas o motivo principal não depende dessas estimativas: Mineiros já opera o piloto de estoque compartilhado, com almoxarifado, equipe e rota semanal, tem o menor trecho até as usinas BRM e é a única opção que dispensa estrutura nova, condição para o núcleo ficar perto da otimização. Alto Taquari e Costa Rica ficam como alternativas, caso a UMV não tenha espaço ou capacidade. Se a Atvos confirmar que a URC também pertence à BRM, ela pode ser incluída no núcleo.

**Tabela 2.16 – Papel das demais regiões estudadas**

| Região | Papel | Situação |
| --- | --- | --- |
| Ribeirão Preto/SP | Consolidação das cargas dos fornecedores de SP, sem estoque e sem troca de CNPJ | Complemento a avaliar para filtros e rolamentos de fornecedores paulistas; para pneus, a consolidação já é feita pela transportadora. Depende de operador logístico, da tarifa e de o frete atual ser CIF ou FOB. |
| Chapadão do Sul/MS | CD único para as oito usinas | Não recomendada com as regras atuais. Só volta a ser candidata com estrutura fiscal neutra entre CNPJs, como a reforma tributária pode trazer a partir de 2027. |
| Campo Grande/MS | Polo Sul de um híbrido de dois polos | Descartada: misturaria CNPJs (USL e UEL) e fica longe do Polo Norte. |

### 2.3.3. Riscos e ações para reduzi-los

A recomendação é de baixo investimento, mas não é livre de risco. A maior parte dos riscos está na execução da otimização e no papel que a UMV passaria a ter como núcleo.

**Tabela 2.17 – Riscos da recomendação e ações**

| Risco | Onde aparece | Por que preocupa | Ação para reduzir | Área da Atvos |
| --- | --- | --- | --- | --- |
| **A otimização não se sustentar** | A0+ | Sem disciplina, os máximos voltam a subir e o estoque parado se acumula de novo; hoje, 42% dos máximos passam de seis meses de consumo | Revisar mínimos e máximos a cada safra e entressafra e acompanhar estoque parado e cobertura por usina | Planejamento de Materiais |
| **Transferências virarem venda entre CNPJs** | A0+, A4 | Mover material entre CNPJs diferentes gera imposto; restrita à BRM, a otimização libera 58% do estimado | Limitar as transferências às usinas BRM; nas demais, vender, trocar ou baixar os itens parados; consultar o fiscal sobre a redistribuição pontual | Fiscal |
| **Capital liberado menor que o estimado** | A0+, A4 | O piloto pode já ter capturado parte do ganho, a venda de itens parados recupera menos que o valor contábil e R$ 3,6 mi do estoque têm mais de 12 meses de cobertura | Medir a linha de base antes de começar e acompanhar o capital efetivamente liberado | Planejamento de Materiais e Controladoria |
| **Falta de item vital ao reduzir ou concentrar estoque** | A0+, A4 | O risco usado no estudo vem da frequência de uso; um rolamento de moenda que sai uma vez por ano nunca aparece como risco alto | Classificar os itens (VED) com a Manutenção e manter uma unidade de reserva na usina para todo item que para equipamento crítico e não tem substituto | Manutenção e PCM |
| **UMV sobrecarregada como núcleo** | A4 | A UMV tem o maior risco alto da rede (93 combinações hoje, 74 com o núcleo) e pode estar abastecendo as outras usinas antes de si mesma | Separar o consumo próprio da UMV do que ela envia às outras usinas, endereçar o estoque do núcleo por usina e acompanhar o risco da UMV mês a mês | Almoxarifado da UMV |
| **Necessidade de frota dedicada** | A4 | Com uma viagem extra por semana, o núcleo passa de quase empatado a R$ 0,24 mi por ano abaixo da otimização | Usar a rota semanal do piloto e frete compartilhado, e tratar viagem de urgência como exceção | Logística |
| **Pico de rolamentos na época de chuva** | A4 | O consumo de rolamentos é maior em janeiro e fevereiro, nas reformas da entressafra, quando as estradas pioram | Enviar os kits de reforma às usinas antes de dezembro | Manutenção e Logística |
| **Dependência de um fornecedor em lubrificantes** | Todas | A Petronas responde por 93% do valor com fornecedor identificado, e 47 lubrificantes faltam na rede inteira | Contrato com prazo de entrega garantido, revisão dos estoques mínimos e busca de um segundo fornecedor | Compras |
| **Usinas de CNPJ próprio sem melhora** | A0+, A4 | URC, USL, UEL e UCP ficam como na otimização e concentram 55% do risco alto que sobra | Ampliar o estoque do fornecedor (filtros), avaliar estoque central do fornecedor para rolamentos e pneus de alto valor e usar transferências quando o parecer fiscal permitir | Compras e Fiscal |
| **Ganho em compras contado sem existir** | Todas | Se os contratos já forem corporativos, o ganho em compras é próximo de zero | Confirmar o grau atual de centralização das compras antes de usar esse ganho em qualquer decisão | Compras |
| **Decidir com dados incompletos** | Todas | O risco foi simulado sem pedidos em aberto, sem criticidade e com o estoque de um único momento | Usar os pedidos em aberto da base de 17/11, registrar paradas e compras emergenciais e refazer a simulação antes da etapa 2 | Planejamento de Materiais |

*A classificação dos riscos é uma avaliação da equipe com base nos dados do estudo. Os riscos próprios do CD centralizado e do híbrido para as oito usinas (dependência de um único ponto, frete alto e exposição fiscal) não estão na tabela porque essas alternativas não são recomendadas.*

## 2.4. Dados, confirmações e estudos necessários antes de uma possível implantação

A seção 2.2.5 mostrou quais informações faltam e o que cada uma pode mudar na decisão (Tabela 2.11). Aqui elas viram um plano de levantamento: o que a Atvos precisa coletar, o que só precisa confirmar e o que ainda precisa ser estudado, com a área responsável e a etapa do caminho proposto (Tabela 2.13) que depende de cada item.

**A otimização (etapa 1) pode começar com poucas confirmações, todas internas.** Dois itens decidem o restante do caminho: o **histórico de paradas e compras emergenciais**, que decide o núcleo no Polo Norte (etapa 2), e o **parecer fiscal**, que decide se algum estoque compartilhado pode atender as usinas de CNPJ próprio (etapa 3).

Separamos as pendências em três tipos:

- **Dados:** informações que a Atvos não enviou, ou que ainda não existem e precisam começar a ser registradas.
- **Confirmações:** premissas que o estudo assumiu e que a Atvos só precisa confirmar ou corrigir.
- **Estudos:** análises novas, que dependem dos dados e das confirmações.

### 2.4.1. Dados a levantar

**Tabela 2.18 – Dados a levantar**

| Dado | O que coletar | Período ou formato mínimo | Área da Atvos | Etapa |
| --- | --- | --- | --- | --- |
| **Histórico de paradas e compras emergenciais por falta de material** | Por ocorrência: data, usina, código do material, equipamento afetado, horas paradas, custo estimado da parada e valor e frete da compra de urgência | Verificar primeiro se existe registro desde 2024, pedido desde a Sprint 1. Se não existir, registrar por 12 meses a partir do início da etapa 1, cobrindo uma safra e uma entressafra | Manutenção e PCM; Compras | Etapa 2 e etapa 3 |
| **Posição de estoque no início da otimização** | Saldo por usina, material e depósito, incluindo os depósitos OBSO e SLOW | Uma posição na data de partida e uma por mês durante a transição | Planejamento de Materiais | Etapa 1 |
| **Valor de venda dos itens parados e cronograma de liberação** | Cotação de venda, troca ou leilão, começando pelos R$ 3,6 mi com mais de 12 meses de cobertura, e prazo provável de cada lote | Lista por material, com valor contábil e valor de venda | Compras e Controladoria | Etapa 1 |
| **Custo atual da rede de abastecimento** | Custo anual de cada almoxarifado (equipe, área e sistemas) e do frete de entrada e entre usinas, indicando se o frete é CIF ou FOB | Um ano completo, no mesmo período de referência para todas as usinas | Controladoria e Logística | Etapa 3; é também a linha de base do custo total |
| **Frete contratado e frequência real das entregas** | Tarifa e número de viagens por rota, inclusive a rota semanal do piloto entre as usinas BRM | Contratos vigentes e viagens dos últimos 12 meses | Logística | Etapa 2 (rota do piloto) e etapa 3 |
| **Capital de giro da transição** | Caixa necessário durante a mudança, como compras antecipadas ou estoque em duas posições ao mesmo tempo | Estimativa mensal para o primeiro ano | Controladoria | Etapa 3 |

*O período de 12 meses para o histórico de paradas é uma proposta da equipe; nenhuma parte do estudo havia fixado esse prazo. Ele coincide com o prazo suposto para liberar o estoque no cálculo do payback (seção 1.3) e cobre o pico de consumo de rolamentos em janeiro e fevereiro, nas reformas da entressafra. Com menos tempo, o histórico deixaria de fora justamente o grupo que mais pesa no núcleo. Se a Atvos já tiver o registro desde 2024, a decisão sobre a etapa 2 pode ser antecipada.*

### 2.4.2. Confirmações

**Tabela 2.19 – Premissas a confirmar com a Atvos**

| O que confirmar | O que o estudo assumiu | Área da Atvos | Se não se confirmar | Etapa |
| --- | --- | --- | --- | --- |
| **Grupo de CNPJ de cada usina, em especial a URC** | UMV, UAE, UCR e UAT na BRM; URC, USL, UEL e UCP com CNPJ próprio, como informado em reunião | Fiscal | Mudam as transferências permitidas na etapa 1. Se a URC for da BRM, ela pode entrar no núcleo. | Etapa 1 |
| **Lista oficial de códigos dos quatro grupos** | Recorte da base de 09/11, com 2.475 materiais e R$ 19,79 mi de estoque. A base de 17/11 tem um grupo de pneus mais amplo, com itens que não são pneus. | Planejamento de Materiais | Estoque, consumo e capital liberado precisam ser recalculados no recorte oficial. | Etapa 1 |
| **Efeito do piloto do Polo Norte na base** | Que a posição de estoque de 09/11 ainda não reflete todo o ganho do piloto | Planejamento de Materiais e Almoxarifado da UMV | Parte do capital liberado da otimização e do núcleo já foi capturada e precisa sair da linha de base. | Etapa 1 |
| **Rolamentos grandes sem giro** | Que podem ser vendidos ou transferidos como qualquer item parado | Manutenção e PCM | Os que forem reserva estratégica saem da lista de venda, e o capital liberado diminui. | Etapa 1 |
| **Interesse dos fornecedores** | Que os fornecedores de filtros aceitam manter estoque dentro da usina e que o de lubrificantes aceita contrato com prazo garantido | Compras | O modelo por grupo (Tabela 2.14) precisa de outra solução, sobretudo para as usinas de CNPJ próprio. | Etapa 1 |
| **Taxas usadas no saldo e no payback** | Perdas de 3% a 5% e custo de oportunidade de 12% a 15% ao ano, conforme o cenário | Controladoria | Muda o valor anual da economia de estoque de todas as alternativas. | Etapa 1 |
| **Capacidade da UMV para ser núcleo** | Que o almoxarifado da UMV comporta o estoque do núcleo das quatro usinas BRM sem estrutura nova e com a equipe atual | Almoxarifado da UMV | O núcleo passa para Alto Taquari ou Costa Rica, com estrutura nova e custo maior. | Etapa 2 |
| **Como a UMV atende as outras usinas** | Que abastecer as usinas BRM não prejudica o atendimento da própria UMV | Almoxarifado da UMV | O estoque do núcleo precisa ser separado do estoque próprio antes de ampliar o papel da UMV. | Etapa 2 |
| **Grau de centralização das compras** | Que filtros e rolamentos ainda não têm contratos corporativos, o que permitiria um ganho de 2,5% nas compras | Compras | Se já forem corporativos, o ganho em compras some e nenhuma estrutura nova supera a otimização. | Etapa 3 |

### 2.4.3. Estudos necessários

**Tabela 2.20 – Estudos necessários**

| Estudo | Pergunta que responde | Depende de | Área da Atvos | Etapa |
| --- | --- | --- | --- | --- |
| **Parecer fiscal formal** | Quais movimentações entre CNPJs geram imposto; se estoque do fornecedor ou em outra UF resolve; se vale a redistribuição pontual fora da BRM (cerca de R$ 0,27 mi de imposto para aproveitar cerca de R$ 1,3 mi de estoque parado); e como a CBS (2027) e o IBS (2029) mudam essas regras | Grupos de CNPJ confirmados | Fiscal | Etapa 1, para a redistribuição pontual; etapa 3 |
| **Classificação VED dos itens** | Quais itens param equipamento crítico e não têm substituto e, por isso, precisam de reserva em cada usina. Substitui a criticidade aproximada pela frequência de uso. | Lista oficial de códigos | Manutenção e PCM | Etapa 1, antes de vender ou transferir qualquer item |
| **Crescimento do consumo de pneus** | Se o aumento de 43% em uma safra, com o pico atípico em Santa Luzia, é tendência ou evento pontual | Histórico de consumo por usina | Planejamento de Materiais e Manutenção | Etapa 1, antes de revisar os máximos de pneus |
| **Nova simulação do risco de falta** | Quanto risco sobra em cada alternativa quando entram os pedidos em aberto (já disponíveis na base de 17/11 para 448 combinações), a classificação VED e mais de uma posição de estoque | Classificação VED, lista oficial e posições mensais de estoque | Planejamento de Materiais | Etapa 2 |
| **Dimensionamento e cotação do núcleo na UMV** | Quanto custa formalizar o piloto (área, estantes e sistema), dentro de cerca de R$ 100 mil, com a equipe atual da UMV e sem frota dedicada | Capacidade da UMV e frete da rota do piloto | Almoxarifado da UMV e Logística | Etapa 2 |
| **Validação da comparação de regiões** | Custos cotados, prazo de atendimento dos itens críticos e filtro fiscal para Mineiros, Alto Taquari e Costa Rica, o que tira o ranking da planilha da condição de suspenso | Parecer fiscal, classificação VED e frete contratado | Logística e Manutenção | Etapa 2, se a UMV não comportar o núcleo; etapa 3 |
| **Redimensionamento e cotação do CD** | Porte, equipe e investimento do CD centralizado e do híbrido no recorte de quatro grupos, com cotação de imóvel, equipamentos e sistema | Todos os itens que travam a etapa 3 | Logística e Controladoria | Etapa 3 |
| **Consolidação de cargas em Ribeirão Preto** | Se um operador logístico em Ribeirão Preto reduz o frete de entrada de filtros e rolamentos de fornecedores paulistas | Frete atual (CIF ou FOB) e tarifa do operador | Logística | Complementar, sem etapa definida |

### 2.4.4. O que precisa estar resolvido antes de cada etapa

A Tabela 2.21 junta as três tabelas anteriores pela etapa do caminho proposto. Ela separa o que precisa estar pronto antes de começar do que pode ser levantado durante a etapa, para decidir a seguinte.

**Tabela 2.21 – Pendências por etapa do caminho proposto**

| Etapa | Precisa estar resolvido antes de começar | Levantar durante a etapa, para decidir a seguinte |
| --- | --- | --- |
| **1. Otimizar a rede (A0+)** | Grupos de CNPJ confirmados; lista oficial de códigos; posição de estoque na partida, descontando o efeito do piloto; classificação VED e decisão sobre os rolamentos grandes sem giro, ao menos para os itens que serão vendidos ou transferidos; explicação do crescimento dos pneus antes de revisar os máximos de pneus | Registro de paradas e compras emergenciais; valor de venda e cronograma de liberação; interesse dos fornecedores; grau de centralização das compras; parecer fiscal sobre a redistribuição pontual fora da BRM |
| **2. Núcleo no Polo Norte (A4)** | Paradas e compras emergenciais evitáveis acima de cerca de R$ 57 mil por ano nas usinas BRM; capacidade da UMV confirmada e estoque do núcleo separado do estoque próprio; nova simulação do risco de falta; cotação do núcleo até cerca de R$ 100 mil; frete real da rota do piloto | Custo atual da rede e frete contratado; parecer fiscal completo |
| **3. Reavaliar o CD** | Parecer fiscal que permita estrutura neutra entre CNPJs; paradas evitáveis acima de R$ 0,60 mi por ano (híbrido) a R$ 1,92 mi por ano (CD centralizado) na rede; ganho em compras que contratos corporativos não alcancem; custo atual da rede, frete contratado e capital de giro da transição; CD redimensionado para os quatro grupos e regiões validadas | — |

Os itens pendentes da etapa 1 ajustam quanto a otimização entrega, mas não se ela deve ser feita: a otimização é positiva nos três cenários, mesmo com as transferências restritas às usinas BRM. As pendências das etapas 2 e 3 são as que podem mudar a recomendação, e por isso o registro de paradas e o parecer fiscal devem começar junto com a etapa 1.

## 2.5. Próximos passos e indicadores: custo total, disponibilidade de materiais essenciais, prazo de atendimento e giro de estoque

A seção 2.4 listou o que precisa ser levantado. Esta seção define em que ordem agir e como acompanhar se a recomendação está entregando o resultado esperado. Os próximos passos detalham no tempo o caminho da Tabela 2.13, e os indicadores mostram quando avançar de uma etapa para a seguinte.

### 2.5.1. Próximos passos

**Tabela 2.22 – Próximos passos**

| Quando | O que fazer | Área da Atvos |
| --- | --- | --- |
| **Mês 0: preparação** | Resolver as pendências que travam a etapa 1 (Tabela 2.21); medir a linha de base dos quatro indicadores (Tabela 2.23); criar o registro de paradas e compras emergenciais com os campos da Tabela 2.18; pedir o parecer fiscal | Planejamento de Materiais, Fiscal e Manutenção e PCM |
| **Meses 1 a 12: etapa 1, otimizar a rede (A0+)** | Transferir o estoque parado entre as usinas BRM; vender, trocar ou baixar os itens parados nas demais; revisar mínimos e máximos antes da safra e antes da entressafra; negociar contratos corporativos para filtros e rolamentos; ampliar o estoque do fornecedor para filtros; fechar contrato com prazo garantido para lubrificantes; acompanhar os indicadores todo mês | Planejamento de Materiais, Compras e Logística |
| **Mês 12: primeira decisão** | Comparar o custo das paradas e compras emergenciais registradas nas usinas BRM com cerca de R$ 57 mil por ano. Se ficar acima, seguir para a etapa 2; se ficar abaixo, manter só a otimização e repetir a avaliação depois de mais uma safra | Planejamento de Materiais e Controladoria |
| **Depois do mês 12: etapa 2, núcleo no Polo Norte (A4)** | Se aprovado, formalizar o piloto no almoxarifado da UMV, com o estoque do núcleo separado do estoque próprio, a rota semanal do piloto e as metas da Tabela 2.23 | Almoxarifado da UMV e Logística |
| **Com parecer fiscal favorável ou com a CBS em vigor (a partir de 2027): etapa 3** | Reabrir a comparação do CD com os dados reais de paradas, frete e custo da rede e com o CD redimensionado para os quatro grupos | Fiscal e Controladoria |

*Os prazos são uma proposta da equipe. O mês 12 coincide com o período de registro das paradas definido na seção 2.4 e com o prazo suposto para liberar o estoque no cálculo do payback (seção 1.3). Se a Atvos já tiver o histórico de paradas desde 2024, a primeira decisão pode ser antecipada.*

### 2.5.2. Indicadores de acompanhamento

Os quatro indicadores medem as dimensões em que as alternativas se diferenciam: custo total, disponibilidade dos materiais essenciais, prazo de atendimento e giro de estoque. A linha de base é a situação atual, e as metas são os resultados estimados no cenário esperado para cada etapa.

Como cada indicador é calculado:

- **Custo total do abastecimento:** custo de manter o estoque (estoque × 17,5% ao ano) + custo dos almoxarifados (equipe, área e sistemas) + frete de entrada e entre usinas + compras emergenciais + custo das paradas por falta de material.
- **Disponibilidade dos materiais essenciais:** percentual das combinações de usina e material de uso quase todo mês (10 a 12 meses por ano) sem risco alto de falta. Com a classificação VED, passa a ser o percentual de requisições de itens vitais atendidas pelo estoque da usina no momento do pedido.
- **Prazo de atendimento:** dias entre a requisição da usina e a entrega do material, quando o item não está no estoque local.
- **Giro de estoque:** consumo dos últimos 12 meses ÷ estoque no fim do mês.

**Tabela 2.23 – Indicadores, linha de base e metas**

| Indicador | Situação atual | Meta da etapa 1 (A0+) | Meta da etapa 2 (A4) | Frequência e área da Atvos |
| --- | --- | --- | --- | --- |
| **Custo total do abastecimento** | Conhecida só a parte do estoque: R$ 19,79 mi × 17,5% ≈ R$ 3,46 mi por ano. As demais parcelas dependem dos dados da Tabela 2.18. | Redução de R$ 0,41 mi por ano (de R$ 0,16 mi a R$ 0,66 mi entre os cenários; cerca de R$ 0,19 mi com transferências só entre as usinas BRM) | Redução de R$ 0,36 mi por ano, mais o custo das paradas evitadas | Trimestral; Controladoria |
| **Disponibilidade dos materiais essenciais** | 60% (401 de 663 combinações) | 64% (241 combinações com risco alto) | 65% (234 combinações com risco alto) | Mensal; Planejamento de Materiais e Manutenção e PCM |
| **Prazo de atendimento** | Cerca de 25 dias, à espera do fornecedor | De 2 a 5 dias nos itens que puderem ser transferidos de outra usina | Até 5 dias nos itens do núcleo, nas usinas BRM | Mensal; almoxarifados e Logística |
| **Giro de estoque** | 3,3 vezes por ano (cobertura de 3,6 meses); rolamentos, 1,2 vez | 3,9 vezes por ano | 3,9 vezes por ano | Mensal; Planejamento de Materiais |

*Custo total: a taxa de 17,5% ao ano é a do cenário esperado (custo de oportunidade mais perdas); as reduções são os saldos da Tabela 2.3, que já descontam o investimento. Disponibilidade: risco alto pela simulação da seção 1.4 (Tabela 1.19), que ainda não considera pedidos em aberto nem a classificação VED. Prazo: Tabela 2.8. Giro: consumo de nov/2025 a out/2026 (R$ 65,4 mi) dividido pelo estoque de hoje (R$ 19,79 mi) e pelo estoque depois da mudança (R$ 16,77 mi na A0+ e R$ 16,60 mi na A4, Tabela 1.4). Por grupo, o giro atual é de 4,3 vezes em pneus, 2,6 em filtros, 4,8 em lubrificantes e 1,2 em rolamentos (Tabela 3 da comparação dos modelos, Sprint 2). O giro usa o consumo dos últimos 12 meses, e não o da safra 25/26, para poder ser medido mês a mês.*

Dois indicadores ainda não podem ser medidos com os dados de hoje. O custo total precisa do custo atual dos almoxarifados e do frete, e a disponibilidade medida por requisições precisa do registro de paradas e da classificação VED. Por isso, a linha de base completa deve ser fechada no mês 0, antes de começar a otimização. Sem ela, não há como comprovar o ganho da etapa 1 nem justificar a etapa 2.

### 2.5.3. Pontos de decisão

Os indicadores só são úteis se cada resultado levar a uma ação. A Tabela 2.24 mostra o que fazer quando eles se afastam do esperado.

**Tabela 2.24 – O que fazer conforme o resultado dos indicadores**

| Sinal | Quando verificar | Ação |
| --- | --- | --- |
| Custo das paradas e compras emergenciais nas usinas BRM acima de cerca de R$ 57 mil por ano | Mês 12 | Seguir para a etapa 2, com a formalização do núcleo na UMV |
| Custo das paradas abaixo desse valor | Mês 12 | Manter só a otimização e repetir a avaliação depois de mais uma safra |
| Capital liberado abaixo de 60% do estimado (R$ 3,02 mi no esperado) | Mês 6 e mês 12 | Rever o plano de venda dos itens parados e conferir se o piloto já havia capturado parte do ganho |
| Giro voltando a cair, ou máximos acima de seis meses de consumo (hoje, 42% dos máximos) | Antes de cada safra e de cada entressafra | Revisar mínimos e máximos antes do período seguinte |
| Disponibilidade dos essenciais ou prazo de atendimento piorando em alguma usina | Mensal | Verificar se a usina perdeu estoque necessário na otimização e recompor a reserva dos itens vitais |
| Risco alto ou prazo de atendimento da própria UMV piorando depois do núcleo (hoje, 93 combinações; 74 esperadas com o núcleo) | Mensal, a partir da etapa 2 | Separar o estoque do núcleo do estoque próprio da UMV e rever a lista de itens do núcleo |
| Parecer fiscal que permita estrutura neutra entre CNPJs, ou CBS e IBS com crédito amplo para material de uso e consumo | Quando ocorrer | Reabrir a comparação do CD (etapa 3), com os dados reais de paradas, frete e custo da rede |

*O limite de 60% do capital liberado corresponde ao que a otimização libera quando as transferências ficam restritas às usinas BRM (seção 2.1.5). Abaixo dele, nem a restrição fiscal explica a diferença, e o plano de venda ou a linha de base precisam ser revistos.*

---

## 2.6. Fontes

**Documentos do projeto:** AGROTECH INTELI. Análise final de viabilidade (comparação final, economia, payback e atendimento às unidades); Planilha de viabilidade e apoio à decisão; Necessidades de materiais MRO; Mapeamento dos fornecedores prioritários; Abastecimento atual e seus custos; Organização dos dados e alternativas do estudo; Comparação dos modelos de abastecimento; Comparação de regiões para o CD; Estimativa do investimento e dos custos de funcionamento; Estimativa de benefícios e impactos; Planilha e conclusão inicial de viabilidade. São Paulo, nov.–dez. 2026.

AGROTECH INTELI. **Comparação final das alternativas e atendimento**: planilha de apoio (Comparacao_Final_Atendimento.xlsx). São Paulo, dez. 2026.

AGROTECH INTELI. **Planilha de viabilidade do CD MRO**: aba 4_Regioes_Decisao (Planilha_Viabilidade_CD_MRO_Atvos.xlsx). São Paulo, dez. 2026.

AGROTECH INTELI; ATVOS. **Termo de abertura do projeto e documento de entregáveis**. São Paulo, 2026. Documento interno.

ATVOS. **Base de planejamento de materiais**: abas Base_Consumo e Base_Estoque_Atual. [*S. l.*]: Atvos, 2026. Documento interno, recebido em 9 nov. 2026.

ATVOS. **Planejamento de materiais**: aba Consolidado. [*S. l.*]: Atvos, 2026. Documento interno, versões recebidas em 11 nov. 2026 e 17 nov. 2026.

ATVOS. **Estoque compartilhado**: projeto Polo Norte. [*S. l.*]: Atvos, 2026. Apresentação interna (8 slides), recebida em 9 nov. 2026.

ATVOS. **Reunião de alinhamento do projeto**. [*S. l.*], nov. 2026. Transcrição interna da equipe.

BRASIL. Agência Nacional de Transportes Terrestres (ANTT). **Pisos mínimos de frete rodoviário de cargas** (carga geral). Brasília, 2026.

SIMCHI-LEVI, D.; KAMINSKY, P.; SIMCHI-LEVI, E. **Cadeia de suprimentos**: projeto e gestão. 3. ed. Porto Alegre: Bookman, 2010.

TEREOS. **Tereos e BP Bunge realizam operação inédita que dá nova destinação a materiais da indústria**. São Paulo, 27 abr. 2022.
