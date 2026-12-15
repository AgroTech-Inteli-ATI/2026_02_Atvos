const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function model() {
  const c = { window: {} };
  for (const f of ['data', 'engine']) {
    vm.runInNewContext(fs.readFileSync(`src/js/${f}.js`, 'utf8'), c);
  }
  return c.window.AtvosApp;
}

function params(id = 'esperado', scopeId = '4g') {
  const horizons = { esperado: 5, favoravel: 10, desfavoravel: 5 };
  const econRates = { esperado: 0.175, favoravel: 0.2, desfavoravel: 0.15 };
  const lossRates = { esperado: 0.04, favoravel: 0.05, desfavoravel: 0.03 };
  return {
    scopeId,
    scenarioId: id,
    stockMultiplier: 1,
    purchasingMultiplier: 1,
    freightMultiplier: 1,
    capexMultiplier: 1,
    taxMultiplier: 0,
    economicRate: econRates[id],
    lossRate: lossRates[id],
    horizonYears: horizons[id],
    waccRate: 0.135,
  };
}

test('4 grupos (esperado): separa caixa, oportunidade e capital; fecha com Tabelas 1.2, 1.5–1.7 e 2.3', () => {
  const a = model();
  const r = a.engine.evaluateAllAlternatives(params('esperado', '4g'));
  const find = (id) => r.find((x) => x.id === id);

  // Caixa recorrente (Tabela 1.2)
  assert.ok(Math.abs(find('OTIMIZADA').cashRecurringK - 20.96) < 1e-8);
  assert.ok(Math.abs(find('CENTRALIZADO').cashRecurringK + 1800.636) < 1e-8);
  assert.ok(Math.abs(find('HIBRIDO').cashRecurringK + 529.364) < 1e-8);
  assert.ok(Math.abs(find('POLO_NORTE').cashRecurringK + 15.928) < 1e-8);

  // Saldo econômico com CAE (Tabela 2.3: +0,41 / +0,36 / -0,18 / -0,26 / -1,50 mi)
  assert.ok(Math.abs(find('OTIMIZADA').balanceWithCaeK - 412.65) < 1);
  assert.ok(Math.abs(find('POLO_NORTE').balanceWithCaeK - 356.05) < 1);
  assert.ok(Math.abs(find('HIBRIDO').balanceWithCaeK + 183.8) < 2);
  assert.ok(Math.abs(find('COMPLETO').balanceWithCaeK + 255.4) < 2);
  assert.ok(Math.abs(find('CENTRALIZADO').balanceWithCaeK + 1504.9) < 2);

  // Payback operacional (Tabela 1.5)
  assert.equal(find('CENTRALIZADO').simplePaybackYears, null);
  assert.equal(find('HIBRIDO').simplePaybackYears, null);
  assert.equal(find('OTIMIZADA').simplePaybackYears, null);
  assert.equal(find('POLO_NORTE').simplePaybackYears, null);

  // Payback com capital liberado (Tabela 1.6)
  assert.equal(find('OTIMIZADA').withCapFirstCrossMonth, 1);
  assert.equal(find('POLO_NORTE').withCapFirstCrossMonth, 1);
  assert.equal(find('CENTRALIZADO').withCapFirstCrossMonth, 6);
  assert.equal(find('CENTRALIZADO').withCapTurnsNegMonth, 23);
  assert.equal(find('HIBRIDO').withCapFirstCrossMonth, 3);

  // Payback incremental vs A0+ (Tabela 1.7: nenhum se paga no esperado)
  assert.equal(find('CENTRALIZADO').incrFirstCrossMonth, null);
  assert.equal(find('HIBRIDO').incrFirstCrossMonth, null);
  assert.ok(find('POLO_NORTE').incrEndK < 0);

  // VPL fecha com acumulado descontado
  assert.ok(Math.abs(find('OTIMIZADA').discountedCumulativeK[5] - find('OTIMIZADA').npvK) < 1e-8);
});

test('6 grupos (Anexo 4): fecha saldos da Tabela 4.3/4.4 e payback operacional da A0+ em 39 meses (Tabela 4.13)', () => {
  const a = model();
  const r = a.engine.evaluateAllAlternatives(params('esperado', '6g'));
  const find = (id) => r.find((x) => x.id === id);

  // Saldo econômico com CAE (Tabela 4.3 / 4.4: +0,49 / +0,45 / +0,11 / +0,04 / -1,11 mi)
  assert.ok(Math.abs(find('OTIMIZADA').balanceWithCaeK - 487.2) < 1);
  assert.ok(Math.abs(find('POLO_NORTE').balanceWithCaeK - 448.5) < 1);
  assert.ok(Math.abs(find('HIBRIDO').balanceWithCaeK - 110.4) < 2);
  assert.ok(Math.abs(find('COMPLETO').balanceWithCaeK - 43.8) < 2);
  assert.ok(Math.abs(find('CENTRALIZADO').balanceWithCaeK + 1110.7) < 2);

  // A0+ se paga em 39 meses (48 descontado) no operacional sem capital (Tabela 4.13)
  assert.equal(Math.ceil(find('OTIMIZADA').simplePaybackYears * 12), 39);
  assert.equal(Math.ceil(find('OTIMIZADA').discountedPaybackYears * 12), 48);

  // A1 com capital liberado volta a ficar negativo (mês 4 -> neg. mês 34, Tabela 4.13)
  assert.equal(find('CENTRALIZADO').withCapFirstCrossMonth, 4);
  assert.equal(find('CENTRALIZADO').withCapTurnsNegMonth, 34);
});

test('três cenários em 4g e 6g usam suas próprias premissas, CAPEX real e horizonte de 10 anos no otimista', () => {
  const a = model();
  for (const scopeId of ['4g', '6g']) {
    const all = a.engine.evaluateScenariosComparison(params('esperado', scopeId));
    for (const id of ['esperado', 'favoravel', 'desfavoravel']) {
      for (const r of all[id]) {
        assert.ok(Number.isFinite(r.npvK));
        assert.ok(Number.isFinite(r.balanceWithCaeK));
      }
    }
    assert.equal(all.favoravel.find((r) => r.id === 'OTIMIZADA').horizonYears, 10);
    assert.equal(all.esperado.find((r) => r.id === 'COMPLETO').totalInitialOutlayK, 563.5);
    // Decomposição real de CAPEX da A1 (Tabela 1.11)
    const a1 = all.esperado.find((r) => r.id === 'CENTRALIZADO');
    assert.equal(a1.capexSpaceK, 300);
    assert.equal(a1.capexEquipmentK, 400);
    assert.equal(a1.capexSystemsK, 180);
    assert.equal(a1.capexTransitionK, 120);
    assert.equal(a1.contingencyK, 150);
  }
  const all4 = a.engine.evaluateScenariosComparison(params('esperado', '4g'));
  assert.equal(all4.favoravel.find((r) => r.id === 'CENTRALIZADO').capitalReleasedK, 5692.2);
  assert.equal(Math.ceil(all4.favoravel.find((r) => r.id === 'OTIMIZADA').simplePaybackYears * 12), 14);
  assert.equal(all4.desfavoravel.find((r) => r.id === 'HIBRIDO').outboundFreightK, 1910);
});

test('riscos fecham por grupo e por unidade nos dois recortes (4g: 569 e 6g: 712)', () => {
  const d = model().data;
  for (const scopeId of ['4g', '6g']) {
    const sc = d.SCOPES[scopeId];
    for (const alt of sc.alternatives) {
      const sumGroup = Object.values(alt.highRiskByGroup).reduce((x, y) => x + y, 0);
      assert.equal(sumGroup, alt.highRiskTotal);
    }
    for (const altId of ['ATUAL', 'OTIMIZADA', 'CENTRALIZADO', 'HIBRIDO', 'POLO_NORTE']) {
      const sumPlant = sc.plants.reduce((s, p) => s + p.highRiskByAlt[altId], 0);
      const expected = sc.alternatives.find((x) => x.id === altId).highRiskTotal;
      assert.equal(sumPlant, expected);
    }
  }
});

test('estresse fiscal, frete, BRM-only, regiões e tornado sem barras vazias funcionam', () => {
  const a = model();
  const sc4 = a.data.SCOPES['4g'];
  const hib = sc4.alternatives.find((x) => x.id === 'HIBRIDO');
  const base = a.engine.evaluateAlternative(hib, params('esperado', '4g'));
  const changed = a.engine.evaluateAlternative(hib, { ...params('esperado', '4g'), freightMultiplier: 2, waccRate: 0 });
  assert.ok(Math.abs(changed.cashRecurringK - base.cashRecurringK + 720) < 1e-8);
  assert.equal(changed.discountedCumulativeK[5], changed.cumulativeFlowsK[5]);

  const stress = a.engine.evaluateAlternative(hib, { ...params('esperado', '4g'), taxMultiplier: 1 });
  assert.ok(Math.abs(stress.cashRecurringK - base.cashRecurringK + 837.25) < 1e-8);

  // A0+ restrita à BRM (Tabela 2.7: ~R$ 1,75 mi de capital liberado)
  const otimBrm = a.engine.evaluateAlternative(
    sc4.alternatives.find((x) => x.id === 'OTIMIZADA'),
    { ...params('esperado', '4g'), brmOnlyTransfer: true }
  );
  assert.ok(Math.abs(otimBrm.capitalReleasedK - 1750) < 2);

  // Regiões populadas (Tabela 2.15: Mineiros 1º com ~4,57)
  const regs = a.engine.evaluateRegions({ cost: 50, service: 30, access: 20 });
  assert.equal(regs.length, 3);
  assert.equal(regs.find((r) => r.id === 'mineiros').rank, 1);

  // Tornado sem barras de spread zero
  const tornadoA4 = a.engine.computeTornadoSensitivity('POLO_NORTE', params('esperado', '4g'), false);
  assert.ok(tornadoA4.length >= 2);
  assert.ok(tornadoA4.every((d) => d.spread > 1));
});
