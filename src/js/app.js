/**
 * Controlador principal — Dashboard Executivo de Viabilidade MRO (Atvos)
 */
(function (root) {
  'use strict';
  const D = root.AtvosApp.data;
  const E = root.AtvosApp.engine;
  const C = root.AtvosApp.charts;
  const M = root.AtvosApp.map;

  const VIEW_META = {
    overview: {
      title: 'Visão Geral',
      subtitle: '8 unidades Atvos · Safra 25/26',
    },
    returns: {
      title: 'Investimento e Payback',
      subtitle: 'Horizonte de 5 anos · TMA 13,5% a.a.',
    },
    scenarios: {
      title: 'Cenários e Simulador',
      subtitle: 'Sensibilidade e teste de premissas',
    },
    geography: {
      title: 'Mapa e Regiões',
      subtitle: 'Malha logística, Polo Norte e categorias MRO',
    },
    sources: {
      title: 'Dados e Fontes',
      subtitle: 'Premissas, status e guia de atualização',
    },
  };

  const WEIGHT_PRESETS = [
    { id: 'padrao', label: 'Padrão', cost: 50, service: 30, access: 20 },
    { id: 'servico', label: 'Serviço', cost: 40, service: 40, access: 20 },
    { id: 'custo', label: 'Custo', cost: 60, service: 20, access: 20 },
  ];

  const state = {
    activeTab: 'overview',
    scenarioId: 'esperado',
    isCustom: false,
    paybackMode: 'simple',
    includeCentralInPayback: false,
    detailAltId: 'POLO_NORTE',
    tornadoAltId: 'POLO_NORTE',
    mapMode: 'POLO_NORTE',
    selectedNodeId: 'UMV',
    weightPresetId: 'padrao',
    regionWeights: { cost: 50, service: 30, access: 20 },
    params: makeParams('esperado'),
  };

  function makeParams(scenId) {
    const m = D.SCENARIO_PRESETS[scenId].multipliers;
    return {
      scenarioId: scenId,
      stockMultiplier: m.stockReduction,
      purchasingMultiplier: m.purchasingGain,
      freightMultiplier: m.freightCost,
      capexMultiplier: m.capexFactor,
      taxMultiplier: m.taxFactor,
      economicRate: m.economicRate,
      waccRate: D.FINANCIAL_DEFAULTS.waccRate,
      horizonYears: D.FINANCIAL_DEFAULTS.horizonYears,
      year1Ramp: D.FINANCIAL_DEFAULTS.year1Ramp,
    };
  }

  function badgeHtml(verdict, tone) {
    return `<span class="badge badge-${tone}">${verdict}</span>`;
  }

  function renderOverview(results) {
    const nonBase = results.filter((r) => !r.isBaseline);
    const bestAlt = nonBase.slice().sort((a, b) => b.balanceWithCaeK - a.balanceWithCaeK)[0];
    const altOtim = results.find((r) => r.id === 'OTIMIZADA');
    const altCent = results.find((r) => r.id === 'CENTRALIZADO');
    const regions = E.evaluateRegions(state.regionWeights);
    const topReg = regions.find((r) => r.rank === 1);

    const riskDrop = Math.round(((569 - bestAlt.highRiskTotal) / 569) * 100);
    const stockFreedPct = Math.round((bestAlt.capitalReleasedK / D.MODEL_METADATA.baseInventoryK) * 100);
    const pbPosPct =
      bestAlt.simplePaybackYears != null
        ? Math.min(96, Math.max(6, (bestAlt.simplePaybackYears / state.params.horizonYears) * 100))
        : 0;
    const econAdvantagePct =
      altOtim.balanceAfterTaxK > 0 && bestAlt.balanceAfterTaxK > 0
        ? Math.min(100, Math.round((bestAlt.balanceAfterTaxK / Math.max(bestAlt.balanceAfterTaxK, altOtim.balanceAfterTaxK, 1)) * 100))
        : 65;

    const maxCap = Math.max(1, ...nonBase.map((r) => r.capitalReleasedK));
    const deltaVsOtim = bestAlt.balanceAfterTaxK - altOtim.balanceAfterTaxK;
    const deltaVsCent = bestAlt.balanceAfterTaxK - altCent.balanceAfterTaxK;

    const insightPillsHtml =
      bestAlt.id === 'POLO_NORTE'
        ? `
          <span class="insight-pill">Referência do piloto: <strong>UMV / Mineiros</strong></span>
          <span class="insight-pill tabular">vs Otimizada: <strong class="pos-text">${E.fmtBRLK(deltaVsOtim, { showSign: true })}/ano</strong></span>
          <span class="insight-pill tabular">vs Centralizado: <strong class="pos-text">${E.fmtBRLK(deltaVsCent, { showSign: true })}/ano</strong></span>
        `
        : `
          <span class="insight-pill tabular">Economia: <strong class="${bestAlt.balanceAfterTaxK >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(bestAlt.balanceAfterTaxK, { showSign: true })}/ano</strong></span>
          <span class="insight-pill tabular">vs Centralizado: <strong class="pos-text">${E.fmtBRLK(deltaVsCent, { showSign: true })}/ano</strong></span>
        `;

    const tableRows = results
      .map((r) => {
        const capPct = r.isBaseline ? 0 : Math.round((r.capitalReleasedK / maxCap) * 100);
        const bTone = r.id === bestAlt.id ? 'orange' : r.verdictTone;
        return `
          <tr class="${r.id === bestAlt.id ? 'row-focus' : ''}">
            <td>
              <div style="display:flex;align-items:center;gap:0.55rem">
                <span style="width:9px;height:9px;border-radius:50%;background:${r.color};flex-shrink:0"></span>
                <div>
                  <strong>${r.shortName}</strong>
                  <div class="cell-sub">${r.tagline}</div>
                </div>
              </div>
            </td>
            <td class="num">${r.isBaseline ? '—' : E.fmtBRLK(r.totalInitialOutlayK)}</td>
            <td class="num">${r.isBaseline ? '—' : E.fmtBRLK(r.totalOpexK + r.taxImpactK)}</td>
            <td class="num ${r.balanceAfterTaxK > 0 ? 'pos-text' : r.balanceAfterTaxK < 0 ? 'neg-text' : 'muted-text'}">${r.isBaseline ? 'Base' : E.fmtBRLK(r.balanceAfterTaxK, { showSign: true })}</td>
            <td class="num">
              ${r.isBaseline
                ? '—'
                : `<div class="inline-bar-cell">
                    <div class="inline-bar-mini"><span style="width:${capPct}%;background:${r.color}"></span></div>
                    <span>${E.fmtBRLK(r.capitalReleasedK)}</span>
                  </div>`}
            </td>
            <td class="num" style="font-weight:700">${state.paybackMode === 'discounted' && state.activeTab === 'returns' ? (r.discountedPaybackYears == null ? 'Sem retorno no horizonte' : Math.ceil(r.discountedPaybackYears*12)+' meses') : r.paybackLabel}</td>
            <td class="num">${r.highRiskTotal}</td>
            <td>${badgeHtml(r.verdict, bTone)}</td>
          </tr>
        `;
      })
      .join('');

    return `
      <section class="card"><p><strong>Estimativa indicativa, dezembro/2026.</strong> Financeiro e risco: quatro grupos (pneus, filtros, lubrificantes e rolamentos); risco em 4.262 combinações. O saldo econômico inclui custo de oportunidade; o payback usa apenas caixa operacional, sem capital liberado. Tributos e giro não validados estão excluídos do caso-base.</p></section>
      <!-- 4 KPIs principais -->
      <section class="kpi-grid" aria-label="Principais indicadores">
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Saldo econômico antes do CAE</div>
            <div class="kpi-value tabular" style="color:${bestAlt.balanceAfterTaxK >= 0 ? 'var(--atvos-green)' : 'var(--atvos-red)'}">${E.fmtBRLK(bestAlt.balanceAfterTaxK, { showSign: true })}</div>
          </div>
          <div>
            <div class="kpi-meter-track" style="margin-bottom:0.35rem">
              <div class="kpi-meter-fill" style="width:${econAdvantagePct}%;background:${bestAlt.balanceAfterTaxK >= 0 ? 'var(--atvos-green)' : 'var(--atvos-red)'}"></div>
            </div>
            <div class="kpi-note">${bestAlt.shortName} · líquido</div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-head">
            <div>
              <div class="kpi-label">Capital liberado</div>
              <div class="kpi-value tabular">${E.fmtBRLK(bestAlt.capitalReleasedK)}</div>
            </div>
            ${C.renderRingGauge(stockFreedPct, '#3F5B70', `${stockFreedPct}%`)}
          </div>
          <div class="kpi-note">De R$ 19,79 mi · efeito único</div>
        </div>

        <div class="kpi-card">
          <div>
            <div class="kpi-label">Payback</div>
            <div class="kpi-value kpi-value--compact tabular">${bestAlt.paybackLabel}</div>
          </div>
          <div>
            <div class="kpi-timeline-rail">
              ${pbPosPct > 0 ? `<div class="kpi-timeline-fill" style="width:${pbPosPct.toFixed(0)}%"></div><div class="kpi-timeline-pin" style="left:${pbPosPct.toFixed(0)}%"></div>` : ''}
            </div>
            <div class="kpi-timeline-ticks tabular">
              <span>Ano 0</span>
              <span>Inv. ${E.fmtBRLK(bestAlt.totalInitialOutlayK)}</span>
              <span>Ano ${state.params.horizonYears}</span>
            </div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-head">
            <div>
              <div class="kpi-label">Risco de falta</div>
              <div class="kpi-value tabular">−${569 - bestAlt.highRiskTotal} itens</div>
            </div>
            ${C.renderRingGauge(riskDrop, '#FF681A', `−${riskDrop}%`)}
          </div>
          <div class="kpi-note">569 → ${bestAlt.highRiskTotal} com risco alto · prazo de referência ${String(bestAlt.waitDays).replace('.', ',')} d</div>
        </div>
      </section>

      <!-- Barra de decisão rápida (zero parágrafo) -->
      <section class="insight-strip">
        <div class="insight-lead">
          <span class="badge badge-orange">Mais favorável</span>
          <h2 class="insight-title">${bestAlt.shortName}</h2>
        </div>
        <div class="insight-pills">
          ${insightPillsHtml}
          ${state.isCustom ? '<button type="button" class="btn-pill btn-pill--slate" id="btn-reset-inline">Restaurar</button>' : ''}
        </div>
      </section>

      <!-- Dois gráficos principais simétricos lado a lado -->
      <div class="grid-2">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Ganhos × <span>Custos anuais</span></h2>
          </div>
          ${C.renderBenefitsVsCostsChart(results)}
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Economia × <span>Atendimento</span></h2>
          </div>
          ${C.renderStrategicQuadrant(results)}
        </section>
      </div>

      <!-- Tabela comparativa compacta -->
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Comparação das <span>alternativas</span></h2>
        </div>
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Alternativa</th>
                <th class="num">Inv. inicial</th>
                <th class="num">Custo/ano</th>
                <th class="num">Economia/ano</th>
                <th class="num">Cap. liberado</th>
                <th class="num">Payback</th>
                <th class="num">Risco alto</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderReturns(results) {
    const nonBase = results.filter((r) => !r.isBaseline);
    const activeDetailAlt = results.find((r) => r.id === state.detailAltId) || nonBase[1];

    const detailBtns = nonBase
      .map((a) => `<button type="button" class="mini-switch-btn ${state.detailAltId === a.id ? 'is-active' : ''}" data-detail-alt="${a.id}">${a.code}</button>`)
      .join('');

    const cashRows = nonBase
      .map((r) => {
        const arr = state.paybackMode === 'simple' ? r.cumulativeFlowsK : r.discountedCumulativeK;
        const cols = arr
          .map((v) => `<td class="num ${v >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(v, { showSign: true })}</td>`)
          .join('');
        return `
          <tr class="${r.id === 'POLO_NORTE' ? 'row-focus' : ''}">
            <td><strong>${r.shortName}</strong></td>
            ${cols}
            <td class="num" style="font-weight:700">${r.paybackLabel}</td>
          </tr>
        `;
      })
      .join('');

    return `
      <section class="card"><p>Payback operacional indicativo: exclui o capital liberado e seu custo de oportunidade. Liberação do estoque linear em 12 meses. Custos e ganhos em compras desde o mês 1. Valores publicados arredondados podem divergir dos resultados detalhados da equipe.</p><div class="table-wrap"><table class="clean-table"><thead><tr><th>Alternativa</th><th>Caixa recorrente / ano</th><th>Saldo econômico com CAE / ano</th><th>Capital único</th></tr></thead><tbody>${nonBase.map(r=>`<tr><td>${r.shortName}</td><td>${E.fmtBRLK(r.cashRecurringK,{showSign:true})}</td><td>${E.fmtBRLK(r.balanceWithCaeK,{showSign:true})}</td><td>${E.fmtBRLK(r.capitalReleasedK)}</td></tr>`).join('')}</tbody></table></div></section>
      <!-- Curva de Payback -->
      <section class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Curva de retorno <span>(${state.params.horizonYears} anos)</span></h2>
            <p class="card-desc">Ano 0 = investimento · perdas evitadas crescem durante os 12 meses iniciais · TMA ${E.fmtPct(state.params.waccRate)} a.a.</p>
          </div>
          <div class="mini-switch" id="payback-mode-switch">
            <button type="button" class="mini-switch-btn ${state.paybackMode === 'simple' ? 'is-active' : ''}" data-pb-mode="simple">Fluxo simples</button>
            <button type="button" class="mini-switch-btn ${state.paybackMode === 'discounted' ? 'is-active' : ''}" data-pb-mode="discounted">Valor presente</button>
          </div>
        </div>
        ${C.renderPaybackChart(results, state.params.horizonYears, state.paybackMode, state.includeCentralInPayback)}
      </section>

      <!-- Seletor único sincronizado para os dois cards de composição -->
      <div class="section-bar">
        <span class="section-bar-label">Detalhamento por alternativa</span>
        <div class="mini-switch">${detailBtns}</div>
      </div>

      <div class="grid-2">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Investimento <span>inicial</span></h2>
            <span class="card-meta-tag">${activeDetailAlt.code} · Ano 0</span>
          </div>
          ${C.renderInvestmentDonut(activeDetailAlt)}
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Composição do <span>saldo anual</span></h2>
            <span class="card-meta-tag">${activeDetailAlt.code}</span>
          </div>
          ${C.renderBreakdownBars(activeDetailAlt)}
        </section>
      </div>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Fluxo acumulado <span>ano a ano</span></h2>
          <span class="card-meta-tag">${state.paybackMode === 'simple' ? 'Fluxo simples' : 'Valor presente'} · reais de 2026</span>
        </div>
        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Alternativa</th>
                <th class="num">Ano 0</th>
                <th class="num">Ano 1</th>
                <th class="num">Ano 2</th>
                <th class="num">Ano 3</th>
                <th class="num">Ano 4</th>
                <th class="num">Ano 5</th>
                <th class="num">Payback</th>
              </tr>
            </thead>
            <tbody>${cashRows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderSimLiveStrip(results) {
    const order = ['POLO_NORTE', 'OTIMIZADA', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    return order
      .map((id) => {
        const r = results.find((x) => x.id === id);
        const isPos = r.balanceAfterTaxK >= 0;
        return `
          <div class="sim-live-card" style="border-top-color:${r.color}">
            <div class="sim-live-name">${r.shortName}</div>
            <div class="sim-live-val tabular" style="color:${isPos ? 'var(--atvos-green)' : 'var(--atvos-red)'}">${E.fmtBRLK(r.balanceAfterTaxK, { showSign: true })}/ano</div>
            <div class="sim-live-sub tabular">Payback: ${r.paybackLabel}</div>
          </div>
        `;
      })
      .join('');
  }

  function renderScenarios(results) {
    const scenariosMap = E.evaluateScenariosComparison(state.params);
    const tornadoDrivers = E.computeTornadoSensitivity(state.tornadoAltId, state.params);
    const tornadoBtns = ['POLO_NORTE', 'HIBRIDO', 'CENTRALIZADO']
      .map((id) => {
        const alt = results.find((r) => r.id === id);
        return `<button type="button" class="mini-switch-btn ${state.tornadoAltId === id ? 'is-active' : ''}" data-tornado-alt="${id}">${alt.code}</button>`;
      })
      .join('');

    return `
      <div class="grid-sim">
        <aside class="card">
          <div class="card-header">
            <h2 class="card-title">Ajustar <span>premissas</span></h2>
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Frete e distribuição</span>
              <span class="slider-val tabular" id="val-freight">${Math.round(state.params.freightMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="freightMultiplier" min="0.5" max="1.8" step="0.05" value="${state.params.freightMultiplier}" />
            <div class="slider-hint">Maior peso no CD único</div>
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
            <input type="range" class="slider-input" data-param="taxMultiplier" min="0" max="3.0" step="0.1" value="${state.params.taxMultiplier}" />
            <div class="slider-hint">0% = excluído. 100% = estresse de empilhamento da Tabela 2.7, sem parecer fiscal.</div>
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span class="slider-label">Investimento inicial</span>
              <span class="slider-val tabular" id="val-capex">${Math.round(state.params.capexMultiplier * 100)}%</span>
            </div>
            <input type="range" class="slider-input" data-param="capexMultiplier" min="0.7" max="1.5" step="0.05" value="${state.params.capexMultiplier}" />
          </div>

          <button type="button" class="btn-pill btn-pill--slate" id="btn-reset-sim" style="width:100%;justify-content:center;margin-top:0.25rem">Restaurar padrão</button>
        </aside>

        <div>
          <div class="sim-live-strip" id="sim-live-strip">${renderSimLiveStrip(results)}</div>

          <section class="card">
            <div class="card-header">
              <h2 class="card-title">Economia anual por <span>cenário</span></h2>
            </div>
            ${C.renderScenarioGroupedChart(scenariosMap)}
          </section>

          <section class="card">
            <div class="card-header">
              <h2 class="card-title">Fatores de <span>maior impacto</span></h2>
              <div class="mini-switch">${tornadoBtns}</div>
            </div>
            <div id="tornado-chart-slot">${C.renderTornadoChart(tornadoDrivers)}</div>
          </section>
        </div>
      </div>
    `;
  }

  function renderGeography() {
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
              <strong style="font-size:0.92rem;color:var(--atvos-slate)">${reg.rank}º · ${reg.name}</strong>
              <span class="region-score tabular">${reg.weightedScore.toFixed(2).replace('.', ',')} <span style="font-size:0.74rem;font-weight:500;color:var(--text-muted)">/ 5,0</span></span>
            </div>
            <div class="region-stack">
              <div style="width:${((cPts / 5) * 100).toFixed(1)}%;background:#3F5B70"></div>
              <div style="width:${((sPts / 5) * 100).toFixed(1)}%;background:#FF681A"></div>
              <div style="width:${((aPts / 5) * 100).toFixed(1)}%;background:#C4D600"></div>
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
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Mapa da rede <span>Atvos</span></h2>
          <span class="card-meta-tag">Clique em uma unidade para inspecionar</span>
        </div>
        ${M.renderNetworkMap(state.mapMode, state.selectedNodeId)}
      </section>

      <div class="grid-2">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Cidades candidatas · <span>Polo Norte</span></h2>
            <div class="mini-switch">${weightBtns}</div>
          </div>
          <div class="legend-row">
            <span class="legend-item"><span class="legend-swatch" style="background:#3F5B70"></span>Custo (${w.cost}%)</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#FF681A"></span>Atendimento (${w.service}%)</span>
            <span class="legend-item"><span class="legend-swatch" style="background:#C4D600"></span>Acesso (${w.access}%)</span>
          </div>
          <p>Ranking suspenso: custos, notas, parecer fiscal e SLA não foram validados. A UMV é a referência do piloto, sem seleção definitiva de região.</p><div class="region-list">${regionCards}</div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Risco de falta por <span>categoria MRO</span></h2>
            <span class="card-meta-tag">Indicador operacional</span>
          </div>
          ${C.renderMroCategoryCards()}
        </section>
      </div>
    `;
  }

  function renderSources() {
    const rows = D.STUDY_SOURCES.map(
      (s) => `
      <tr>
        <td><strong>${s.topic}</strong></td>
        <td class="tabular">${s.value}</td>
        <td><span class="badge ${s.status === 'documentado' ? 'badge-green' : 'badge-amber'}">${s.status === 'confirmado' ? 'Documentado no estudo' : 'A validar'}</span></td>
        <td class="muted-text">${s.source}</td>
        <td>${s.nextStep}</td>
      </tr>
    `
    ).join('');

    return `
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Como atualizar <span>planilha e painel</span></h2>
          <a href="./assets/Planilha_Viabilidade_CD_MRO_Atvos.xlsx" download class="btn-pill btn-pill--orange">Baixar Planilha (.xlsx)</a>
        </div>
        <div class="steps-grid">
          <div class="step-box">
            <div class="step-num">1</div>
            <h3>Edite a planilha</h3>
            <p>Altere as células azuis na aba <em>1_Premissas_Fontes</em>. Os cálculos e gráficos são vinculados às entradas.</p>
          </div>
          <div class="step-box">
            <div class="step-num">2</div>
            <h3>Atualize o painel</h3>
            <p>Replique os novos valores em <strong>src/js/data.js</strong> e recarregue o navegador.</p>
          </div>
          <div class="step-box">
            <div class="step-num">3</div>
            <h3>Simule e exporte</h3>
            <p>Teste os cenários e salve em PDF pelo botão na barra lateral.</p>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Fontes e <span>pontos a confirmar</span></h2>
        </div>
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
      </section>
    `;
  }

  function syncTopControls() {
    document.querySelectorAll('#scenario-switcher [data-scenario]').forEach((btn) => {
      btn.classList.toggle('is-active', !state.isCustom && btn.dataset.scenario === state.scenarioId);
    });
    document.querySelectorAll('#main-tabs [data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === state.activeTab);
    });
    const meta = VIEW_META[state.activeTab];
    const tEl = document.getElementById('view-title');
    const sEl = document.getElementById('view-subtitle');
    if (tEl && meta) tEl.textContent = meta.title;
    if (sEl && meta) sEl.textContent = meta.subtitle;
  }

  function bindDynamicEvents(results) {
    const container = document.getElementById('tab-content');
    if (!container) return;

    const pbReadout = document.getElementById('payback-readout');
    if (pbReadout) {
      const series = results.filter((r) => !r.isBaseline);
      const getArr = (r) => (state.paybackMode === 'simple' ? r.cumulativeFlowsK : r.discountedCumulativeK);
      container.querySelectorAll('.pb-hover-zone').forEach((zone) => {
        zone.addEventListener('mouseenter', () => {
          const yr = Number(zone.dataset.year);
          const parts = series
            .map((r) => `<span><strong style="color:${r.color}">${r.shortName}:</strong> ${E.fmtBRLK(getArr(r)[yr], { showSign: true })}</span>`)
            .join('');
          pbReadout.innerHTML = `<strong>Acumulado no Ano ${yr}:</strong> ${parts}`;
        });
        zone.addEventListener('mouseleave', () => {
          pbReadout.innerHTML = '<span class="muted-text">Passe o cursor sobre os anos para consultar o saldo acumulado.</span>';
        });
      });
    }

    container.querySelectorAll('[data-pb-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.paybackMode = btn.dataset.pbMode;
        render();
      });
    });

    const toggleCentral = document.getElementById('btn-toggle-central');
    if (toggleCentral) {
      toggleCentral.addEventListener('click', () => {
        state.includeCentralInPayback = !state.includeCentralInPayback;
        render();
      });
    }

    container.querySelectorAll('[data-detail-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.detailAltId = btn.dataset.detailAlt;
        render();
      });
    });

    container.querySelectorAll('[data-tornado-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tornadoAltId = btn.dataset.tornadoAlt;
        render();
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
        if (tornadoSlot) {
          tornadoSlot.innerHTML = C.renderTornadoChart(E.computeTornadoSensitivity(state.tornadoAltId, state.params));
        }
      });
    });

    ['btn-reset-sim', 'btn-reset-inline'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          state.scenarioId = 'esperado';
          state.isCustom = false;
          state.params = makeParams('esperado');
          render();
        });
      }
    });

    container.querySelectorAll('[data-scen-row]').forEach((tr) => {
      tr.addEventListener('mouseenter', () => tr.classList.add('row-focus'));
      tr.addEventListener('mouseleave', () => tr.classList.remove('row-focus'));
    });

    container.querySelectorAll('[data-map-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mapMode = btn.dataset.mapMode;
        render();
      });
    });

    container.querySelectorAll('[data-node-id]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selectedNodeId = el.dataset.nodeId;
        render();
      });
    });

    container.querySelectorAll('[data-weight-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = WEIGHT_PRESETS.find((w) => w.id === btn.dataset.weightPreset);
        if (!preset) return;
        state.weightPresetId = preset.id;
        state.regionWeights = { cost: preset.cost, service: preset.service, access: preset.access };
        render();
      });
    });
  }

  function render() {
    syncTopControls();
    const results = E.evaluateAllAlternatives(state.params);
    const container = document.getElementById('tab-content');
    if (!container) return;

    if (state.activeTab === 'overview') {
      container.innerHTML = renderOverview(results);
    } else if (state.activeTab === 'returns') {
      container.innerHTML = renderReturns(results);
    } else if (state.activeTab === 'scenarios') {
      container.innerHTML = renderScenarios(results);
    } else if (state.activeTab === 'geography') {
      container.innerHTML = renderGeography();
    } else if (state.activeTab === 'sources') {
      container.innerHTML = renderSources();
    }

    bindDynamicEvents(results);
  }

  function init() {
    const hashTab = (window.location.hash || '').replace('#', '').trim();
    if (hashTab && VIEW_META[hashTab]) {
      state.activeTab = hashTab;
    }
    try {
      const qs = new URLSearchParams(window.location.search);
      const qScen = qs.get('scenario');
      if (qScen && D.SCENARIO_PRESETS[qScen]) {
        state.scenarioId = qScen;
        state.params = makeParams(qScen);
      }
    } catch (_e) {
      // ignore invalid query strings
    }

    document.querySelectorAll('#scenario-switcher [data-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scenarioId = btn.dataset.scenario;
        state.isCustom = false;
        state.params = makeParams(state.scenarioId);
        render();
      });
    });

    document.querySelectorAll('#main-tabs [data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const printBtn = document.getElementById('btn-print');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
