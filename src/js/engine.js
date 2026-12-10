/**
 * Motor financeiro — cálculo de economia anual, fluxo acumulado, payback,
 * sensibilidade e avaliação ponderada das regiões.
 */
(function (root) {
  'use strict';
  const D = root.AtvosApp.data;

  function capitalRecoveryFactor(rate, years) {
    if (years <= 0) return 0;
    if (rate <= 0) return 1 / years;
    const pow = Math.pow(1 + rate, years);
    return (rate * pow) / (pow - 1);
  }

  function evaluateAlternative(alt, params) {
    alt = Object.assign({}, alt, alt.scenarios && alt.scenarios[params.scenarioId || 'esperado']);
    if (alt.investmentK != null) alt.capexTransitionK = alt.investmentK / (1 + D.FINANCIAL_DEFAULTS.contingencyRate);
    const horizon = params.horizonYears || D.FINANCIAL_DEFAULTS.horizonYears;
    const wacc = params.waccRate != null ? params.waccRate : D.FINANCIAL_DEFAULTS.waccRate;
    const year1Ramp = params.year1Ramp != null ? params.year1Ramp : D.FINANCIAL_DEFAULTS.year1Ramp;
    const contingencyRate = D.FINANCIAL_DEFAULTS.contingencyRate;

    if (alt.isBaseline) {
      return Object.assign({}, alt, {
        capitalReleasedK: 0,
        stockEconomyK: 0,
        purchasingGainK: 0,
        inboundFreightReliefK: 0,
        totalBenefitsK: 0,
        teamCostK: 0,
        occupancyCostK: 0,
        outboundFreightK: 0,
        totalOpexK: 0,
        taxImpactK: 0,
        balanceAfterTaxK: 0,
        capexSpaceK: 0,
        capexEquipmentK: 0,
        capexSystemsK: 0,
        capexTransitionK: 0,
        contingencyK: 0,
        workingCapitalK: 0,
        totalInitialOutlayK: 0,
        caeK: 0,
        balanceWithCaeK: 0,
        cumulativeFlowsK: Array.from({ length: horizon + 1 }, () => 0),
        discountedCumulativeK: Array.from({ length: horizon + 1 }, () => 0),
        npvK: 0,
        simplePaybackYears: null,
        discountedPaybackYears: null,
        paybackLabel: '—',
        verdict: 'Referência',
        verdictTone: 'neutral',
      });
    }

    const capitalReleasedK = alt.capitalReleasedK * params.stockMultiplier;
    const stockEconomyK = capitalReleasedK * params.economicRate;
    const purchasingGainK = alt.purchasingGainK * params.purchasingMultiplier;
    const inboundFreightReliefK = alt.inboundFreightReliefK;
    const totalBenefitsK = stockEconomyK + purchasingGainK + inboundFreightReliefK;

    const teamCostK = alt.teamCostK;
    const occupancyCostK = alt.occupancyCostK;
    const outboundFreightK = alt.outboundFreightK * params.freightMultiplier;
    const totalOpexK = teamCostK + occupancyCostK + outboundFreightK;
    const taxImpactK = alt.taxImpactK * params.taxMultiplier;
    const balanceAfterTaxK = totalBenefitsK - totalOpexK - taxImpactK;

    const capexSpaceK = alt.capexSpaceK * params.capexMultiplier;
    const capexEquipmentK = alt.capexEquipmentK * params.capexMultiplier;
    const capexSystemsK = alt.capexSystemsK * params.capexMultiplier;
    const capexTransitionK = alt.capexTransitionK * params.capexMultiplier;
    const capexBaseK = capexSpaceK + capexEquipmentK + capexSystemsK + capexTransitionK;
    const contingencyK = capexBaseK * contingencyRate;
    const implantationTotalK = capexBaseK + contingencyK;
    const workingCapitalK = alt.workingCapitalK;
    const totalInitialOutlayK = implantationTotalK + workingCapitalK;

    const caeK = implantationTotalK * capitalRecoveryFactor(wacc, horizon);
    const balanceWithCaeK = balanceAfterTaxK - caeK;

    const lossRate = params.lossRate != null ? params.lossRate : ({favoravel:0.05,desfavoravel:0.03}[params.scenarioId] || 0.04);
    const lossSavingsK = capitalReleasedK * lossRate;
    const cashRecurringK = lossSavingsK + purchasingGainK + inboundFreightReliefK - totalOpexK - taxImpactK;
    // Liberação linear em 12 meses. Custo de oportunidade fica fora do caixa.
    const fixedCashK = cashRecurringK - lossSavingsK;
    const monthlyFlowsK = [-totalInitialOutlayK];
    for (let m=1;m<=horizon*12;m++) monthlyFlowsK.push((fixedCashK + lossSavingsK * Math.min(m/12,1))/12);
    const monthlyDiscount = Math.pow(1+wacc,1/12)-1;
    function crossing(discounted) {
      let acc=monthlyFlowsK[0];
      for(let m=1;m<monthlyFlowsK.length;m++){
        const f=monthlyFlowsK[m]/Math.pow(1+monthlyDiscount,discounted?m:0);
        const before=acc; acc+=f;
        if(acc>=0 && before<0) return ((m-1)+(-before)/f)/12;
      }
      return null;
    }
    const annualFlowsK = [-totalInitialOutlayK];
    for (let y = 1; y <= horizon; y += 1) {
      annualFlowsK.push(monthlyFlowsK.slice((y-1)*12+1,y*12+1).reduce((a,b)=>a+b,0));
    }

    const cumulativeFlowsK = [];
    const discountedCumulativeK = [];
    let runCum = 0;
    let runDisc = 0;
    for (let y = 0; y <= horizon; y += 1) {
      runCum += annualFlowsK[y];
      cumulativeFlowsK.push(runCum);
      runDisc += y === 0 ? annualFlowsK[0] : monthlyFlowsK.slice((y-1)*12+1,y*12+1).reduce((sum,f,i)=>sum+f/Math.pow(1+wacc,((y-1)*12+i+1)/12),0);
      discountedCumulativeK.push(runDisc);
    }

    const simplePaybackYears = cashRecurringK > 0 ? crossing(false) : null;
    const discountedPaybackYears = cashRecurringK > 0 ? crossing(true) : null;
    const paybackLabel = totalInitialOutlayK<=0 ? 'Sem desembolso' : cashRecurringK<=0 ? 'Sem retorno operacional' : simplePaybackYears==null ? '> '+horizon+' anos' : Math.ceil(simplePaybackYears*12)+' meses';

    return Object.assign({}, alt, {
      capitalReleasedK,
      lossSavingsK,
      cashRecurringK,
      monthlyFlowsK,
      stockEconomyK,
      purchasingGainK,
      inboundFreightReliefK,
      totalBenefitsK,
      teamCostK,
      occupancyCostK,
      outboundFreightK,
      totalOpexK,
      taxImpactK,
      balanceAfterTaxK,
      capexSpaceK,
      capexEquipmentK,
      capexSystemsK,
      capexTransitionK,
      contingencyK,
      workingCapitalK,
      totalInitialOutlayK,
      caeK,
      balanceWithCaeK,
      cumulativeFlowsK,
      discountedCumulativeK,
      npvK: monthlyFlowsK.reduce((sum,f,m)=>sum+f/Math.pow(1+wacc,m/12),0),
      simplePaybackYears,
      discountedPaybackYears,
      paybackLabel,
    });
  }

  function evaluateAllAlternatives(params) {
    const results = D.ALTERNATIVES_BASE.map((alt) => evaluateAlternative(alt, params));
    const otim = results.find((r) => r.id === 'OTIMIZADA');
    const otimBal = otim ? otim.balanceWithCaeK : 0;

    return results.map((r) => {
      let verdict = 'Referência';
      let verdictTone = 'neutral';
      if (!r.isBaseline) {
        if (r.id === 'OTIMIZADA') {
          verdict = r.balanceWithCaeK > 0 ? 'Saldo econômico positivo' : 'Atenção';
          verdictTone = r.balanceWithCaeK > 0 ? 'green' : 'amber';
        } else if (r.balanceWithCaeK > 0 && r.balanceWithCaeK >= otimBal) {
          verdict = 'Melhor saldo estimado';
          verdictTone = 'green';
        } else if (r.balanceWithCaeK > 0) {
          verdict = 'Abaixo da otimização';
          verdictTone = 'amber';
        } else {
          verdict = 'Inviável';
          verdictTone = 'red';
        }
      }
      return Object.assign({}, r, { verdict, verdictTone });
    });
  }

  function evaluateScenariosComparison(baseParams) {
    const out = {};
    Object.values(D.SCENARIO_PRESETS).forEach((preset) => {
      out[preset.id] = evaluateAllAlternatives(
        Object.assign({}, baseParams, {
          scenarioId: preset.id,
          stockMultiplier: preset.multipliers.stockReduction,
          purchasingMultiplier: preset.multipliers.purchasingGain,
          freightMultiplier: preset.multipliers.freightCost,
          capexMultiplier: preset.multipliers.capexFactor,
          taxMultiplier: preset.multipliers.taxFactor,
          economicRate: preset.multipliers.economicRate,
        })
      );
    });
    return out;
  }

  function computeTornadoSensitivity(targetId, currentParams) {
    const targetAlt = D.ALTERNATIVES_BASE.find((a) => a.id === targetId) || D.ALTERNATIVES_BASE[2];
    const baseValue = evaluateAlternative(targetAlt, currentParams).balanceAfterTaxK;

    const drivers = [
      {
        id: 'freight',
        label: 'Frete de distribuição',
        low: Object.assign({}, currentParams, { freightMultiplier: currentParams.freightMultiplier * 1.45 }),
        high: Object.assign({}, currentParams, { freightMultiplier: currentParams.freightMultiplier * 0.70 }),
      },
      {
        id: 'stock',
        label: 'Redução de estoque',
        low: Object.assign({}, currentParams, { stockMultiplier: currentParams.stockMultiplier * 0.70 }),
        high: Object.assign({}, currentParams, { stockMultiplier: currentParams.stockMultiplier * 1.25 }),
      },
      {
        id: 'purchasing',
        label: 'Ganhos em compras',
        low: Object.assign({}, currentParams, { purchasingMultiplier: currentParams.purchasingMultiplier * 0.35 }),
        high: Object.assign({}, currentParams, { purchasingMultiplier: currentParams.purchasingMultiplier * 1.85 }),
      },
      {
        id: 'econRate',
        label: 'Custo do estoque',
        low: Object.assign({}, currentParams, { economicRate: 0.15 }),
        high: Object.assign({}, currentParams, { economicRate: 0.20 }),
      },
      {
        id: 'tax',
        label: targetId === 'POLO_NORTE' ? 'Risco tributário' : 'Impostos (CNPJs)',
        low: Object.assign({}, currentParams, { taxMultiplier: Math.max(2.2, currentParams.taxMultiplier * 2.2) }),
        high: Object.assign({}, currentParams, { taxMultiplier: 0 }),
      },
    ];

    return drivers
      .map((d) => {
        const lowVal = d.customLowDelta != null ? baseValue + d.customLowDelta : evaluateAlternative(targetAlt, d.low).balanceAfterTaxK;
        const highVal = evaluateAlternative(targetAlt, d.high).balanceAfterTaxK;
        return {
          id: d.id,
          label: d.label,
          baseValue,
          lowVal: Math.min(lowVal, highVal),
          highVal: Math.max(lowVal, highVal),
          spread: Math.abs(highVal - lowVal),
        };
      })
      .sort((a, b) => b.spread - a.spread);
  }

  function evaluateRegions(weights) {
    const minCost = Math.min.apply(null, D.REGIONS_DATA.map((r) => r.totalAnnualCostK));
    const scored = D.REGIONS_DATA.map((r) => {
      const costScore = (5 * minCost) / r.totalAnnualCostK;
      const weightedScore =
        costScore * (weights.cost / 100) +
        r.accessScore * (weights.access / 100) +
        r.serviceScore * (weights.service / 100);
      return Object.assign({}, r, { costScore, weightedScore });
    });
    const sortedIds = scored.slice().sort((a, b) => b.weightedScore - a.weightedScore).map((r) => r.id);
    return scored.map((r) => Object.assign({}, r, { rank: sortedIds.indexOf(r.id) + 1 }));
  }

  function fmtBRLK(valueK, opts) {
    const o = opts || {};
    if (valueK == null || Number.isNaN(valueK)) return '—';
    const sign = valueK > 0.001 ? (o.showSign ? '+' : '') : valueK < -0.001 ? '−' : '';
    const abs = Math.abs(valueK);
    if (abs >= 1000) {
      return `${sign}R$ ${(abs / 1000).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} mi`;
    }
    const dec = o.decimals || 0;
    return `${sign}R$ ${abs.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec })} mil`;
  }

  function fmtPct(val, decimals) {
    const dec = decimals == null ? 1 : decimals;
    return `${(val * 100).toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec })}%`;
  }

  root.AtvosApp.engine = {
    evaluateAlternative,
    evaluateAllAlternatives,
    evaluateScenariosComparison,
    computeTornadoSensitivity,
    evaluateRegions,
    fmtBRLK,
    fmtPct,
  };
})(window);
