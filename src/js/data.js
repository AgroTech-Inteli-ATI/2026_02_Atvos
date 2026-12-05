/**
 * Base de dados — Estudo de Viabilidade do Centro de Distribuição de Materiais MRO (Atvos)
 *
 * COMO ATUALIZAR COM OS DADOS DEFINITIVOS:
 * 1. Altere os valores numéricos em ALTERNATIVES_BASE e REGIONS_DATA.
 * 2. Atualize a tabela STUDY_SOURCES conforme as confirmações da Atvos.
 */
(function (root) {
  'use strict';
  root.AtvosApp = root.AtvosApp || {};

  const MODEL_METADATA = {
    referenceDate: 'Novembro de 2026',
    baseInventoryK: 23960,
    baseConsumptionK: 72350,
  };

  const SCENARIO_PRESETS = {
    desfavoravel: {
      id: 'desfavoravel',
      label: 'Conservador',
      description:
        'Frete mais elevado (+45%), menor redução de estoques, descontos de compra limitados e maior custo tributário entre unidades.',
      multipliers: {
        stockReduction: 0.70,
        purchasingGain: 0.35,
        freightCost: 1.45,
        capexFactor: 1.25,
        taxFactor: 2.20,
        economicRate: 0.15,
      },
    },
    esperado: {
      id: 'esperado',
      label: 'Esperado',
      description:
        'Premissas centrais do estudo com custos logísticos de referência e redução realista dos estoques redundantes.',
      multipliers: {
        stockReduction: 1.0,
        purchasingGain: 1.0,
        freightCost: 1.0,
        capexFactor: 1.0,
        taxFactor: 1.0,
        economicRate: 0.175,
      },
    },
    favoravel: {
      id: 'favoravel',
      label: 'Otimista',
      description:
        'Frete otimizado (−30%), maior consolidação de estoques e compras, investimento menor e neutralidade tributária.',
      multipliers: {
        stockReduction: 1.25,
        purchasingGain: 1.85,
        freightCost: 0.70,
        capexFactor: 0.85,
        taxFactor: 0.0,
        economicRate: 0.20,
      },
    },
  };

  const FINANCIAL_DEFAULTS = {
    horizonYears: 5,
    waccRate: 0.135,
    year1Ramp: 0.60,
    contingencyRate: 0.15,
  };

  const ALTERNATIVES_BASE = [
    {
      id: 'ATUAL',
      code: 'Atual',
      name: 'Operação Atual',
      shortName: 'Operação Atual',
      tagline: '8 almoxarifados locais',
      color: '#64748B',
      isBaseline: true,
      capitalReleasedK: 0,
      purchasingGainK: 0,
      inboundFreightReliefK: 0,
      teamCostK: 0,
      occupancyCostK: 0,
      outboundFreightK: 0,
      taxImpactK: 0,
      capexSpaceK: 0,
      capexEquipmentK: 0,
      capexSystemsK: 0,
      capexTransitionK: 0,
      workingCapitalK: 0,
      highRiskTotal: 712,
      highRiskByGroup: { pneus: 67, filtros: 179, lubrificantes: 119, rolamentos: 204 },
      waitDays: 25,
    },
    {
      id: 'OTIMIZADA',
      code: 'Otimizada',
      name: 'Otimização Interna (sem CD)',
      shortName: 'Otimização Interna',
      tagline: 'Sem CD · rebalanceamento local',
      color: '#047857',
      isBaseline: false,
      capitalReleasedK: 3450,
      purchasingGainK: 0,
      inboundFreightReliefK: 0,
      teamCostK: 0,
      occupancyCostK: 0,
      outboundFreightK: 100,
      taxImpactK: 15,
      capexSpaceK: 0,
      capexEquipmentK: 0,
      capexSystemsK: 0,
      capexTransitionK: 50,
      workingCapitalK: 25,
      highRiskTotal: 637,
      highRiskByGroup: { pneus: 62, filtros: 157, lubrificantes: 106, rolamentos: 174 },
      waitDays: 3.0,
    },
    {
      id: 'POLO_NORTE',
      code: 'Polo Norte + SP',
      name: 'CD Polo Norte + Consolidação SP',
      shortName: 'CD Polo Norte + SP',
      tagline: '4 unidades BRM + carga em Ribeirão Preto',
      color: '#FF8100',
      isBaseline: false,
      capitalReleasedK: 4180,
      purchasingGainK: 540,
      inboundFreightReliefK: 260,
      teamCostK: 145,
      occupancyCostK: 195,
      outboundFreightK: 465,
      taxImpactK: 0,
      capexSpaceK: 95,
      capexEquipmentK: 135,
      capexSystemsK: 85,
      capexTransitionK: 55,
      workingCapitalK: 95,
      highRiskTotal: 448,
      highRiskByGroup: { pneus: 56, filtros: 138, lubrificantes: 102, rolamentos: 76 },
      waitDays: 3.5,
    },
    {
      id: 'HIBRIDO',
      code: 'Híbrido',
      name: 'Modelo Híbrido',
      shortName: 'Modelo Híbrido',
      tagline: 'Esporádicos no CD · contínuos locais',
      color: '#3F5B70',
      isBaseline: false,
      capitalReleasedK: 4320,
      purchasingGainK: 620,
      inboundFreightReliefK: 60,
      teamCostK: 220,
      occupancyCostK: 240,
      outboundFreightK: 720,
      taxImpactK: 110,
      capexSpaceK: 120,
      capexEquipmentK: 160,
      capexSystemsK: 90,
      capexTransitionK: 70,
      workingCapitalK: 180,
      highRiskTotal: 486,
      highRiskByGroup: { pneus: 62, filtros: 157, lubrificantes: 106, rolamentos: 73 },
      waitDays: 5.0,
    },
    {
      id: 'CENTRALIZADO',
      code: 'Centralizado',
      name: 'CD Centralizado',
      shortName: 'CD Centralizado',
      tagline: 'CD único para todas as 8 unidades',
      color: '#DC2626',
      isBaseline: false,
      capitalReleasedK: 5430,
      purchasingGainK: 780,
      inboundFreightReliefK: 360,
      teamCostK: 440,
      occupancyCostK: 500,
      outboundFreightK: 1930,
      taxImpactK: 650,
      capexSpaceK: 300,
      capexEquipmentK: 400,
      capexSystemsK: 180,
      capexTransitionK: 120,
      workingCapitalK: 420,
      highRiskTotal: 366,
      highRiskByGroup: { pneus: 44, filtros: 72, lubrificantes: 100, rolamentos: 73 },
      waitDays: 5.0,
    },
  ];

  const ATVOS_PLANTS = [
    {
      id: 'UMV', name: 'Morro Vermelho', city: 'Mineiros', uf: 'GO',
      lat: -17.569, lon: -52.551, cluster: 'Polo Norte', cnpjGroup: 'Mesmo CNPJ (BRM)',
      isBrm: true, isPilotHub: true, consumption4M: 7.23, inventory4M: 1.99,
      highRiskAtual: 110, highRiskPoloNorte: 52, distFromMineiros: 0,
    },
    {
      id: 'UAE', name: 'Água Emendada', city: 'Perolândia', uf: 'GO',
      lat: -17.529, lon: -52.067, cluster: 'Polo Norte', cnpjGroup: 'Mesmo CNPJ (BRM)',
      isBrm: true, isPilotHub: false, consumption4M: 3.69, inventory4M: 1.50,
      highRiskAtual: 57, highRiskPoloNorte: 32, distFromMineiros: 71,
    },
    {
      id: 'UAT', name: 'Alto Taquari', city: 'Alto Taquari', uf: 'MT',
      lat: -17.826, lon: -53.282, cluster: 'Polo Norte', cnpjGroup: 'Mesmo CNPJ (BRM)',
      isBrm: true, isPilotHub: false, consumption4M: 4.61, inventory4M: 1.57,
      highRiskAtual: 71, highRiskPoloNorte: 38, distFromMineiros: 143,
    },
    {
      id: 'UCR', name: 'Costa Rica', city: 'Costa Rica', uf: 'MS',
      lat: -18.544, lon: -53.129, cluster: 'Polo Norte', cnpjGroup: 'Mesmo CNPJ (BRM)',
      isBrm: true, isPilotHub: false, consumption4M: 8.74, inventory4M: 2.30,
      highRiskAtual: 86, highRiskPoloNorte: 46, distFromMineiros: 172,
    },
    {
      id: 'URC', name: 'Rio Claro', city: 'Caçu', uf: 'GO',
      lat: -18.556, lon: -51.131, cluster: 'Polo Norte', cnpjGroup: 'CNPJ Próprio',
      isBrm: false, isPilotHub: false, consumption4M: 7.64, inventory4M: 2.31,
      highRiskAtual: 108, highRiskPoloNorte: 78, distFromMineiros: 222,
    },
    {
      id: 'USL', name: 'Santa Luzia', city: 'Nova Alvorada do Sul', uf: 'MS',
      lat: -21.466, lon: -54.383, cluster: 'Cluster Sul', cnpjGroup: 'CNPJ Próprio',
      isBrm: false, isPilotHub: false, consumption4M: 8.82, inventory4M: 3.04,
      highRiskAtual: 95, highRiskPoloNorte: 72, distFromMineiros: 605,
    },
    {
      id: 'UEL', name: 'Eldorado', city: 'Rio Brilhante', uf: 'MS',
      lat: -21.802, lon: -54.546, cluster: 'Cluster Sul', cnpjGroup: 'CNPJ Próprio',
      isBrm: false, isPilotHub: false, consumption4M: 6.88, inventory4M: 2.91,
      highRiskAtual: 98, highRiskPoloNorte: 69, distFromMineiros: 650,
    },
    {
      id: 'UCP', name: 'Conquista do Pontal', city: 'Mirante do Paranapanema', uf: 'SP',
      lat: -22.292, lon: -51.906, cluster: 'Oeste Paulista', cnpjGroup: 'CNPJ Próprio',
      isBrm: false, isPilotHub: false, consumption4M: 8.86, inventory4M: 2.36,
      highRiskAtual: 87, highRiskPoloNorte: 61, distFromMineiros: 747,
    },
  ];

  const MAP_HUBS_AND_SUPPLIERS = [
    {
      id: 'HUB_CHAPADAO', name: 'Chapadão do Sul', uf: 'MS', lat: -18.794, lon: -52.623,
      type: 'candidate', role: 'Referência geométrica para CD único (307 km de distância média).',
    },
    {
      id: 'HUB_RIBEIRAO', name: 'Ribeirão Preto', uf: 'SP', lat: -21.177, lon: -47.810,
      type: 'crossdock', role: 'Ponto de consolidação de cargas vindas de São Paulo (−69% recebimentos).',
    },
    {
      id: 'SUP_SP', name: 'Grande SP', uf: 'SP', lat: -23.550, lon: -46.633,
      type: 'supplier', role: 'Origem de 52% das compras identificadas (pneus, filtros e rolamentos).',
    },
    {
      id: 'SUP_MG', name: 'Contagem / BH', uf: 'MG', lat: -19.932, lon: -44.054,
      type: 'supplier', role: 'Origem de 32% das compras identificadas (lubrificantes e rolamentos).',
    },
  ];

  const REGIONS_DATA = [
    {
      id: 'mineiros', name: 'Mineiros / GO', comparable: true, worstLegKm: 172,
      totalAnnualCostK: 928, accessScore: 3.6, serviceScore: 4.5, fiscalPassed: true, slaPassed: true,
      note: 'Estrutura existente (UMV)',
    },
    {
      id: 'alto-taquari', name: 'Alto Taquari / MT', comparable: true, worstLegKm: 207,
      totalAnnualCostK: 1015, accessScore: 3.4, serviceScore: 4.1, fiscalPassed: true, slaPassed: true,
      note: 'Centralidade no Polo · requer galpão',
    },
    {
      id: 'costa-rica', name: 'Costa Rica / MS', comparable: true, worstLegKm: 238,
      totalAnnualCostK: 1082, accessScore: 3.2, serviceScore: 3.8, fiscalPassed: true, slaPassed: true,
      note: 'Maior trajeto até Perolândia',
    },
  ];

  const MRO_GROUPS = [
    { id: 'pneus', label: 'Pneus', modelFit: 'Local + carga SP' },
    { id: 'filtros', label: 'Filtros', modelFit: 'Consignado local' },
    { id: 'lubrificantes', label: 'Lubrificantes', modelFit: 'Local + contrato' },
    { id: 'rolamentos', label: 'Rolamentos', modelFit: 'CD compartilhado' },
  ];

  const STUDY_SOURCES = [
    {
      topic: 'Estoques e consumo (8 unidades)',
      value: 'R$ 23,96 mi estoque · R$ 72,35 mi/ano',
      status: 'confirmado',
      source: 'Base Atvos (nov/2026)',
      nextStep: 'Confirmar códigos de pneus',
    },
    {
      topic: 'Capital liberado em estoque',
      value: 'R$ 3,45 mi a R$ 5,43 mi',
      status: 'estimativa',
      source: 'Série 12 meses (nov/25–out/26)',
      nextStep: 'Validar prazo interno com Materiais',
    },
    {
      topic: 'Armazenagem e frete',
      value: 'R$ 28/m²/mês · piso ANTT 2026',
      status: 'estimativa',
      source: 'ANTT 2026 · pesquisa regional',
      nextStep: 'Substituir por tarifas contratadas',
    },
    {
      topic: 'Investimento inicial',
      value: 'R$ 83 mil a R$ 1,57 mi (+15% cont.)',
      status: 'estimativa',
      source: 'Imóvel locado + adequação',
      nextStep: 'Cotar obra, estantes e TI',
    },
    {
      topic: 'Tributos entre unidades',
      value: 'R$ 0 no Polo Norte · alto no CD único',
      status: 'estimativa',
      source: 'Estrutura de CNPJs informada',
      nextStep: 'Parecer formal do Fiscal',
    },
    {
      topic: 'Taxa de desconto e horizonte',
      value: '13,5% a.a. · 5 anos · 60% no Ano 1',
      status: 'estimativa',
      source: 'Referência preliminar do estudo',
      nextStep: 'Validar TMA e prazo com Finanças',
    },
  ];

  root.AtvosApp.data = {
    MODEL_METADATA,
    SCENARIO_PRESETS,
    FINANCIAL_DEFAULTS,
    ALTERNATIVES_BASE,
    ATVOS_PLANTS,
    MAP_HUBS_AND_SUPPLIERS,
    REGIONS_DATA,
    MRO_GROUPS,
    STUDY_SOURCES,
  };
})(window);
