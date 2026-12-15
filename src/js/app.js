/**
 * Controlador principal — Dashboard Executivo de Viabilidade MRO (Atvos)
 * Layout limpo com divulgação progressiva (abas internas nos cards de detalhe),
 * fluxo cronológico de decisão, suporte a 4 e 6 grupos e mapa cartográfico oficial IBGE.
 */
(function (root) {
  'use strict';
  const D = root.AtvosApp.data;
  const E = root.AtvosApp.engine;
  const C = root.AtvosApp.charts;
  const M = root.AtvosApp.map;

  const WEIGHT_PRESETS = [
    { id: 'padrao', label: 'Padrão', cost: 50, service: 30, access: 20 },
    { id: 'servico', label: 'Serviço', cost: 40, service: 40, access: 20 },
    { id: 'custo', label: 'Custo', cost: 60, service: 20, access: 20 },
  ];

  const state = {
    activeTab: 'overview',
    scopeId: D.DEFAULT_SCOPE_ID || '4g',
    scenarioId: 'esperado',
    isCustom: false,
    // Sub-abas internas (divulgação progressiva para reduzir poluição visual)
    overviewSubTab: 'alternatives', // 'alternatives' | 'essentials'
    returnsSubTab: 'cashflow',      // 'cashflow' | 'effects'
    scenariosSubTab: 'tornado',     // 'tornado' | 'breakeven'
    compSubTab: 'table',            // 'table' | 'groups' | 'verdict'
    sourcesSubTab: 'kpis',          // 'kpis' | 'sources' | 'update'
    // Controles específicos
    paybackView: 'withCapital',
    paybackMode: 'simple',
    includeCentralInPayback: false,
    detailAltId: 'OTIMIZADA',
    tornadoAltId: 'HIBRIDO',
    mapMode: 'POLO_NORTE',
    selectedNodeId: 'UMV',
    weightPresetId: 'padrao',
    regionWeights: { cost: 50, service: 30, access: 20 },
    params: null,
    lastCompareData: null,
    lastScenariosMap: null,
  };

  function makeParams(scenId, scopeId) {
    const preset = D.SCENARIO_PRESETS[scenId] || D.SCENARIO_PRESETS.esperado;
    const m = preset.multipliers;
    return {
      scopeId: scopeId || state.scopeId,
      scenarioId: preset.id,
      stockMultiplier: m.stockReduction,
      purchasingMultiplier: m.purchasingGain,
      freightMultiplier: m.freightCost,
      capexMultiplier: m.capexFactor,
      taxMultiplier: m.taxFactor,
      economicRate: m.economicRate,
      lossRate: preset.lossRate,
      waccRate: D.FINANCIAL_DEFAULTS.waccRate,
      horizonYears: preset.horizonYears || D.FINANCIAL_DEFAULTS.horizonYears,
      year1Ramp: D.FINANCIAL_DEFAULTS.year1Ramp,
      brmOnlyTransfer: false,
    };
  }

  state.params = makeParams('esperado', state.scopeId);

  function getViewMeta() {
    const scope = E.getScope(state.scopeId);
    const preset = D.SCENARIO_PRESETS[state.scenarioId] || D.SCENARIO_PRESETS.esperado;
    const map = {
      overview: {
        title: 'Visão Executiva',
        subtitle: `8 unidades Atvos · ${scope.label} · Safra 25/26`,
      },
      returns: {
        title: 'Retorno e Payback',
        subtitle: `Horizonte de ${state.params.horizonYears} anos (${preset.label}) · TMA ${E.fmtPct(state.params.waccRate)} a.a.`,
      },
      scenarios: {
        title: 'Cenários e Simulador',
        subtitle: `Teste de premissas e sensibilidade · ${scope.label}`,
      },
      comparison: {
        title: '4 Grupos vs 6 Grupos',
        subtitle: `Comparação entre escopo oficial e ampliado · Cenário ${preset.label}`,
      },
      geography: {
        title: 'Rede e Categorias MRO',
        subtitle: `Mapa oficial IBGE, Polo Norte e categorias · ${scope.label}`,
      },
      sources: {
        title: 'Plano de Ação e Fontes',
        subtitle: 'Roadmap em 3 etapas, indicadores de acompanhamento e premissas',
      },
    };
    return map[state.activeTab] || map.overview;
  }

  function badgeHtml(verdict, tone) {
    return `<span class="badge badge-${tone}">${verdict}</span>`;
  }

  function getPaybackCellLabel(r, view, mode) {
    if (r.isBaseline) return '—';
    if (view === 'withCapital') {
      return mode === 'discounted' ? r.withCapDiscountedLabel : r.withCapPaybackLabel;
    }
    if (view === 'incremental') {
      return mode === 'discounted' ? r.incrDiscountedLabel : r.incrPaybackLabel;
    }
    return mode === 'discounted' ? r.discountedPaybackLabel : r.paybackLabel;
  }

  /* ========================================================================
     1. VISÃO EXECUTIVA — Faixa Decisão + 4 KPIs em linha + 2 Gráficos + Tabela
     ======================================================================== */
  function renderOverview(results) {
    const scope = E.getScope(state.scopeId);
    const baseRisk = scope.metadata.baseHighRisk;
    const nonBase = results.filter((r) => !r.isBaseline);
    const bestAlt = nonBase.slice().sort((a, b) => b.balanceWithCaeK - a.balanceWithCaeK)[0];
    const altPolo = results.find((r) => r.id === 'POLO_NORTE');

    const riskDrop = Math.round(((baseRisk - bestAlt.highRiskTotal) / baseRisk) * 100);
    const stockFreedPct = Math.round((bestAlt.capitalReleasedK / scope.metadata.baseInventoryK) * 100);
    const cashPos = bestAlt.cashRecurringK >= 0;

    const decisionNote =
      bestAlt.id === 'OTIMIZADA'
        ? `Melhor saldo sem CD · Etapa 2 (Polo Norte) compensa se paradas evitáveis superarem ${E.fmtBRLK(altPolo.stoppagesBreakevenK)}/ano.`
        : `Lidera neste cenário · confirmar frete, ganho em compras e parecer fiscal antes de implantar.`;

    const maxCap = Math.max(1, ...nonBase.map((r) => r.capitalReleasedK));

    const tableRows = results
      .map((r) => {
        const capPct = r.isBaseline ? 0 : Math.round((r.capitalReleasedK / maxCap) * 100);
        const bTone = r.id === bestAlt.id && r.balanceWithCaeK > 0 ? 'green' : r.verdictTone;
        const annualCostWithCae = r.totalOpexK + r.taxImpactK + r.caeK;
        return `
          <tr class="${r.id === bestAlt.id ? 'row-focus' : ''}" title="${r.tagline}">
            <td>
              <div style="display:flex;align-items:center;gap:0.5rem">
                <span class="alt-accent-bar" style="background:${r.color}"></span>
                <strong style="color:var(--atvos-ink)">${r.code}</strong>
              </div>
            </td>
            <td class="num">${r.isBaseline ? '—' : E.fmtBRLK(r.totalInitialOutlayK)}</td>
            <td class="num">${r.isBaseline ? '—' : E.fmtBRLK(annualCostWithCae)}</td>
            <td class="num ${r.balanceWithCaeK > 0 ? 'pos-text' : r.balanceWithCaeK < 0 ? 'neg-text' : 'muted-text'}">${r.isBaseline ? 'Base' : E.fmtBRLK(r.balanceWithCaeK, { showSign: true })}</td>
            <td class="num ${r.cashRecurringK > 0 ? 'pos-text' : r.cashRecurringK < 0 ? 'neg-text' : 'muted-text'}">${r.isBaseline ? '—' : E.fmtBRLK(r.cashRecurringK, { showSign: true })}</td>
            <td class="num">
              ${r.isBaseline
                ? '—'
                : `<div class="inline-bar-cell">
                    <div class="inline-bar-mini"><span style="width:${capPct}%;background:${r.color}"></span></div>
                    <span>${E.fmtBRLK(r.capitalReleasedK)}</span>
                  </div>`}
            </td>
            <td class="num" style="font-weight:600;color:var(--atvos-ink)">${r.isBaseline ? '—' : r.withCapPaybackLabel}</td>
            <td class="num">${r.highRiskTotal}</td>
            <td>${badgeHtml(r.verdict, bTone)}</td>
          </tr>
        `;
      })
      .join('');

    const essentialRows = scope.essentialMaterials
      .map(
        (m) => `
          <tr>
            <td>
              <strong style="color:var(--atvos-ink)">${m.category}</strong>
              <div class="cell-sub">${m.size} · ${m.metric}</div>
            </td>
            <td class="num">${m.values.ATUAL}</td>
            <td class="num">${m.values.OTIMIZADA}</td>
            <td class="num">${m.values.POLO_NORTE}</td>
            <td class="num">${m.values.HIBRIDO}</td>
            <td class="num">${m.values.CENTRALIZADO}</td>
          </tr>
        `
      )
      .join('');

    const bottomTableHtml =
      state.overviewSubTab === 'essentials'
        ? `
          <div class="table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>Conjunto de materiais essenciais</th>
                  <th class="num">A0 Atual</th>
                  <th class="num">A0+ Otim.</th>
                  <th class="num">A4 Polo Norte</th>
                  <th class="num">A2/A3 Híbrido</th>
                  <th class="num">A1 Central.</th>
                </tr>
              </thead>
              <tbody>${essentialRows}</tbody>
            </table>
          </div>
        `
        : `
          <div class="table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>Alternativa</th>
                  <th class="num">Inv. inicial</th>
                  <th class="num">Custos + CAE</th>
                  <th class="num">Saldo/ano</th>
                  <th class="num">Caixa/ano</th>
                  <th class="num">Cap. liberado</th>
                  <th class="num">Payback (c/ cap.)</th>
                  <th class="num">Risco alto</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>
        `;

    return `
      <!-- 1. Faixa de Decisão (compacta) -->
      <section class="insight-strip motion-beat" style="--beat:0">
        <div class="insight-lead">
          <div class="insight-eyebrow">
            <span class="badge badge-green">Alternativa líder</span>
            <h2 class="insight-title">${bestAlt.code} · ${bestAlt.shortName}</h2>
          </div>
          <p class="insight-desc">${decisionNote}</p>
        </div>
        <div class="insight-pills">
          <button type="button" class="hero-action-link" data-goto-tab="comparison">Comparar 4 vs 6 grupos →</button>
          ${state.isCustom ? '<button type="button" class="btn-pill btn-pill--primary" id="btn-reset-inline">Restaurar</button>' : ''}
        </div>
      </section>

      <!-- 2. 4 KPIs principais em linha (tipografia editorial limpa) -->
      <section class="kpi-grid motion-beat" style="--beat:1" aria-label="Principais indicadores">
        <div class="kpi-card">
          <div class="kpi-label">Saldo anual (c/ CAE)</div>
          <div class="kpi-value tabular">${E.fmtBRLK(bestAlt.balanceWithCaeK, { showSign: true })}</div>
          <div class="kpi-delta ${cashPos ? 'kpi-delta--pos' : 'kpi-delta--neg'} tabular">
            <span>${cashPos ? '↑' : '↓'} Caixa: ${E.fmtBRLK(bestAlt.cashRecurringK, { showSign: true })}/ano</span>
          </div>
          <div class="kpi-note">${bestAlt.code} · ${scope.shortLabel}</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-label">Capital liberado</div>
          <div class="kpi-value tabular">${E.fmtBRLK(bestAlt.capitalReleasedK)}</div>
          <div class="kpi-delta kpi-delta--pos tabular">
            <span>↑ ${stockFreedPct}% do estoque atual</span>
          </div>
          <div class="kpi-note">De ${E.fmtBRLK(scope.metadata.baseInventoryK)} · efeito único</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-label">Payback (c/ capital)</div>
          <div class="kpi-value kpi-value--compact tabular">${bestAlt.withCapPaybackLabel}</div>
          <div class="kpi-delta kpi-delta--neutral tabular">
            <span>Inv. inicial ${E.fmtBRLK(bestAlt.totalInitialOutlayK)}</span>
          </div>
          <div class="kpi-note">Operacional: ${bestAlt.paybackLabel}</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-label">Risco de falta</div>
          <div class="kpi-value tabular">−${baseRisk - bestAlt.highRiskTotal} comb.</div>
          <div class="kpi-delta kpi-delta--pos tabular">
            <span>↓ −${riskDrop}% (${baseRisk} → ${bestAlt.highRiskTotal})</span>
          </div>
          <div class="kpi-note">Espera média: ${String(bestAlt.waitDays).replace('.', ',')} dias</div>
        </div>
      </section>

      <!-- 3. Dois gráficos principais lado a lado -->
      <div class="grid-2 motion-beat" style="--beat:2">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Ganhos × Custos e Saldo (c/ CAE)</h2>
            <span class="card-meta-tag">${scope.shortLabel}</span>
          </div>
          ${C.renderBenefitsVsCostsChart()}
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Saldo anual × Atendimento</h2>
            <span class="card-meta-tag">${scope.shortLabel}</span>
          </div>
          ${C.renderStrategicQuadrant(results, baseRisk)}
        </section>
      </div>

      <!-- 4. Tabela comparativa completa (Alternativas | Materiais essenciais) -->
      <section class="card motion-beat" style="--beat:3">
        <div class="card-header">
          <h2 class="card-title">${state.overviewSubTab === 'essentials' ? 'Atendimento aos materiais essenciais' : 'Comparação das alternativas'}</h2>
          <div class="mini-switch">
            <button type="button" class="mini-switch-btn ${state.overviewSubTab === 'alternatives' ? 'is-active' : ''}" data-subtab="overviewSubTab:alternatives">Alternativas</button>
            <button type="button" class="mini-switch-btn ${state.overviewSubTab === 'essentials' ? 'is-active' : ''}" data-subtab="overviewSubTab:essentials">Materiais essenciais</button>
          </div>
        </div>
        ${bottomTableHtml}
      </section>
    `;
  }

  /* ========================================================================
     2. RETORNO E PAYBACK — 3 blocos limpos (Curva + 2 Gráficos + 1 Card Tabulado)
     ======================================================================== */
  function renderReturns(results) {
    const scope = E.getScope(state.scopeId);
    const nonBase = results.filter((r) => !r.isBaseline);
    const activeDetailAlt = results.find((r) => r.id === state.detailAltId) || nonBase[0];
    const horizon = state.params.horizonYears;
    const years = Array.from({ length: horizon + 1 }, (_, i) => i);

    const detailBtns = nonBase
      .map((a) => `<button type="button" class="mini-switch-btn ${state.detailAltId === a.id ? 'is-active' : ''}" data-detail-alt="${a.id}">${a.code}</button>`)
      .join('');

    const viewTitles = {
      operational: 'Payback operacional · sem capital liberado',
      withCapital: 'Fluxo acumulado com capital liberado',
      incremental: 'Fluxo incremental frente à A0+',
    };

    const tableSeries = state.paybackView === 'incremental' ? nonBase.filter((r) => r.id !== 'OTIMIZADA') : nonBase;
    const cashRows = tableSeries
      .map((r) => {
        const arr = C.getSeriesArray(r, state.paybackMode, state.paybackView);
        const cols = arr
          .map((v) => `<td class="num ${v >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(v, { showSign: true })}</td>`)
          .join('');
        const pbText = getPaybackCellLabel(r, state.paybackView, state.paybackMode);
        return `
          <tr class="${r.id === 'OTIMIZADA' ? 'row-focus' : ''}">
            <td><strong>${r.code}</strong></td>
            ${cols}
            <td class="num" style="font-weight:700">${pbText}</td>
          </tr>
        `;
      })
      .join('');

    const effectRows = nonBase
      .map(
        (r) => `
          <tr class="${r.id === 'OTIMIZADA' ? 'row-focus' : ''}">
            <td><strong>${r.code}</strong></td>
            <td class="num ${r.cashRecurringK >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.cashRecurringK, { showSign: true })}</td>
            <td class="num pos-text">${E.fmtBRLK(r.opportunitySavingsK, { showSign: true })}</td>
            <td class="num muted-text">${E.fmtBRLK(-r.caeK, { showSign: true })}</td>
            <td class="num ${r.balanceWithCaeK >= 0 ? 'pos-text' : 'neg-text'}" style="font-weight:700">${E.fmtBRLK(r.balanceWithCaeK, { showSign: true })}</td>
            <td class="num">${E.fmtBRLK(r.capitalReleasedK)}</td>
            <td class="num">${r.paybackLabel}</td>
            <td class="num" style="font-weight:700">${r.withCapPaybackLabel}</td>
            <td class="num">${r.incrPaybackLabel}</td>
          </tr>
        `
      )
      .join('');

    const bottomTableHtml =
      state.returnsSubTab === 'effects'
        ? `
          <div class="table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>Alternativa</th>
                  <th class="num">Caixa/ano</th>
                  <th class="num">Custo oport.</th>
                  <th class="num">CAE/ano</th>
                  <th class="num">Saldo (c/ CAE)</th>
                  <th class="num">Cap. único</th>
                  <th class="num">PB Operac.</th>
                  <th class="num">PB c/ Capital</th>
                  <th class="num">PB vs A0+</th>
                </tr>
              </thead>
              <tbody>${effectRows}</tbody>
            </table>
          </div>
        `
        : `
          <div class="table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>Alternativa</th>
                  ${years.map((y) => `<th class="num">Ano ${y}</th>`).join('')}
                  <th class="num">Payback</th>
                </tr>
              </thead>
              <tbody>${cashRows}</tbody>
            </table>
          </div>
        `;

    return `
      <section class="card motion-beat" style="--beat:0">
        <div class="card-header">
          <h2 class="card-title">${viewTitles[state.paybackView]} (${horizon} anos)</h2>
          <div class="returns-controls">
            <div class="mini-switch">
              <button type="button" class="mini-switch-btn ${state.paybackView === 'operational' ? 'is-active' : ''}" data-pb-view="operational">Operacional</button>
              <button type="button" class="mini-switch-btn ${state.paybackView === 'withCapital' ? 'is-active' : ''}" data-pb-view="withCapital">Com capital</button>
              <button type="button" class="mini-switch-btn ${state.paybackView === 'incremental' ? 'is-active' : ''}" data-pb-view="incremental">Incremental vs A0+</button>
            </div>
            <div class="mini-switch">
              <button type="button" class="mini-switch-btn ${state.paybackMode === 'simple' ? 'is-active' : ''}" data-pb-mode="simple">Simples</button>
              <button type="button" class="mini-switch-btn ${state.paybackMode === 'discounted' ? 'is-active' : ''}" data-pb-mode="discounted">Valor presente</button>
            </div>
          </div>
        </div>
        ${C.renderPaybackChart(results, horizon, state.paybackMode, state.includeCentralInPayback, state.paybackView)}
      </section>

      <div class="section-bar motion-beat" style="--beat:1">
        <span class="section-bar-label">Detalhamento (${scope.shortLabel})</span>
        <div class="mini-switch">${detailBtns}</div>
      </div>

      <div class="grid-2 motion-beat" style="--beat:2">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Investimento inicial (CAPEX)</h2>
            <span class="card-meta-tag">${activeDetailAlt.code}</span>
          </div>
          ${C.renderInvestmentDonut(activeDetailAlt)}
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Ponte do saldo anual</h2>
            <span class="card-meta-tag">${activeDetailAlt.code} · c/ CAE</span>
          </div>
          ${C.renderBreakdownBars(activeDetailAlt)}
        </section>
      </div>

      <section class="card motion-beat" style="--beat:3">
        <div class="card-header">
          <h2 class="card-title">${state.returnsSubTab === 'effects' ? 'Separação de efeitos e 3 paybacks' : 'Fluxo acumulado ano a ano'}</h2>
          <div class="mini-switch">
            <button type="button" class="mini-switch-btn ${state.returnsSubTab === 'cashflow' ? 'is-active' : ''}" data-subtab="returnsSubTab:cashflow">Fluxo anual</button>
            <button type="button" class="mini-switch-btn ${state.returnsSubTab === 'effects' ? 'is-active' : ''}" data-subtab="returnsSubTab:effects">Caixa × Oportunidade</button>
          </div>
        </div>
        ${bottomTableHtml}
      </section>
    `;
  }

  /* ========================================================================
     3. CENÁRIOS E SIMULADOR
     ======================================================================== */
  function renderSimLiveStrip(results) {
    const order = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    return order
      .map((id) => {
        const r = results.find((x) => x.id === id);
        const isPos = r.balanceWithCaeK >= 0;
        const subText =
          r.id === 'OTIMIZADA'
            ? `Cap. ${E.fmtBRLK(r.capitalReleasedK)}`
            : r.stoppagesBreakevenK > 0
              ? `Paradas > ${E.fmtBRLK(r.stoppagesBreakevenK)}`
              : `vs A0+: ${E.fmtBRLK(r.deltaVsOtimK, { showSign: true })}`;
        return `
          <div class="sim-live-card" style="border-top-color:${r.color}">
            <div class="sim-live-name">${r.code}</div>
            <div class="sim-live-val tabular" style="color:${isPos ? 'var(--atvos-green)' : 'var(--atvos-red)'}">${E.fmtBRLK(r.balanceWithCaeK, { showSign: true })}</div>
            <div class="sim-live-sub tabular">${subText}</div>
          </div>
        `;
      })
      .join('');
  }

  function renderScenarios(results) {
    const scope = E.getScope(state.scopeId);
    const scenariosMap = E.evaluateScenariosComparison(state.params);
    state.lastScenariosMap = scenariosMap;
    const tornadoDrivers = E.computeTornadoSensitivity(state.tornadoAltId, state.params, state.isCustom);
    const tornadoIds = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const tornadoBtns = tornadoIds
      .map((id) => {
        const alt = results.find((r) => r.id === id);
        return `<button type="button" class="mini-switch-btn ${state.tornadoAltId === id ? 'is-active' : ''}" data-tornado-alt="${id}">${alt.code.split(' ')[0]}</button>`;
      })
      .join('');

    const breakevenRows = scope.breakeven
      .map(
        (b) => `
          <tr>
            <td><strong>${b.metric}</strong></td>
            <td class="num tabular" style="font-weight:700;color:var(--atvos-ink)">${b.value}</td>
            <td class="muted-text">${b.ref}</td>
          </tr>
        `
      )
      .join('');

    const noPurchActive = state.params.purchasingMultiplier === 0;
    const taxStressActive = state.params.taxMultiplier >= 1;
    const brmOnlyActive = Boolean(state.params.brmOnlyTransfer);

    const sensCardBody =
      state.scenariosSubTab === 'breakeven'
        ? `
          <div class="table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>Pergunta de equilíbrio</th>
                  <th class="num">Resultado (${scope.shortLabel})</th>
                  <th>Referência real</th>
                </tr>
              </thead>
              <tbody>${breakevenRows}</tbody>
            </table>
          </div>
        `
        : `
          <div style="display:flex;justify-content:flex-end;margin-bottom:0.65rem">
            <div class="mini-switch">${tornadoBtns}</div>
          </div>
          <div id="tornado-chart-slot">${C.renderTornadoChart(tornadoDrivers)}</div>
        `;

    return `
      <div class="grid-sim">
        <aside class="card sim-sidebar motion-beat" style="--beat:0">
          <div class="card-header">
            <h2 class="card-title">Premissas</h2>
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Frete e distribuição</span>
              <span class="slider-val tabular" id="val-freight">${Math.round(state.params.freightMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="freightMultiplier" min="0.5" max="1.8" step="0.05" value="${state.params.freightMultiplier}" />
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Redução de estoque</span>
              <span class="slider-val tabular" id="val-stock">${Math.round(state.params.stockMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="stockMultiplier" min="0.5" max="1.4" step="0.05" value="${state.params.stockMultiplier}" />
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Ganhos em compras</span>
              <span class="slider-val tabular" id="val-purch">${Math.round(state.params.purchasingMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="purchasingMultiplier" min="0" max="2.0" step="0.05" value="${state.params.purchasingMultiplier}" />
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Impostos (CNPJs)</span>
              <span class="slider-val tabular" id="val-tax">${Math.round(state.params.taxMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="taxMultiplier" min="0" max="1.5" step="0.1" value="${state.params.taxMultiplier}" />
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Investimento inicial</span>
              <span class="slider-val tabular" id="val-capex">${Math.round(state.params.capexMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="capexMultiplier" min="0.7" max="1.5" step="0.05" value="${state.params.capexMultiplier}" />
          </div>

          <div class="quick-tests">
            <div class="quick-tests-label">Testes rápidos</div>
            <button type="button" class="toggle-chip ${noPurchActive ? 'is-active' : ''}" id="btn-toggle-no-purch">Sem ganho em compras (0%)</button>
            <button type="button" class="toggle-chip ${taxStressActive ? 'is-active' : ''}" id="btn-toggle-tax-stress">Empilhamento fiscal (100%)</button>
            <button type="button" class="toggle-chip ${brmOnlyActive ? 'is-active' : ''}" id="btn-toggle-brm-only">A0+ restrita às usinas BRM</button>
          </div>

          <button type="button" class="btn-pill btn-pill--slate" id="btn-reset-sim" style="width:100%;justify-content:center;margin-top:0.75rem">Restaurar padrão</button>
        </aside>

        <div class="sim-results-pane">
          <div class="sim-live-strip motion-beat" style="--beat:1" id="sim-live-strip">${renderSimLiveStrip(results)}</div>

          <section class="card motion-beat" style="--beat:2">
            <div class="card-header">
              <h2 class="card-title">Saldo anual (c/ CAE) por cenário</h2>
              <span class="card-meta-tag">${scope.shortLabel}</span>
            </div>
            ${C.renderScenarioGroupedChart(scenariosMap)}
          </section>

          <section class="card motion-beat" style="--beat:3">
            <div class="card-header">
              <h2 class="card-title">${state.scenariosSubTab === 'breakeven' ? 'Pontos de equilíbrio' : 'Fatores de maior impacto (Tornado)'}</h2>
              <div class="mini-switch">
                <button type="button" class="mini-switch-btn ${state.scenariosSubTab === 'tornado' ? 'is-active' : ''}" data-subtab="scenariosSubTab:tornado">Tornado</button>
                <button type="button" class="mini-switch-btn ${state.scenariosSubTab === 'breakeven' ? 'is-active' : ''}" data-subtab="scenariosSubTab:breakeven">Pontos de equilíbrio</button>
              </div>
            </div>
            ${sensCardBody}
          </section>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     4. COMPARATIVO: 4 GRUPOS VS 6 GRUPOS — 4 blocos limpos (em vez de 7)
     ======================================================================== */
  function renderComparison() {
    const s4 = E.getScope('4g');
    const s6 = E.getScope('6g');
    const res4 = E.evaluateAllAlternatives(makeParams(state.scenarioId, '4g'));
    const res6 = E.evaluateAllAlternatives(makeParams(state.scenarioId, '6g'));
    state.lastCompareData = { res4, res6, baseRisk4: s4.metadata.baseHighRisk, baseRisk6: s6.metadata.baseHighRisk };
    const scenLabel = D.SCENARIO_PRESETS[state.scenarioId].label;

    const ids = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const compRows = ids
      .map((id) => {
        const a4 = res4.find((x) => x.id === id);
        const a6 = res6.find((x) => x.id === id);
        const diffBal = a6.balanceWithCaeK - a4.balanceWithCaeK;
        const drop4 = Math.round(((s4.metadata.baseHighRisk - a4.highRiskTotal) / s4.metadata.baseHighRisk) * 100);
        const drop6 = Math.round(((s6.metadata.baseHighRisk - a6.highRiskTotal) / s6.metadata.baseHighRisk) * 100);
        const costCombo4 = a4.costPerRiskComboK != null ? E.fmtBRLK(a4.costPerRiskComboK, { decimals: 1 }) : '—';
        const costCombo6 = a6.costPerRiskComboK != null ? E.fmtBRLK(a6.costPerRiskComboK, { decimals: 1 }) : '—';
        const flipsPositive = a4.balanceWithCaeK < 0 && a6.balanceWithCaeK > 0;
        return `
          <tr class="${flipsPositive ? 'row-focus' : ''}">
            <td>
              <strong>${a4.code}</strong>
              ${flipsPositive ? '<div class="cell-sub" style="color:var(--atvos-amber);font-weight:700">Positivo em 6g</div>' : ''}
            </td>
            <td class="num ${a4.balanceWithCaeK >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(a4.balanceWithCaeK, { showSign: true })}</td>
            <td class="num ${a6.balanceWithCaeK >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(a6.balanceWithCaeK, { showSign: true })}</td>
            <td class="num ${diffBal >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(diffBal, { showSign: true })}</td>
            <td class="num">${E.fmtBRLK(a4.capitalReleasedK)} / ${E.fmtBRLK(a6.capitalReleasedK)}</td>
            <td class="num">−${drop4}% / −${drop6}%</td>
            <td class="num">${costCombo4} / ${costCombo6}</td>
            <td class="num">${a4.taxImpactK > 0 ? `${E.fmtBRLK(a4.taxImpactK)} / ${E.fmtBRLK(a6.taxImpactK)}` : 'R$ 0'}</td>
          </tr>
        `;
      })
      .join('');

    const addedCards = D.SCOPE_COMPARISON.addedGroups
      .map(
        (g) => `
          <div class="added-group-card added-group-card--${g.tone}">
            <div class="added-group-head">
              <div>
                <h3 style="margin:0;font-size:0.95rem;color:var(--atvos-ink)">${g.name}</h3>
                <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.12rem">${g.profile}</div>
              </div>
              <span class="badge ${g.tone === 'orange' ? 'badge-amber' : 'badge-neutral'}">${g.materials} itens</span>
            </div>
            <div class="added-group-metrics tabular">
              <div><span>Estoque</span><strong>R$ ${g.inventoryM.toFixed(2).replace('.', ',')} mi</strong></div>
              <div><span>Consumo 25/26</span><strong>R$ ${g.consumptionM.toFixed(2).replace('.', ',')} mi</strong></div>
              <div><span>Obsoletos/slow</span><strong>${g.obsoletePct}</strong></div>
              <div><span>Sazonalidade</span><strong>${g.seasonality}</strong></div>
              <div><span>Risco alto</span><strong>${g.highRiskAtual} comb.</strong></div>
              <div><span>Fornecedores</span><strong>${g.suppliers}</strong></div>
            </div>
            <div class="added-group-rec"><strong>Tratamento:</strong> ${g.recommendation}</div>
          </div>
        `
      )
      .join('');

    const verdictRows = D.SCOPE_COMPARISON.verdicts
      .map(
        (v) => `
          <tr>
            <td><strong>${v.code}</strong></td>
            <td>${v.v4g}</td>
            <td>${v.v6g}</td>
            <td>${badgeHtml(v.changes, v.tone)}</td>
          </tr>
        `
      )
      .join('');

    let deepDiveHtml = '';
    if (state.compSubTab === 'groups') {
      deepDiveHtml = `<div class="grid-2" style="margin-bottom:0">${addedCards}</div>`;
    } else if (state.compSubTab === 'verdict') {
      deepDiveHtml = `
        <div class="grid-2" style="margin-bottom:1.1rem">
          <div class="sub-box">
            <h3 class="sub-box-title">O que muda com 6 grupos</h3>
            <ul class="clean-bullets">${D.SCOPE_COMPARISON.whatChanges.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
          <div class="sub-box">
            <h3 class="sub-box-title">O que não muda na decisão</h3>
            <ul class="clean-bullets">${D.SCOPE_COMPARISON.whatStays.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Alternativa</th>
                <th>4 Grupos (oficial)</th>
                <th>6 Grupos (ampliado)</th>
                <th>A recomendação muda?</th>
              </tr>
            </thead>
            <tbody>${verdictRows}</tbody>
          </table>
        </div>
      `;
    } else {
      deepDiveHtml = `
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Alternativa</th>
                <th class="num">Saldo 4g</th>
                <th class="num">Saldo 6g</th>
                <th class="num">Δ (6g − 4g)</th>
                <th class="num">Cap. liberado</th>
                <th class="num">Queda risco</th>
                <th class="num">Custo/comb.</th>
                <th class="num">Imposto empilh.</th>
              </tr>
            </thead>
            <tbody>${compRows}</tbody>
          </table>
        </div>
      `;
    }

    return `
      <section class="insight-strip motion-beat" style="--beat:0">
        <div class="insight-lead">
          <div class="insight-eyebrow">
            <span class="badge badge-green">Veredito mantido</span>
            <h2 class="insight-title">A recomendação não muda entre 4 e 6 grupos</h2>
          </div>
          <p class="insight-desc">Em 6 grupos o híbrido (A2) fica positivo (+R$ 0,11 mi), mas segue R$ 0,38 mi/ano abaixo da A0+ (+R$ 0,49 mi).</p>
        </div>
        <div class="insight-pills">
          <button type="button" class="btn-pill btn-pill--primary" data-switch-scope="${state.scopeId === '4g' ? '6g' : '4g'}">Abrir em ${state.scopeId === '4g' ? '6 Grupos' : '4 Grupos'}</button>
        </div>
      </section>

      <section class="kpi-grid motion-beat" style="--beat:1">
        <div class="kpi-card">
          <div class="kpi-label">Materiais analisados</div>
          <div class="kpi-value tabular">2.475 → 3.201</div>
          <div class="kpi-delta kpi-delta--pos tabular">↑ +726 itens</div>
          <div class="kpi-note">+2 grupos adicionais</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Estoque atual</div>
          <div class="kpi-value tabular">R$ 19,8 → 24,0 mi</div>
          <div class="kpi-delta kpi-delta--pos tabular">↑ +R$ 4,17 mi (+21,1%)</div>
          <div class="kpi-note">Base avaliada em 8 unidades</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Consumo 25/26</div>
          <div class="kpi-value tabular">R$ 58,4 → 72,4 mi</div>
          <div class="kpi-delta kpi-delta--pos tabular">↑ +R$ 13,98 mi</div>
          <div class="kpi-note">CNPJ próprio: 60,5%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Limiar paradas (A4)</div>
          <div class="kpi-value tabular">R$ 57 → 38 mil/ano</div>
          <div class="kpi-delta kpi-delta--neutral tabular">Empate A2: 11 → 122 km</div>
          <div class="kpi-note">Paradas evitáveis p/ Etapa 2</div>
        </div>
      </section>

      <div class="grid-2 motion-beat" style="--beat:2">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Saldo econômico: 4 vs 6 Grupos</h2>
            <span class="card-meta-tag">${scenLabel}</span>
          </div>
          ${C.renderScopeComparisonChart()}
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Redução percentual do risco</h2>
            <span class="card-meta-tag">569 vs 712 base</span>
          </div>
          ${C.renderRiskDropComparisonChart()}
        </section>
      </div>

      <section class="card motion-beat" style="--beat:3">
        <div class="card-header">
          <h2 class="card-title">${state.compSubTab === 'groups' ? 'Os 2 grupos adicionais' : state.compSubTab === 'verdict' ? 'O que muda e veredito comparado' : `Resultados lado a lado (${scenLabel})`}</h2>
          <div class="mini-switch">
            <button type="button" class="mini-switch-btn ${state.compSubTab === 'table' ? 'is-active' : ''}" data-subtab="compSubTab:table">Tabela comparativa</button>
            <button type="button" class="mini-switch-btn ${state.compSubTab === 'groups' ? 'is-active' : ''}" data-subtab="compSubTab:groups">2 grupos adicionais</button>
            <button type="button" class="mini-switch-btn ${state.compSubTab === 'verdict' ? 'is-active' : ''}" data-subtab="compSubTab:verdict">O que muda & Veredito</button>
          </div>
        </div>
        ${deepDiveHtml}
      </section>
    `;
  }

  /* ========================================================================
     5. REDE E CATEGORIAS MRO (Mapa Cartográfico Oficial IBGE)
     ======================================================================== */
  function renderGeography() {
    const scope = E.getScope(state.scopeId);
    const scoredRegions = E.evaluateRegions(state.regionWeights);
    const w = state.regionWeights;
    const weightBtns = WEIGHT_PRESETS.map(
      (wp) => `<button type="button" class="mini-switch-btn ${state.weightPresetId === wp.id ? 'is-active' : ''}" data-weight-preset="${wp.id}">${wp.label}</button>`
    ).join('');

    const regionCards = scoredRegions
      .map((reg) => {
        const cPts = reg.costScore * (w.cost / 100);
        const sPts = reg.serviceScore * (w.service / 100);
        const aPts = reg.accessScore * (w.access / 100);
        return `
          <div class="region-card ${reg.rank === 1 ? 'is-winner' : ''}">
            <div class="region-card-top">
              <strong style="font-size:0.88rem;color:var(--atvos-ink)">${reg.rank}º · ${reg.name}</strong>
              <span class="region-score tabular">${reg.weightedScore.toFixed(2).replace('.', ',')} <span style="font-size:0.72rem;font-weight:500;color:var(--text-muted)">/ 5,0</span></span>
            </div>
            <div class="region-stack">
              <div style="width:${((cPts / 5) * 100).toFixed(1)}%;background:#2C526D"></div>
              <div style="width:${((sPts / 5) * 100).toFixed(1)}%;background:#0F766E"></div>
              <div style="width:${((aPts / 5) * 100).toFixed(1)}%;background:#C96A1B"></div>
            </div>
            <div class="region-meta">
              <span>${reg.note}</span>
              <strong class="tabular" style="white-space:nowrap;color:var(--atvos-slate)">${reg.worstLegKm} km · ${E.fmtBRLK(reg.totalAnnualCostK)}/ano</strong>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <section class="card motion-beat" style="--beat:0">
        <div class="card-header">
          <h2 class="card-title">Mapa da rede Atvos (Base IBGE)</h2>
          <span class="card-meta-tag">Clique em uma unidade para inspecionar · ${scope.shortLabel}</span>
        </div>
        ${M.renderNetworkMap(state.mapMode, state.selectedNodeId, state.scopeId)}
      </section>

      <div class="grid-2 motion-beat" style="--beat:1">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Cidades candidatas · Polo Norte</h2>
            <div class="mini-switch">${weightBtns}</div>
          </div>
          <div class="inline-notice">
            <strong>Nota indicativa (Tabela 2.15):</strong> Mineiros lidera por já operar o piloto na UMV; filtros fiscal, SLA e cotações seguem pendentes.
          </div>
          <div class="region-list">${regionCards}</div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Risco de falta por categoria MRO</h2>
            <span class="card-meta-tag">${scope.shortLabel}</span>
          </div>
          ${C.renderMroCategoryCards(state.scopeId)}
        </section>
      </div>
    `;
  }

  /* ========================================================================
     6. PLANO DE AÇÃO E FONTES — 2 blocos limpos (Roadmap + Card Tabulado)
     ======================================================================== */
  function renderSources() {
    const statusMap = {
      documentado: { cls: 'badge-green', label: 'Documentado' },
      estimativa: { cls: 'badge-amber', label: 'Estimativa' },
      pendente: { cls: 'badge-red', label: 'Pendente' },
    };

    const rows = D.STUDY_SOURCES.map((s) => {
      const st = statusMap[s.status] || statusMap.estimativa;
      return `
        <tr>
          <td><strong>${s.topic}</strong></td>
          <td class="tabular">${s.value}</td>
          <td><span class="badge ${st.cls}">${st.label}</span></td>
          <td class="muted-text">${s.source}</td>
          <td>${s.nextStep}</td>
        </tr>
      `;
    }).join('');

    const roadmapHtml = D.ROADMAP_STEPS.map(
      (st, idx) => `
        <div class="step-box">
          <div class="step-num">${idx + 1}</div>
          <div style="font-size:0.72rem;font-weight:700;color:var(--atvos-teal);margin-bottom:0.2rem">${st.step} · ${st.capex}</div>
          <h3>${st.title}</h3>
          <p style="margin-bottom:0.45rem">${st.action}</p>
          <div style="font-size:0.74rem;color:var(--atvos-slate)"><strong>Critério:</strong> ${st.gate}</div>
        </div>
      `
    ).join('');

    const kpiRows = D.MONITORING_KPIS.map(
      (k) => `
        <tr>
          <td><strong>${k.name}</strong></td>
          <td class="tabular">${k.baseline}</td>
          <td class="tabular pos-text">${k.targetA0p}</td>
          <td class="tabular">${k.targetA4}</td>
          <td class="muted-text">${k.owner}</td>
        </tr>
      `
    ).join('');

    let bottomBody = '';
    if (state.sourcesSubTab === 'sources') {
      bottomBody = `
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Tema</th>
                <th>Valor adotado</th>
                <th>Status</th>
                <th>Fonte</th>
                <th>Próximo passo</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else if (state.sourcesSubTab === 'update') {
      bottomBody = `
        <div class="steps-grid">
          <div class="step-box">
            <div class="step-num">1</div>
            <h3>Edite a planilha</h3>
            <p>Escolha o cenário em <em>2_Viabilidade_Payback</em> (célula <strong>B3</strong>) e atualize as entradas em <em>1_Premissas_Fontes</em> (linhas <strong>41–76</strong> e taxas em <strong>C39:E39</strong> / <strong>G39:I39</strong>).</p>
          </div>
          <div class="step-box">
            <div class="step-num">2</div>
            <h3>Atualize o painel</h3>
            <p>Replique os novos valores em <strong>src/js/data.js</strong> (nos blocos <em>4g</em> e <em>6g</em>) e execute os testes.</p>
          </div>
          <div class="step-box">
            <div class="step-num">3</div>
            <h3>Simule e exporte</h3>
            <p>Teste os cenários, compare 4 e 6 grupos e exporte em PDF pelo botão na barra lateral.</p>
          </div>
        </div>
      `;
    } else {
      bottomBody = `
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Linha de base (A0)</th>
                <th>Meta Etapa 1 (A0+)</th>
                <th>Meta Etapa 2 (A4)</th>
                <th>Frequência e área</th>
              </tr>
            </thead>
            <tbody>${kpiRows}</tbody>
          </table>
        </div>
      `;
    }

    return `
      <section class="card motion-beat" style="--beat:0">
        <div class="card-header">
          <h2 class="card-title">Caminho proposto em 3 etapas</h2>
          <a href="./assets/Planilha_Viabilidade_CD_MRO_Atvos.xlsx" download class="btn-pill btn-pill--primary">Baixar Planilha (.xlsx)</a>
        </div>
        <div class="steps-grid">${roadmapHtml}</div>
      </section>

      <section class="card motion-beat" style="--beat:1">
        <div class="card-header">
          <h2 class="card-title">${state.sourcesSubTab === 'sources' ? 'Fontes e pontos a confirmar' : state.sourcesSubTab === 'update' ? 'Como atualizar planilha e painel' : 'Indicadores de acompanhamento'}</h2>
          <div class="mini-switch">
            <button type="button" class="mini-switch-btn ${state.sourcesSubTab === 'kpis' ? 'is-active' : ''}" data-subtab="sourcesSubTab:kpis">Indicadores e metas</button>
            <button type="button" class="mini-switch-btn ${state.sourcesSubTab === 'sources' ? 'is-active' : ''}" data-subtab="sourcesSubTab:sources">Fontes e pendências</button>
            <button type="button" class="mini-switch-btn ${state.sourcesSubTab === 'update' ? 'is-active' : ''}" data-subtab="sourcesSubTab:update">Como atualizar</button>
          </div>
        </div>
        ${bottomBody}
      </section>
    `;
  }

  function syncTopControls() {
    document.querySelectorAll('#scope-switcher [data-scope]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.scope === state.scopeId);
    });
    document.querySelectorAll('#scenario-switcher [data-scenario]').forEach((btn) => {
      btn.classList.toggle('is-active', !state.isCustom && btn.dataset.scenario === state.scenarioId);
    });
    document.querySelectorAll('#main-tabs [data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === state.activeTab);
    });
    const meta = getViewMeta();
    const tEl = document.getElementById('view-title');
    const sEl = document.getElementById('view-subtitle');
    if (tEl && meta) tEl.textContent = meta.title;
    if (sEl && meta) sEl.textContent = meta.subtitle;
  }

  function mountActiveTabCharts(results, instant) {
    if (state.activeTab === 'overview') {
      C.mountBenefitsVsCostsChart(results, instant);
    } else if (state.activeTab === 'returns') {
      const nonBase = results.filter((r) => !r.isBaseline);
      const activeDetailAlt = results.find((r) => r.id === state.detailAltId) || nonBase[0];
      C.mountPaybackChart(results, state.params.horizonYears, state.paybackMode, state.includeCentralInPayback, state.paybackView, instant);
      C.mountInvestmentDonut(activeDetailAlt, instant);
      C.mountBreakdownWaterfall(activeDetailAlt, instant);
    } else if (state.activeTab === 'scenarios') {
      const scenMap = state.lastScenariosMap || E.evaluateScenariosComparison(state.params);
      C.mountScenarioGroupedChart(scenMap, instant);
      if (state.scenariosSubTab === 'tornado') {
        const tornadoDrivers = E.computeTornadoSensitivity(state.tornadoAltId, state.params, state.isCustom);
        C.mountTornadoChart(tornadoDrivers, instant);
      }
    } else if (state.activeTab === 'comparison' && state.lastCompareData) {
      const { res4, res6, baseRisk4, baseRisk6 } = state.lastCompareData;
      C.mountScopeComparisonChart(res4, res6, instant);
      C.mountRiskDropComparisonChart(res4, res6, baseRisk4, baseRisk6, instant);
    } else if (state.activeTab === 'geography') {
      C.mountMroCategoryChart(state.scopeId, instant);
    }
  }

  function bindDynamicEvents(results) {
    const container = document.getElementById('tab-content');
    if (!container) return;

    container.querySelectorAll('[data-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [key, val] = btn.dataset.subtab.split(':');
        if (key && val) {
          state[key] = val;
          render(true);
        }
      });
    });

    container.querySelectorAll('[data-pb-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.paybackView = btn.dataset.pbView;
        render(true);
      });
    });

    container.querySelectorAll('[data-pb-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.paybackMode = btn.dataset.pbMode;
        render(true);
      });
    });

    const toggleCentral = document.getElementById('btn-toggle-central');
    if (toggleCentral) {
      toggleCentral.addEventListener('click', () => {
        state.includeCentralInPayback = !state.includeCentralInPayback;
        render(true);
      });
    }

    container.querySelectorAll('[data-detail-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.detailAltId = btn.dataset.detailAlt;
        render(true);
      });
    });

    container.querySelectorAll('[data-tornado-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tornadoAltId = btn.dataset.tornadoAlt;
        render(true);
      });
    });

    container.querySelectorAll('[data-goto-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.gotoTab;
        render(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    container.querySelectorAll('[data-switch-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scopeId = btn.dataset.switchScope;
        state.params = makeParams(state.scenarioId, state.scopeId);
        state.isCustom = false;
        state.activeTab = 'overview';
        render(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    container.querySelectorAll('.slider-input').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.dataset.param;
        state.params[key] = Number(input.value);
        state.isCustom = true;
        syncTopControls();

        const idMap = {
          freightMultiplier: 'val-freight',
          stockMultiplier: 'val-stock',
          purchasingMultiplier: 'val-purch',
          taxMultiplier: 'val-tax',
          capexMultiplier: 'val-capex',
        };
        const labelEl = document.getElementById(idMap[key]);
        if (labelEl) labelEl.textContent = `${Math.round(state.params[key] * 100)}%`;

        const liveResults = E.evaluateAllAlternatives(state.params);
        const strip = document.getElementById('sim-live-strip');
        if (strip) strip.innerHTML = renderSimLiveStrip(liveResults);

        const tornadoSlot = document.getElementById('tornado-chart-slot');
        if (tornadoSlot && state.scenariosSubTab === 'tornado') {
          const drivers = E.computeTornadoSensitivity(state.tornadoAltId, state.params, true);
          tornadoSlot.innerHTML = C.renderTornadoChart(drivers);
          C.mountTornadoChart(drivers, true);
        }
      });
    });

    const btnNoPurch = document.getElementById('btn-toggle-no-purch');
    if (btnNoPurch) {
      btnNoPurch.addEventListener('click', () => {
        state.params.purchasingMultiplier = state.params.purchasingMultiplier === 0 ? 1 : 0;
        state.isCustom = true;
        render(true);
      });
    }

    const btnTaxStress = document.getElementById('btn-toggle-tax-stress');
    if (btnTaxStress) {
      btnTaxStress.addEventListener('click', () => {
        state.params.taxMultiplier = state.params.taxMultiplier >= 1 ? 0 : 1;
        state.isCustom = true;
        render(true);
      });
    }

    const btnBrmOnly = document.getElementById('btn-toggle-brm-only');
    if (btnBrmOnly) {
      btnBrmOnly.addEventListener('click', () => {
        state.params.brmOnlyTransfer = !state.params.brmOnlyTransfer;
        state.isCustom = true;
        render(true);
      });
    }

    ['btn-reset-sim', 'btn-reset-inline'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          state.scenarioId = 'esperado';
          state.isCustom = false;
          state.params = makeParams('esperado', state.scopeId);
          render(true);
        });
      }
    });

    container.querySelectorAll('[data-map-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mapMode = btn.dataset.mapMode;
        render(true);
      });
    });

    container.querySelectorAll('[data-node-id]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selectedNodeId = el.dataset.nodeId;
        render(true);
      });
    });

    container.querySelectorAll('[data-weight-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = WEIGHT_PRESETS.find((w) => w.id === btn.dataset.weightPreset);
        if (!preset) return;
        state.weightPresetId = preset.id;
        state.regionWeights = { cost: preset.cost, service: preset.service, access: preset.access };
        render(true);
      });
    });
  }

  function render(instant) {
    C.destroyCharts();
    syncTopControls();
    const results = E.evaluateAllAlternatives(state.params);
    const container = document.getElementById('tab-content');
    if (!container) return;

    container.classList.toggle('is-instant', Boolean(instant));

    if (state.activeTab === 'overview') {
      container.innerHTML = renderOverview(results);
    } else if (state.activeTab === 'returns') {
      container.innerHTML = renderReturns(results);
    } else if (state.activeTab === 'scenarios') {
      container.innerHTML = renderScenarios(results);
    } else if (state.activeTab === 'comparison') {
      container.innerHTML = renderComparison();
    } else if (state.activeTab === 'geography') {
      container.innerHTML = renderGeography();
    } else if (state.activeTab === 'sources') {
      container.innerHTML = renderSources();
    }

    mountActiveTabCharts(results, Boolean(instant));
    bindDynamicEvents(results);
  }

  function init() {
    const validTabs = ['overview', 'returns', 'scenarios', 'comparison', 'geography', 'sources'];
    const hashTab = (window.location.hash || '').replace('#', '').trim();
    if (hashTab && validTabs.includes(hashTab)) {
      state.activeTab = hashTab;
    }
    try {
      const qs = new URLSearchParams(window.location.search);
      const qScope = qs.get('scope');
      if (qScope && D.SCOPES[qScope]) {
        state.scopeId = qScope;
      }
      const qScen = qs.get('scenario');
      if (qScen && D.SCENARIO_PRESETS[qScen]) {
        state.scenarioId = qScen;
      }
      state.params = makeParams(state.scenarioId, state.scopeId);
    } catch (_e) {
      // ignore invalid query strings
    }

    document.querySelectorAll('#scope-switcher [data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scopeId = btn.dataset.scope;
        state.isCustom = false;
        state.params = makeParams(state.scenarioId, state.scopeId);
        render(false);
      });
    });

    document.querySelectorAll('#scenario-switcher [data-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scenarioId = btn.dataset.scenario;
        state.isCustom = false;
        state.params = makeParams(state.scenarioId, state.scopeId);
        render(false);
      });
    });

    document.querySelectorAll('#main-tabs [data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        render(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const printBtn = document.getElementById('btn-print');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    render(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
