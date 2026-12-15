/**
 * Motor financeiro — cálculo de saldo econômico (com e sem CAE), caixa recorrente,
 * 3 leituras de payback (operacional, com capital liberado e incremental vs A0+),
 * sensibilidade, breakeven de paradas e avaliação ponderada das regiões.
 */
(function (root) {
  'use strict';
  const D = root.AtvosApp.data;

  function getScope(scopeId) {
    return (D.SCOPES && D.SCOPES[scopeId]) || D.SCOPES[D.DEFAULT_SCOPE_ID];
  }

  function capitalRecoveryFactor(rate, years) {
    if (years <= 0) return 0;
    if (rate <= 0) return 1 / years;
    const pow = Math.pow(1 + rate, years);
    return (rate * pow) / (pow - 1);
  }

  function analyzeMonthlySeries(monthlyFlowsK, horizonYears, waccRate, discounted) {
    const monthlyDiscount = Math.pow(1 + waccRate, 1 / 12) - 1;
    let acc = monthlyFlowsK[0];
    let firstPositiveMonth = acc >= 0 ? 0 : null;
    let firstPositiveYears = acc >= 0 ? 0 : null;
    let turnsNegativeMonth = null;
    const annualCumulative = [acc];

    for (let m = 1; m < monthlyFlowsK.length; m += 1) {
      const f = discounted ? monthlyFlowsK[m] / Math.pow(1 + monthlyDiscount, m) : monthlyFlowsK[m];
      const before = acc;
      acc += f;
      if (firstPositiveMonth === null && acc >= 0 && before < 0) {
        firstPositiveMonth = m;
        firstPositiveYears = ((m - 1) + (-before) / f) / 12;
      } else if (firstPositiveMonth !== null && turnsNegativeMonth === null && acc < 0 && before >= 0) {
        turnsNegativeMonth = m;
      }
      if (m % 12 === 0) {
        annualCumulative.push(acc);
      }
    }

    return {
      annualCumulative,
      firstPositiveMonth,
      firstPositiveYears,
      turnsNegativeMonth,
      endK: acc,
    };
  }

  function formatCapitalPaybackLabel(analysis, horizonYears) {
    if (analysis.firstPositiveMonth === null) {
      return 'Não se paga';
    }
    if (analysis.turnsNegativeMonth !== null) {
      return `Mês ${analysis.firstPositiveMonth} (neg. mês ${analysis.turnsNegativeMonth})`;
    }
    if (analysis.endK < 0) {
      return `Mês ${analysis.firstPositiveMonth} (neg. no fim)`;
    }
    if (analysis.firstPositiveMonth === 0) {
      return 'Imediato';
    }
    if (analysis.firstPositiveMonth > horizonYears * 12) {
      return `> ${horizonYears} anos`;
    }
    return `Mês ${analysis.firstPositiveMonth}`;
  }

  function evaluateAlternative(baseAlt, params) {
    const scope = getScope(params.scopeId);
    const scenId = params.scenarioId || 'esperado';
    const preset = D.SCENARIO_PRESETS[scenId] || D.SCENARIO_PRESETS.esperado;
    const scenOverride = (baseAlt.scenarios && baseAlt.scenarios[scenId]) || {};
    const alt = Object.assign({}, baseAlt, scenOverride);

    const horizon = params.horizonYears != null ? params.horizonYears : preset.horizonYears || D.FINANCIAL_DEFAULTS.horizonYears;
    const wacc = params.waccRate != null ? params.waccRate : D.FINANCIAL_DEFAULTS.waccRate;
    const contingencyRate = D.FINANCIAL_DEFAULTS.contingencyRate;

    if (alt.isBaseline) {
      const zeroArr = Array.from({ length: horizon + 1 }, () => 0);
      const zeroMonthly = Array.from({ length: horizon * 12 + 1 }, () => 0);
      return Object.assign({}, alt, {
        horizonYears: horizon,
        capitalReleasedK: 0,
        lossSavingsK: 0,
        opportunitySavingsK: 0,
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
        cashRecurringK: 0,
        monthlyFlowsK: zeroMonthly,
        monthlyWithCapFlowsK: zeroMonthly,
        cumulativeFlowsK: zeroArr,
        discountedCumulativeK: zeroArr,
        cumulativeWithCapK: zeroArr,
        discountedCumulativeWithCapK: zeroArr,
        npvK: 0,
        simplePaybackYears: null,
        discountedPaybackYears: null,
        paybackLabel: '—',
        discountedPaybackLabel: '—',
        withCapPaybackLabel: '—',
        withCapDiscountedLabel: '—',
        withCapFirstCrossMonth: null,
        withCapTurnsNegMonth: null,
        withCapEndK: 0,
        incrPaybackLabel: '—',
        incrDiscountedLabel: '—',
        cumulativeIncrK: zeroArr,
        discountedCumulativeIncrK: zeroArr,
        incrEndK: 0,
        stoppagesBreakevenK: 0,
        costPerRiskComboK: null,
        verdict: 'Referência',
        verdictTone: 'neutral',
      });
    }

    // Restrição opcional de transferências apenas às usinas BRM (Tabela 2.7 / 4.8)
    const brmScale =
      params.brmOnlyTransfer && alt.id === 'OTIMIZADA'
        ? scope.metadata.brmRestrictedPotentialK / scope.metadata.noCdPotentialK
        : 1;

    const capitalReleasedK = alt.capitalReleasedK * params.stockMultiplier * brmScale;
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

    // Preserva a decomposição real de CAPEX (Tabela 1.11) escalada proporcionalmente ao investimento do cenário
    const baseCapexSum =
      (baseAlt.capexSpaceK || 0) +
      (baseAlt.capexEquipmentK || 0) +
      (baseAlt.capexSystemsK || 0) +
      (baseAlt.capexTransitionK || 0);
    const targetCapexBase =
      alt.investmentK != null ? alt.investmentK / (1 + contingencyRate) : baseCapexSum;
    const capexScale =
      baseCapexSum > 0
        ? Math.abs(targetCapexBase - baseCapexSum) < 1e-6
          ? 1
          : targetCapexBase / baseCapexSum
        : 0;

    const capexSpaceK = (baseAlt.capexSpaceK || 0) * capexScale * params.capexMultiplier;
    const capexEquipmentK = (baseAlt.capexEquipmentK || 0) * capexScale * params.capexMultiplier;
    const capexSystemsK = (baseAlt.capexSystemsK || 0) * capexScale * params.capexMultiplier;
    const capexTransitionK =
      (baseCapexSum > 0 ? (baseAlt.capexTransitionK || 0) * capexScale : targetCapexBase) *
      params.capexMultiplier;
    const capexBaseK = capexSpaceK + capexEquipmentK + capexSystemsK + capexTransitionK;
    const contingencyK = capexBaseK * contingencyRate;
    const implantationTotalK = capexBaseK + contingencyK;
    const workingCapitalK = alt.workingCapitalK || 0;
    const totalInitialOutlayK = implantationTotalK + workingCapitalK;

    const caeK = implantationTotalK * capitalRecoveryFactor(wacc, horizon);
    const balanceWithCaeK = balanceAfterTaxK - caeK;

    const lossRate = params.lossRate != null ? params.lossRate : preset.lossRate != null ? preset.lossRate : 0.04;
    const opportunityRate = Math.max(0, params.economicRate - lossRate);
    const lossSavingsK = capitalReleasedK * lossRate;
    const opportunitySavingsK = capitalReleasedK * opportunityRate;
    const cashRecurringK = lossSavingsK + purchasingGainK + inboundFreightReliefK - totalOpexK - taxImpactK;

    // Fluxo mensal (Seção 1.2.2): liberação linear nos 12 primeiros meses; perdas evitadas proporcionais
    const fixedCashK = cashRecurringK - lossSavingsK;
    const monthlyFlowsK = [-totalInitialOutlayK];
    const monthlyWithCapFlowsK = [-totalInitialOutlayK];
    const totalMonths = horizon * 12;

    for (let m = 1; m <= totalMonths; m += 1) {
      const opMonth = (fixedCashK + lossSavingsK * Math.min(m / 12, 1)) / 12;
      const capReleaseMonth = m <= 12 ? capitalReleasedK / 12 : 0;
      monthlyFlowsK.push(opMonth);
      monthlyWithCapFlowsK.push(opMonth + capReleaseMonth);
    }

    const opSimple = analyzeMonthlySeries(monthlyFlowsK, horizon, wacc, false);
    const opDisc = analyzeMonthlySeries(monthlyFlowsK, horizon, wacc, true);
    const withCapSimple = analyzeMonthlySeries(monthlyWithCapFlowsK, horizon, wacc, false);
    const withCapDisc = analyzeMonthlySeries(monthlyWithCapFlowsK, horizon, wacc, true);

    const simplePaybackYears = cashRecurringK > 0 ? opSimple.firstPositiveYears : null;
    const discountedPaybackYears = cashRecurringK > 0 ? opDisc.firstPositiveYears : null;

    const formatOpLabel = (pbYears) => {
      if (totalInitialOutlayK <= 0) return 'Sem desembolso';
      if (cashRecurringK <= 0) return 'Não se paga';
      if (pbYears == null) return `> ${horizon} anos`;
      return `${Math.ceil(pbYears * 12)} meses`;
    };

    const paybackLabel = formatOpLabel(simplePaybackYears);
    const discountedPaybackLabel = formatOpLabel(discountedPaybackYears);
    const withCapPaybackLabel = formatCapitalPaybackLabel(withCapSimple, horizon);
    const withCapDiscountedLabel = formatCapitalPaybackLabel(withCapDisc, horizon);

    return Object.assign({}, alt, {
      horizonYears: horizon,
      capitalReleasedK,
      lossSavingsK,
      opportunitySavingsK,
      cashRecurringK,
      monthlyFlowsK,
      monthlyWithCapFlowsK,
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
      cumulativeFlowsK: opSimple.annualCumulative,
      discountedCumulativeK: opDisc.annualCumulative,
      cumulativeWithCapK: withCapSimple.annualCumulative,
      discountedCumulativeWithCapK: withCapDisc.annualCumulative,
      npvK: opDisc.endK,
      simplePaybackYears,
      discountedPaybackYears,
      paybackLabel,
      discountedPaybackLabel,
      withCapPaybackLabel,
      withCapDiscountedLabel,
      withCapFirstCrossMonth: withCapSimple.firstPositiveMonth,
      withCapTurnsNegMonth: withCapSimple.turnsNegativeMonth,
      withCapEndK: withCapSimple.endK,
      withCapDiscEndK: withCapDisc.endK,
    });
  }

  function evaluateAllAlternatives(params) {
    const scope = getScope(params.scopeId);
    const results = scope.alternatives.map((alt) => evaluateAlternative(alt, params));
    const otim = results.find((r) => r.id === 'OTIMIZADA');
    const otimBal = otim ? otim.balanceWithCaeK : 0;
    const otimRisk = otim ? otim.highRiskTotal : 0;
    const wacc = params.waccRate != null ? params.waccRate : D.FINANCIAL_DEFAULTS.waccRate;

    return results.map((r) => {
      let verdict = 'Referência';
      let verdictTone = 'neutral';

      // Fluxo incremental frente à A0+ (Tabela 1.7 e 4.13)
      let cumulativeIncrK = r.cumulativeWithCapK.slice();
      let discountedCumulativeIncrK = r.discountedCumulativeWithCapK.slice();
      let incrPaybackLabel = '—';
      let incrDiscountedLabel = '—';
      let incrEndK = 0;
      let incrDiscEndK = 0;
      let incrFirstCrossMonth = null;
      let incrTurnsNegMonth = null;
      let stoppagesBreakevenK = 0;
      let costPerRiskComboK = null;

      if (!r.isBaseline) {
        if (r.id === 'OTIMIZADA') {
          verdict = r.balanceWithCaeK > 0 ? 'Recomendada' : 'Atenção';
          verdictTone = r.balanceWithCaeK > 0 ? 'green' : 'amber';
          incrPaybackLabel = 'Referência (A0+)';
          incrDiscountedLabel = 'Referência (A0+)';
          cumulativeIncrK = r.cumulativeWithCapK.map(() => 0);
          discountedCumulativeIncrK = r.discountedCumulativeWithCapK.map(() => 0);
        } else {
          const monthlyIncr = r.monthlyWithCapFlowsK.map((v, idx) => v - otim.monthlyWithCapFlowsK[idx]);
          const incrSimple = analyzeMonthlySeries(monthlyIncr, r.horizonYears, wacc, false);
          const incrDisc = analyzeMonthlySeries(monthlyIncr, r.horizonYears, wacc, true);
          cumulativeIncrK = incrSimple.annualCumulative;
          discountedCumulativeIncrK = incrDisc.annualCumulative;
          incrPaybackLabel = formatCapitalPaybackLabel(incrSimple, r.horizonYears);
          incrDiscountedLabel = formatCapitalPaybackLabel(incrDisc, r.horizonYears);
          incrEndK = incrSimple.endK;
          incrDiscEndK = incrDisc.endK;
          incrFirstCrossMonth = incrSimple.firstPositiveMonth;
          incrTurnsNegMonth = incrSimple.turnsNegativeMonth;

          stoppagesBreakevenK = Math.max(0, otimBal - r.balanceWithCaeK);
          const combosEliminated = otimRisk - r.highRiskTotal;
          if (combosEliminated > 0 && otimBal > r.balanceWithCaeK) {
            costPerRiskComboK = (otimBal - r.balanceWithCaeK) / combosEliminated;
          }

          if (r.balanceWithCaeK > 0 && r.balanceWithCaeK >= otimBal) {
            verdict = r.id === 'POLO_NORTE' ? 'Acima da A0+' : 'Otimista';
            verdictTone = 'green';
          } else if (r.id === 'POLO_NORTE' && r.balanceWithCaeK > 0) {
            verdict = 'Etapa 2';
            verdictTone = 'amber';
          } else if (r.balanceWithCaeK > 0) {
            verdict = 'Abaixo da A0+';
            verdictTone = 'amber';
          } else {
            verdict = 'Inviável';
            verdictTone = 'red';
          }
        }
      }

      return Object.assign({}, r, {
        verdict,
        verdictTone,
        deltaVsOtimK: r.isBaseline ? 0 : r.balanceWithCaeK - otimBal,
        stoppagesBreakevenK,
        costPerRiskComboK,
        cumulativeIncrK,
        discountedCumulativeIncrK,
        incrPaybackLabel,
        incrDiscountedLabel,
        incrEndK,
        incrDiscEndK,
        incrFirstCrossMonth,
        incrTurnsNegMonth,
      });
    });
  }

  function evaluateScenariosComparison(baseParams) {
    const out = {};
    Object.values(D.SCENARIO_PRESETS).forEach((preset) => {
      out[preset.id] = evaluateAllAlternatives(
        Object.assign({}, baseParams, {
          scenarioId: preset.id,
          horizonYears: preset.horizonYears,
          lossRate: preset.lossRate,
          stockMultiplier: preset.multipliers.stockReduction,
          purchasingMultiplier: preset.multipliers.purchasingGain,
          freightMultiplier: preset.multipliers.freightCost,
          capexMultiplier: preset.multipliers.capexFactor,
          taxMultiplier: baseParams.taxMultiplier != null ? baseParams.taxMultiplier : preset.multipliers.taxFactor,
          economicRate: preset.multipliers.economicRate,
        })
      );
    });
    return out;
  }

  function computeTornadoSensitivity(targetId, currentParams, isCustom) {
    const scope = getScope(currentParams.scopeId);
    const targetAlt = scope.alternatives.find((a) => a.id === targetId) || scope.alternatives[1];
    const evaluated = evaluateAlternative(targetAlt, currentParams);
    const baseValue = evaluated.balanceWithCaeK;

    // No cenário esperado padrão, usa os choques univariados oficiais da Tabela 2.5 (4g) / Tabela 4.6 (6g)
    const useOfficial =
      !isCustom &&
      (currentParams.scenarioId || 'esperado') === 'esperado' &&
      (currentParams.taxMultiplier || 0) === 0 &&
      !currentParams.brmOnlyTransfer &&
      scope.officialSensitivity &&
      scope.officialSensitivity[targetAlt.id];

    if (useOfficial) {
      const list = scope.officialSensitivity[targetAlt.id].map((d) => ({
        id: d.id,
        label: d.label,
        baseValue,
        lowVal: Math.min(d.lowVal, d.highVal),
        highVal: Math.max(d.lowVal, d.highVal),
        spread: Math.abs(d.highVal - d.lowVal),
      }));

      // Adiciona exposição tributária se a alternativa cruzar CNPJs (Tabela 2.7 / 4.8)
      if (targetAlt.taxImpactK > 0) {
        const taxLow = baseValue - targetAlt.taxImpactK;
        list.push({
          id: 'tax',
          label: 'Impostos entre CNPJs (empilhamento)',
          baseValue,
          lowVal: taxLow,
          highVal: baseValue,
          spread: Math.abs(baseValue - taxLow),
        });
      }

      return list.filter((d) => d.spread > 1).sort((a, b) => b.spread - a.spread);
    }

    // Modo simulador personalizado: recalcula dinamicamente em torno dos parâmetros atuais (com CAE)
    const drivers = [
      {
        id: 'freight',
        label: 'Frete de distribuição',
        low: Object.assign({}, currentParams, { freightMultiplier: currentParams.freightMultiplier * 1.45 }),
        high: Object.assign({}, currentParams, { freightMultiplier: currentParams.freightMultiplier * 0.55 }),
      },
      {
        id: 'stock',
        label: 'Redução de estoques',
        low: Object.assign({}, currentParams, { stockMultiplier: currentParams.stockMultiplier * 0.7 }),
        high: Object.assign({}, currentParams, { stockMultiplier: currentParams.stockMultiplier * 1.25 }),
      },
      {
        id: 'purchasing',
        label: 'Ganhos em compras',
        low: Object.assign({}, currentParams, { purchasingMultiplier: 0 }),
        high: Object.assign({}, currentParams, { purchasingMultiplier: Math.max(1.8, currentParams.purchasingMultiplier * 1.8) }),
      },
      {
        id: 'capex',
        label: 'Investimento inicial (CAE)',
        low: Object.assign({}, currentParams, { capexMultiplier: currentParams.capexMultiplier * 1.3 }),
        high: Object.assign({}, currentParams, { capexMultiplier: currentParams.capexMultiplier * 0.75 }),
      },
      {
        id: 'econRate',
        label: 'Taxa de manutenção de estoque',
        low: Object.assign({}, currentParams, { economicRate: 0.15 }),
        high: Object.assign({}, currentParams, { economicRate: 0.2 }),
      },
      {
        id: 'tax',
        label: 'Impostos entre CNPJs',
        low: Object.assign({}, currentParams, { taxMultiplier: Math.max(1, currentParams.taxMultiplier) }),
        high: Object.assign({}, currentParams, { taxMultiplier: 0 }),
      },
    ];

    return drivers
      .map((d) => {
        const lowVal = evaluateAlternative(targetAlt, d.low).balanceWithCaeK;
        const highVal = evaluateAlternative(targetAlt, d.high).balanceWithCaeK;
        return {
          id: d.id,
          label: d.label,
          baseValue,
          lowVal: Math.min(lowVal, highVal),
          highVal: Math.max(lowVal, highVal),
          spread: Math.abs(highVal - lowVal),
        };
      })
      .filter((d) => d.spread > 1)
      .sort((a, b) => b.spread - a.spread);
  }

  function evaluateRegions(weights) {
    if (!D.REGIONS_DATA || !D.REGIONS_DATA.length) return [];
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
    getScope,
    evaluateAlternative,
    evaluateAllAlternatives,
    evaluateScenariosComparison,
    computeTornadoSensitivity,
    evaluateRegions,
    fmtBRLK,
    fmtPct,
  };
})(typeof window === 'undefined' ? globalThis : window);
