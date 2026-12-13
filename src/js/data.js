/** Dados transcritos das análises finais do projeto. Ver src/README.md. */
(function(root){'use strict';root.AtvosApp=root.AtvosApp||{};root.AtvosApp.data={
  "MODEL_METADATA": {
    "referenceDate": "Dezembro de 2026",
    "baseInventoryK": 19790,
    "baseConsumptionK": 58370,
    "operationalInventoryK": 19790,
    "operationalConsumptionK": 58370
  },
  "SCENARIO_PRESETS": {
    "desfavoravel": {
      "id": "desfavoravel",
      "label": "Desfavorável",
      "description": "Hipóteses da equipe, Tabela 2.4 da análise de cenários, quatro grupos. Custos e benefícios sujeitos a validação.",
      "multipliers": {
        "stockReduction": 1,
        "purchasingGain": 1,
        "freightCost": 1,
        "capexFactor": 1,
        "taxFactor": 0,
        "economicRate": 0.15
      }
    },
    "esperado": {
      "id": "esperado",
      "label": "Esperado",
      "description": "Hipóteses da equipe, Tabela 2.4 da análise de cenários, quatro grupos. Custos e benefícios sujeitos a validação.",
      "multipliers": {
        "stockReduction": 1,
        "purchasingGain": 1,
        "freightCost": 1,
        "capexFactor": 1,
        "taxFactor": 0,
        "economicRate": 0.175
      }
    },
    "favoravel": {
      "id": "favoravel",
      "label": "Favorável",
      "description": "Hipóteses da equipe, Tabela 2.4 da análise de cenários, quatro grupos. Custos e benefícios sujeitos a validação.",
      "multipliers": {
        "stockReduction": 1,
        "purchasingGain": 1,
        "freightCost": 1,
        "capexFactor": 1,
        "taxFactor": 0,
        "economicRate": 0.2
      }
    }
  },
  "FINANCIAL_DEFAULTS": {
    "horizonYears": 5,
    "waccRate": 0.135,
    "year1Ramp": 1,
    "contingencyRate": 0.15
  },
  "ALTERNATIVES_BASE": [
    {
      "id": "ATUAL",
      "code": "Atual",
      "name": "Operação Atual",
      "shortName": "Operação Atual",
      "tagline": "8 almoxarifados locais",
      "color": "#64748B",
      "isBaseline": true,
      "capitalReleasedK": 0,
      "purchasingGainK": 0,
      "inboundFreightReliefK": 0,
      "teamCostK": 0,
      "occupancyCostK": 0,
      "outboundFreightK": 0,
      "taxImpactK": 0,
      "capexSpaceK": 0,
      "capexEquipmentK": 0,
      "capexSystemsK": 0,
      "capexTransitionK": 0,
      "workingCapitalK": 0,
      "highRiskTotal": 569,
      "highRiskByGroup": {
        "pneus": 67,
        "filtros": 179,
        "lubrificantes": 119,
        "rolamentos": 204
      },
      "waitDays": 25
    },
    {
      "id": "OTIMIZADA",
      "code": "Otimizada",
      "name": "Otimização Interna (sem CD)",
      "shortName": "Otimização Interna",
      "tagline": "Sem CD · rebalanceamento local",
      "color": "#047857",
      "isBaseline": false,
      "capitalReleasedK": 3024,
      "purchasingGainK": 0,
      "inboundFreightReliefK": 0,
      "teamCostK": 0,
      "occupancyCostK": 0,
      "outboundFreightK": 100,
      "taxImpactK": 0,
      "capexSpaceK": 0,
      "capexEquipmentK": 0,
      "capexSystemsK": 0,
      "capexTransitionK": 50.00000000000001,
      "workingCapitalK": 0,
      "highRiskTotal": 499,
      "highRiskByGroup": {
        "pneus": 62,
        "filtros": 157,
        "lubrificantes": 105,
        "rolamentos": 175
      },
      "waitDays": 5,
      "scenarios": {
        "esperado": {
          "capitalReleasedK": 3024,
          "purchasingGainK": 0,
          "inboundFreightReliefK": 0,
          "teamCostK": 0,
          "occupancyCostK": 0,
          "outboundFreightK": 100,
          "investmentK": 57.5
        },
        "favoravel": {
          "capitalReleasedK": 3672,
          "purchasingGainK": 0,
          "inboundFreightReliefK": 0,
          "teamCostK": 0,
          "occupancyCostK": 0,
          "outboundFreightK": 60,
          "investmentK": 57.5
        },
        "desfavoravel": {
          "capitalReleasedK": 2160,
          "purchasingGainK": 0,
          "inboundFreightReliefK": 0,
          "teamCostK": 0,
          "occupancyCostK": 0,
          "outboundFreightK": 150,
          "investmentK": 57.5
        }
      },
      "investmentK": 57.5
    },
    {
      "id": "POLO_NORTE",
      "code": "A4 Polo Norte",
      "name": "Otimizado + núcleo no Polo Norte",
      "shortName": "Núcleo no Polo Norte",
      "tagline": "Rolamentos na UMV; otimização nas oito usinas",
      "color": "#FF8100",
      "isBaseline": false,
      "capitalReleasedK": 3191.8,
      "purchasingGainK": 0,
      "inboundFreightReliefK": 0,
      "teamCostK": 43.6,
      "occupancyCostK": 0,
      "outboundFreightK": 100,
      "taxImpactK": 0,
      "capexSpaceK": 0,
      "capexEquipmentK": 0,
      "capexSystemsK": 0,
      "capexTransitionK": 178,
      "workingCapitalK": 0,
      "highRiskTotal": 477,
      "highRiskByGroup": {
        "pneus": 62,
        "filtros": 157,
        "lubrificantes": 105,
        "rolamentos": 153
      },
      "waitDays": 5,
      "scenarios": {
        "esperado": {
          "capitalReleasedK": 3191.8,
          "purchasingGainK": 0,
          "inboundFreightReliefK": 0,
          "teamCostK": 43.6,
          "occupancyCostK": 0,
          "outboundFreightK": 100,
          "investmentK": 204.7
        },
        "favoravel": {
          "capitalReleasedK": 3957,
          "purchasingGainK": 0,
          "inboundFreightReliefK": 0,
          "teamCostK": 41.1,
          "occupancyCostK": 0,
          "outboundFreightK": 60,
          "investmentK": 204.7
        },
        "desfavoravel": {
          "capitalReleasedK": 2214,
          "purchasingGainK": 0,
          "inboundFreightReliefK": 0,
          "teamCostK": 46.2,
          "occupancyCostK": 0,
          "outboundFreightK": 312.7,
          "investmentK": 204.7
        }
      },
      "investmentK": 204.7
    },
    {
      "id": "HIBRIDO",
      "code": "Híbrido",
      "name": "Modelo Híbrido",
      "shortName": "Modelo Híbrido",
      "tagline": "Esporádicos no CD · contínuos locais",
      "color": "#3F5B70",
      "isBaseline": false,
      "capitalReleasedK": 3638.4,
      "purchasingGainK": 473.5,
      "inboundFreightReliefK": 31.6,
      "teamCostK": 460,
      "occupancyCostK": 0,
      "outboundFreightK": 720,
      "taxImpactK": 837.25,
      "capexSpaceK": 0,
      "capexEquipmentK": 0,
      "capexSystemsK": 0,
      "capexTransitionK": 440.00000000000006,
      "workingCapitalK": 0,
      "highRiskTotal": 398,
      "highRiskByGroup": {
        "pneus": 62,
        "filtros": 157,
        "lubrificantes": 105,
        "rolamentos": 74
      },
      "waitDays": 5,
      "scenarios": {
        "esperado": {
          "capitalReleasedK": 3638.4,
          "purchasingGainK": 473.5,
          "inboundFreightReliefK": 31.6,
          "teamCostK": 460,
          "occupancyCostK": 0,
          "outboundFreightK": 720,
          "investmentK": 506
        },
        "favoravel": {
          "capitalReleasedK": 4699.4,
          "purchasingGainK": 1125.9,
          "inboundFreightReliefK": 63.2,
          "teamCostK": 310,
          "occupancyCostK": 0,
          "outboundFreightK": 170,
          "investmentK": 398
        },
        "desfavoravel": {
          "capitalReleasedK": 2370,
          "purchasingGainK": 105.1,
          "inboundFreightReliefK": 0,
          "teamCostK": 660,
          "occupancyCostK": 0,
          "outboundFreightK": 1910,
          "investmentK": 651
        }
      },
      "investmentK": 506
    },
    {
      "id": "CENTRALIZADO",
      "code": "Centralizado",
      "name": "CD Centralizado",
      "shortName": "CD Centralizado",
      "tagline": "CD único para todas as 8 unidades",
      "color": "#DC2626",
      "isBaseline": false,
      "capitalReleasedK": 4641.6,
      "purchasingGainK": 591.8,
      "inboundFreightReliefK": 291.9,
      "teamCostK": 940,
      "occupancyCostK": 0,
      "outboundFreightK": 1930,
      "taxImpactK": 7522.5,
      "capexSpaceK": 0,
      "capexEquipmentK": 0,
      "capexSystemsK": 0,
      "capexTransitionK": 1000.0000000000001,
      "workingCapitalK": 0,
      "highRiskTotal": 290,
      "highRiskByGroup": {
        "pneus": 44,
        "filtros": 72,
        "lubrificantes": 100,
        "rolamentos": 74
      },
      "waitDays": 5,
      "scenarios": {
        "esperado": {
          "capitalReleasedK": 4641.6,
          "purchasingGainK": 591.8,
          "inboundFreightReliefK": 291.9,
          "teamCostK": 940,
          "occupancyCostK": 0,
          "outboundFreightK": 1930,
          "investmentK": 1150
        },
        "favoravel": {
          "capitalReleasedK": 5692.2,
          "purchasingGainK": 1251.1,
          "inboundFreightReliefK": 583.7,
          "teamCostK": 650,
          "occupancyCostK": 0,
          "outboundFreightK": 510,
          "investmentK": 920
        },
        "desfavoravel": {
          "capitalReleasedK": 3310.5,
          "purchasingGainK": 150.2,
          "inboundFreightReliefK": 0,
          "teamCostK": 1310,
          "occupancyCostK": 0,
          "outboundFreightK": 3826,
          "investmentK": 1380
        }
      },
      "investmentK": 1150
    },
    {
      "id": "COMPLETO",
      "code": "A3 Completo",
      "name": "Otimizado + híbrido completo",
      "shortName": "Otimizado + híbrido",
      "tagline": "Otimização + CD para oito unidades",
      "color": "#7C3AED",
      "isBaseline": false,
      "capitalReleasedK": 3638.4,
      "purchasingGainK": 473.5,
      "inboundFreightReliefK": 31.6,
      "teamCostK": 460,
      "occupancyCostK": 0,
      "outboundFreightK": 775,
      "taxImpactK": 837.25,
      "capexSpaceK": 0,
      "capexEquipmentK": 0,
      "capexSystemsK": 0,
      "capexTransitionK": 490.00000000000006,
      "workingCapitalK": 0,
      "highRiskTotal": 398,
      "highRiskByGroup": {
        "pneus": 62,
        "filtros": 157,
        "lubrificantes": 105,
        "rolamentos": 74
      },
      "waitDays": 5,
      "scenarios": {
        "esperado": {
          "capitalReleasedK": 3638.4,
          "purchasingGainK": 473.5,
          "inboundFreightReliefK": 31.6,
          "teamCostK": 460,
          "occupancyCostK": 0,
          "outboundFreightK": 775,
          "investmentK": 563.5
        },
        "favoravel": {
          "capitalReleasedK": 4699.4,
          "purchasingGainK": 1125.9,
          "inboundFreightReliefK": 63.2,
          "teamCostK": 310,
          "occupancyCostK": 0,
          "outboundFreightK": 203,
          "investmentK": 455.5
        },
        "desfavoravel": {
          "capitalReleasedK": 2370,
          "purchasingGainK": 105.1,
          "inboundFreightReliefK": 0,
          "teamCostK": 660,
          "occupancyCostK": 0,
          "outboundFreightK": 1992.5,
          "investmentK": 708.5
        }
      },
      "investmentK": 563.5
    }
  ],
  "ATVOS_PLANTS": [
    {
      "id": "UMV",
      "name": "Morro Vermelho",
      "city": "Mineiros",
      "uf": "GO",
      "lat": -17.569,
      "lon": -52.551,
      "cluster": "Polo Norte",
      "cnpjGroup": "Mesmo CNPJ (BRM)",
      "isBrm": true,
      "isPilotHub": true,
      "consumption4M": 6.82,
      "highRiskAtual": 93,
      "highRiskPoloNorte": 74,
      "distFromMineiros": 0
    },
    {
      "id": "UAE",
      "name": "Água Emendada",
      "city": "Perolândia",
      "uf": "GO",
      "lat": -17.529,
      "lon": -52.067,
      "cluster": "Polo Norte",
      "cnpjGroup": "Mesmo CNPJ (BRM)",
      "isBrm": true,
      "isPilotHub": false,
      "consumption4M": 3.24,
      "highRiskAtual": 50,
      "highRiskPoloNorte": 43,
      "distFromMineiros": 138
    },
    {
      "id": "UAT",
      "name": "Alto Taquari",
      "city": "Alto Taquari",
      "uf": "MT",
      "lat": -17.826,
      "lon": -53.282,
      "cluster": "Polo Norte",
      "cnpjGroup": "Mesmo CNPJ (BRM)",
      "isBrm": true,
      "isPilotHub": false,
      "consumption4M": 4.63,
      "highRiskAtual": 60,
      "highRiskPoloNorte": 48,
      "distFromMineiros": 105
    },
    {
      "id": "UCR",
      "name": "Costa Rica",
      "city": "Costa Rica",
      "uf": "MS",
      "lat": -18.544,
      "lon": -53.129,
      "cluster": "Polo Norte",
      "cnpjGroup": "Mesmo CNPJ (BRM)",
      "isBrm": true,
      "isPilotHub": false,
      "consumption4M": 8.28,
      "highRiskAtual": 68,
      "highRiskPoloNorte": 48,
      "distFromMineiros": 124
    },
    {
      "id": "URC",
      "name": "Rio Claro",
      "city": "Caçu",
      "uf": "GO",
      "lat": -18.556,
      "lon": -51.131,
      "cluster": "Polo Norte",
      "cnpjGroup": "CNPJ Próprio",
      "isBrm": false,
      "isPilotHub": false,
      "consumption4M": 7.89,
      "highRiskAtual": 84,
      "highRiskPoloNorte": 73,
      "distFromMineiros": null
    },
    {
      "id": "USL",
      "name": "Santa Luzia",
      "city": "Nova Alvorada do Sul",
      "uf": "MS",
      "lat": -21.466,
      "lon": -54.383,
      "cluster": "Cluster Sul",
      "cnpjGroup": "CNPJ Próprio",
      "isBrm": false,
      "isPilotHub": false,
      "consumption4M": 11.98,
      "highRiskAtual": 71,
      "highRiskPoloNorte": 63,
      "distFromMineiros": null
    },
    {
      "id": "UEL",
      "name": "Eldorado",
      "city": "Rio Brilhante",
      "uf": "MS",
      "lat": -21.802,
      "lon": -54.546,
      "cluster": "Cluster Sul",
      "cnpjGroup": "CNPJ Próprio",
      "isBrm": false,
      "isPilotHub": false,
      "consumption4M": 6.81,
      "highRiskAtual": 82,
      "highRiskPoloNorte": 70,
      "distFromMineiros": null
    },
    {
      "id": "UCP",
      "name": "Conquista do Pontal",
      "city": "Mirante do Paranapanema",
      "uf": "SP",
      "lat": -22.292,
      "lon": -51.906,
      "cluster": "Oeste Paulista",
      "cnpjGroup": "CNPJ Próprio",
      "isBrm": false,
      "isPilotHub": false,
      "consumption4M": 8.72,
      "highRiskAtual": 61,
      "highRiskPoloNorte": 58,
      "distFromMineiros": null
    }
  ],
  "MAP_HUBS_AND_SUPPLIERS": [
    {
      "id": "HUB_CHAPADAO",
      "name": "Chapadão do Sul",
      "uf": "MS",
      "lat": -18.794,
      "lon": -52.623,
      "type": "candidate",
      "role": "Referência geométrica para CD único (307 km de distância média)."
    },
    {
      "id": "SUP_SP",
      "name": "Grande SP",
      "uf": "SP",
      "lat": -23.55,
      "lon": -46.633,
      "type": "supplier",
      "role": "Polo de fornecedores mapeado no estudo. Participação nas compras a validar."
    },
    {
      "id": "SUP_MG",
      "name": "Contagem / BH",
      "uf": "MG",
      "lat": -19.932,
      "lon": -44.054,
      "type": "supplier",
      "role": "Polo de fornecedores mapeado no estudo. Participação nas compras a validar."
    }
  ],
  "REGIONS_DATA": [],
  "MRO_GROUPS": [
    {
      "id": "pneus",
      "label": "Pneus",
      "modelFit": "Local + carga SP"
    },
    {
      "id": "filtros",
      "label": "Filtros",
      "modelFit": "Consignado local"
    },
    {
      "id": "lubrificantes",
      "label": "Lubrificantes",
      "modelFit": "Local + contrato"
    },
    {
      "id": "rolamentos",
      "label": "Rolamentos",
      "modelFit": "CD compartilhado"
    }
  ],
  "STUDY_SOURCES": [
    {
      "topic": "Base financeira (quatro grupos)",
      "value": "Estoque R$ 19,79 mi; consumo R$ 58,37 mi/ano",
      "status": "documentado",
      "source": "Comparação final, Tabela 1.12; Cenários, Tabelas 2.2–2.4; bases Atvos de 09 e 11/11/2026",
      "nextStep": "Confirmar lista oficial de códigos e recorte"
    },
    {
      "topic": "Atendimento (quatro grupos)",
      "value": "569 / 499 / 290 / 398 / 477 combinações de risco alto",
      "status": "documentado",
      "source": "Comparação final, Tabelas 1.16 e 1.18 (08/12/2026)",
      "nextStep": "Validar criticidade VED e pedidos em aberto"
    },
    {
      "topic": "Custos, investimento e capital liberado",
      "value": "Tabela 2.4, valores arredondados em R$ mil",
      "status": "estimativa",
      "source": "Cenários e recomendação final, dezembro/2026",
      "nextStep": "Obter cotações, tarifas contratadas e cronograma"
    },
    {
      "topic": "Caixa e custo de oportunidade",
      "value": "Perdas 4%; oportunidade 13,5% no esperado",
      "status": "estimativa",
      "source": "Análise final, Tabelas 1.1–1.4",
      "nextStep": "Validar perdas e taxa com Finanças"
    },
    {
      "topic": "Tributos e capital de giro",
      "value": "Excluídos do caso-base; zero é hipótese, sem validação",
      "status": "pendente",
      "source": "Análise final, Tabela 1.4; cenários, Tabela 2.7",
      "nextStep": "Parecer fiscal e necessidade de giro; testar empilhamento separado"
    },
    {
      "topic": "Regiões e distâncias",
      "value": "UMV: UAE 138 km, UCR 124 km, UAT 105 km",
      "status": "documentado",
      "source": "Comparação final, Tabela 1.17; apresentação do piloto",
      "nextStep": "Validar rotas e SLA; ranking suspenso sem cotações"
    }
  ]
}; })(typeof window==='undefined'?globalThis:window);
