/**
 * Visualizações executivas — Chart.js v4 (offline-safe) + componentes estruturados.
 * Paleta equilibrada 60/30/10 (petróleo profundo + verde bioenergia + âmbar contido <5%),
 * tooltips executivos escuros, gestão de ciclo de vida e respeito a prefers-reduced-motion.
 */
(function (root) {
  'use strict';
  const E = root.AtvosApp.engine;

  const FONT_FAMILY = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const PALETTE = {
    emerald: '#0F766E',
    emeraldSoft: 'rgba(15, 118, 110, 0.14)',
    petrol: '#2C526D',
    petrolSoft: 'rgba(44, 82, 109, 0.14)',
    amber: '#C96A1B',
    amberSoft: 'rgba(201, 106, 27, 0.14)',
    crimson: '#C53B3B',
    crimsonSoft: 'rgba(197, 59, 59, 0.12)',
    indigo: '#5B6AD0',
    slate: '#64748B',
    slateLight: '#CBD5E1',
    grid: '#F1F5F9',
    zeroLine: '#94A3B8',
    tick: '#8A99A8',
    tooltipBg: 'rgba(255, 255, 255, 0.98)',
    tooltipBorder: '#DCE4EE',
  };

  let activeCharts = [];

  function prefersReducedMotion() {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function destroyCharts() {
    while (activeCharts.length) {
      const ch = activeCharts.pop();
      try {
        ch.destroy();
      } catch (_e) {
        // ignore
      }
    }
  }

  function registerChart(chartInstance) {
    if (chartInstance) activeCharts.push(chartInstance);
    return chartInstance;
  }

  function getAnimationOpt(instant) {
    if (instant || prefersReducedMotion()) return false;
    return { duration: 420, easing: 'easeOutQuart' };
  }

  function fmtAxisK(val) {
    if (Math.abs(val) < 0.5) return 'R$ 0';
    const sign = val < 0 ? '−' : '';
    const abs = Math.abs(val);
    if (abs >= 1000) {
      const m = abs / 1000;
      const str = Number.isInteger(m) ? String(m) : m.toFixed(1).replace('.', ',');
      return `${sign}R$ ${str} mi`;
    }
    return `${sign}R$ ${Math.round(abs)} mil`;
  }

  function baseTooltip() {
    return {
      enabled: true,
      backgroundColor: PALETTE.tooltipBg,
      titleColor: '#0F172A',
      bodyColor: '#475569',
      footerColor: '#64748B',
      borderColor: PALETTE.tooltipBorder,
      borderWidth: 1,
      cornerRadius: 8,
      padding: 10,
      boxWidth: 8,
      boxHeight: 8,
      boxPadding: 6,
      usePointStyle: false,
      titleMarginBottom: 6,
      titleFont: { family: FONT_FAMILY, size: 12, weight: '700' },
      bodyFont: { family: FONT_FAMILY, size: 11.5, weight: '500' },
    };
  }

  function createZeroLinePlugin(axis, labelText, refValue) {
    const targetVal = refValue != null ? refValue : 0;
    return {
      id: 'atvosRefLine',
      afterDatasetsDraw(chart) {
        const scale = axis === 'x' ? chart.scales.x : chart.scales.y;
        if (!scale) return;
        const pos = scale.getPixelForValue(targetVal);
        const { top, bottom, left, right } = chart.chartArea;
        if (axis === 'x' && (pos < left || pos > right)) return;
        if (axis === 'y' && (pos < top || pos > bottom)) return;
        const ctx = chart.ctx;
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = PALETTE.zeroLine;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 4]);
        if (axis === 'x') {
          ctx.moveTo(pos, top);
          ctx.lineTo(pos, bottom);
        } else {
          ctx.moveTo(left, pos);
          ctx.lineTo(right, pos);
        }
        ctx.stroke();
        if (labelText) {
          ctx.setLineDash([]);
          ctx.fillStyle = PALETTE.petrol;
          ctx.font = `700 10px ${FONT_FAMILY}`;
          if (axis === 'x') {
            ctx.textAlign = 'center';
            ctx.fillText(labelText, pos, Math.max(12, top - 6));
          } else {
            ctx.textAlign = 'left';
            const yText = pos - top < 14 ? pos + 13 : pos - 6;
            ctx.fillText(labelText, left + 8, yText);
          }
        }
        ctx.restore();
      },
    };
  }

  function createDoughnutCenterPlugin(totalText) {
    return {
      id: 'atvosDonutCenter',
      afterDraw(chart) {
        const { ctx, chartArea } = chart;
        if (!chartArea) return;
        const cx = (chartArea.left + chartArea.right) / 2;
        const cy = (chartArea.top + chartArea.bottom) / 2;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = PALETTE.tick;
        ctx.font = `700 10px ${FONT_FAMILY}`;
        ctx.fillText('TOTAL', cx, cy - 11);
        ctx.fillStyle = '#0F1E2A';
        ctx.font = `800 15px ${FONT_FAMILY}`;
        ctx.fillText(totalText, cx, cy + 9);
        ctx.restore();
      },
    };
  }

  /**
   * 1A. Trade-off Saldo Anual × Atendimento (Barras horizontais limpas — aprovado)
   */
  function renderStrategicQuadrant(results, baseHighRisk) {
    const baseRisk = baseHighRisk || 569;
    const order = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const items = order.map((id) => results.find((r) => r.id === id)).filter(Boolean);
    const bestAlt = items.slice().sort((a, b) => b.balanceWithCaeK - a.balanceWithCaeK)[0];

    const drops = items.map((r) => ((baseRisk - r.highRiskTotal) / baseRisk) * 100);
    const maxDrop = Math.max(52, ...drops) * 1.08;

    const rowsHtml = items
      .map((r) => {
        const dropPct = ((baseRisk - r.highRiskTotal) / baseRisk) * 100;
        const barW = Math.max(4, (dropPct / maxDrop) * 100);
        const isBest = bestAlt && r.id === bestAlt.id;
        const isPos = r.balanceWithCaeK >= 0;
        const balCls = isPos ? 'tradeoff-pill--pos' : 'tradeoff-pill--neg';

        return `
          <div class="tradeoff-row ${isBest ? 'is-best' : ''}" title="${r.shortName} · Risco: ${baseRisk} → ${r.highRiskTotal} (−${Math.round(dropPct)}%) · Saldo (c/ CAE): ${E.fmtBRLK(r.balanceWithCaeK, { showSign: true })}/ano · Capital liberado: ${E.fmtBRLK(r.capitalReleasedK)}">
            <div class="tradeoff-alt">
              <span class="tradeoff-dot" style="background:${r.color}"></span>
              <div style="min-width:0">
                <div class="tradeoff-name">${r.code}</div>
                <div class="tradeoff-sub tabular">${baseRisk} → ${r.highRiskTotal}</div>
              </div>
            </div>
            <div class="tradeoff-bar-col">
              <div class="tradeoff-track">
                <div class="tradeoff-fill" style="width:${barW.toFixed(1)}%;background:${r.color}"></div>
              </div>
              <span class="tradeoff-pct tabular">−${Math.round(dropPct)}%</span>
            </div>
            <div class="tradeoff-num">
              <span class="tradeoff-pill ${balCls} tabular">${E.fmtBRLK(r.balanceWithCaeK, { showSign: true })}</span>
            </div>
            <div class="tradeoff-cap tabular">${E.fmtBRLK(r.capitalReleasedK)}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="tradeoff-chart">
        <div class="tradeoff-head">
          <span>Alternativa</span>
          <span>Queda de risco</span>
          <span class="num">Saldo/ano</span>
          <span class="num">Cap. lib.</span>
        </div>
        <div class="tradeoff-list">${rowsHtml}</div>
        <div class="tradeoff-foot">
          <span>Base atual: <strong class="tabular">${baseRisk}</strong> combinações com risco alto</span>
          <span>Maior queda de risco exige maior custo anual</span>
        </div>
      </div>
    `;
  }

  /**
   * 1B. Ganhos × Custos (c/ CAE) + Linha de Saldo Líquido (Chart.js Combo Bar + Line)
   */
  function renderBenefitsVsCostsChart() {
    return `
      <div class="chart-canvas-wrap" style="height:248px;flex:1">
        <canvas id="chart-benefits-costs" aria-label="Ganhos versus custos anuais com CAE e saldo líquido"></canvas>
      </div>
    `;
  }

  function mountBenefitsVsCostsChart(results, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-benefits-costs');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const order = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const items = order.map((id) => results.find((r) => r.id === id)).filter(Boolean);
    const labels = items.map((r) => r.code.split(' ')[0]);

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              type: 'bar',
              label: 'Ganhos anuais',
              data: items.map((r) => r.totalBenefitsK),
              backgroundColor: 'rgba(15, 118, 110, 0.85)',
              hoverBackgroundColor: '#0F766E',
              borderRadius: { topLeft: 5, topRight: 5, bottomLeft: 0, bottomRight: 0 },
              borderSkipped: 'start',
              barPercentage: 0.72,
              categoryPercentage: 0.62,
              order: 2,
            },
            {
              type: 'bar',
              label: 'Custos + CAE + impostos',
              data: items.map((r) => r.totalOpexK + r.taxImpactK + r.caeK),
              backgroundColor: 'rgba(44, 82, 109, 0.82)',
              hoverBackgroundColor: '#2C526D',
              borderRadius: { topLeft: 5, topRight: 5, bottomLeft: 0, bottomRight: 0 },
              borderSkipped: 'start',
              barPercentage: 0.72,
              categoryPercentage: 0.62,
              order: 2,
            },
            {
              type: 'line',
              label: 'Saldo líquido (c/ CAE)',
              data: items.map((r) => r.balanceWithCaeK),
              borderColor: PALETTE.amber,
              backgroundColor: PALETTE.amber,
              borderWidth: 2.2,
              pointRadius: 4.5,
              pointHoverRadius: 6.5,
              pointBackgroundColor: '#ffffff',
              pointBorderColor: PALETTE.amber,
              pointBorderWidth: 2.2,
              tension: 0.25,
              order: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                boxWidth: 10,
                boxHeight: 6,
                padding: 14,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 11, weight: '600' },
              },
            },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                title(ctx) {
                  const alt = items[ctx[0].dataIndex];
                  return `${alt.code} · ${alt.shortName}`;
                },
                labelColor(ctx) {
                  const col = ctx.dataset.borderColor || ctx.dataset.backgroundColor;
                  return {
                    borderColor: col,
                    backgroundColor: col,
                    borderWidth: 0,
                    borderRadius: 2,
                  };
                },
                label(ctx) {
                  const showSign = ctx.datasetIndex === 2;
                  return ` ${ctx.dataset.label}: ${E.fmtBRLK(ctx.parsed.y, { showSign })}/ano`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 11, weight: '700' } },
            },
            y: {
              grace: '10%',
              grid: { color: PALETTE.grid },
              border: { display: false, dash: [4, 4] },
              ticks: {
                maxTicksLimit: 6,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.5 },
                callback: (v) => fmtAxisK(v),
              },
            },
          },
        },
        plugins: [
          {
            id: 'atvosLegendPad',
            beforeInit(chart) {
              const origFit = chart.legend.fit;
              chart.legend.fit = function fit() {
                origFit.bind(chart.legend)();
                this.height += 10;
              };
            },
          },
          createZeroLinePlugin('y'),
        ],
      })
    );
  }

  /**
   * 2. Curva de Retorno / Payback (Chart.js Interactive Line + Area)
   */
  function getSeriesArray(r, mode, paybackView) {
    if (paybackView === 'withCapital') {
      return mode === 'simple' ? r.cumulativeWithCapK : r.discountedCumulativeWithCapK;
    }
    if (paybackView === 'incremental') {
      return mode === 'simple' ? r.cumulativeIncrK : r.discountedCumulativeIncrK;
    }
    return mode === 'simple' ? r.cumulativeFlowsK : r.discountedCumulativeK;
  }

  function renderPaybackChart(results, horizonYears, mode, includeCentral, paybackView) {
    const view = paybackView || 'operational';
    const allSeries = results.filter((r) => !r.isBaseline && (view !== 'incremental' || r.id !== 'OTIMIZADA'));
    const getArr = (r) => getSeriesArray(r, mode, view);

    const legendHtml = allSeries
      .map((r) => {
        const arr = getArr(r);
        const endVal = arr[arr.length - 1];
        if (r.id === 'CENTRALIZADO') {
          return `
            <button type="button" class="legend-chip ${includeCentral ? '' : 'is-off'}" id="btn-toggle-central" title="Clique para exibir ou ocultar o CD Centralizado na escala do gráfico">
              <span class="legend-line" style="background:${r.color}"></span>
              <span>${includeCentral ? 'Ocultar' : 'Mostrar'} ${r.code}</span>
              <strong class="tabular" style="color:${r.color}">${E.fmtBRLK(endVal, { showSign: true })}</strong>
            </button>
          `;
        }
        return `
          <span class="legend-item">
            <span class="legend-line" style="background:${r.color}"></span>
            <span>${r.code}</span>
            <strong class="tabular" style="color:${r.color}">${E.fmtBRLK(endVal, { showSign: true })}</strong>
          </span>
        `;
      })
      .join('');

    return `
      <div class="legend-row" style="align-items:center;margin-bottom:0.85rem">${legendHtml}</div>
      <div class="chart-canvas-wrap" style="height:295px">
        <canvas id="chart-payback" aria-label="Curva de fluxo acumulado ao longo do horizonte"></canvas>
      </div>
    `;
  }

  function mountPaybackChart(results, horizonYears, mode, includeCentral, paybackView, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-payback');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const view = paybackView || 'operational';
    const allSeries = results.filter((r) => !r.isBaseline && (view !== 'incremental' || r.id !== 'OTIMIZADA'));
    const visibleSeries = includeCentral ? allSeries : allSeries.filter((r) => r.id !== 'CENTRALIZADO');
    const getArr = (r) => getSeriesArray(r, mode, view);
    const labels = Array.from({ length: horizonYears + 1 }, (_, i) => `Ano ${i}`);

    const hero = visibleSeries
      .slice()
      .sort((a, b) => {
        const aA = getArr(a);
        const bA = getArr(b);
        return bA[bA.length - 1] - aA[aA.length - 1];
      })[0];

    const datasets = visibleSeries.map((r) => {
      const isHero = hero && r.id === hero.id;
      return {
        label: r.code,
        data: getArr(r),
        borderColor: r.color,
        backgroundColor: isHero ? 'rgba(15, 118, 110, 0.08)' : 'transparent',
        borderWidth: isHero ? 3 : 2.1,
        pointRadius: isHero ? 4.5 : 3.2,
        pointHoverRadius: 6.5,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: r.color,
        pointBorderWidth: 2.2,
        fill: isHero,
        tension: 0.2,
      };
    });

    return registerChart(
      new root.Chart(canvas, {
        type: 'line',
        data: { labels, datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 22, right: 8 } },
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                labelColor(ctx) {
                  return {
                    borderColor: ctx.dataset.borderColor,
                    backgroundColor: ctx.dataset.borderColor,
                    borderWidth: 0,
                    borderRadius: 2,
                  };
                },
                label(ctx) {
                  return ` ${ctx.dataset.label}: ${E.fmtBRLK(ctx.parsed.y, { showSign: true })}`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: PALETTE.tick, font: { family: FONT_FAMILY, size: 11, weight: '600' } },
            },
            y: {
              grace: '12%',
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: {
                color: (ctx) => (ctx.tick && Math.abs(ctx.tick.value) < 0.5 ? '#0F1E2A' : PALETTE.tick),
                font: (ctx) => ({
                  family: FONT_FAMILY,
                  size: 10.5,
                  weight: ctx.tick && Math.abs(ctx.tick.value) < 0.5 ? '700' : '500',
                }),
                callback: (v) => fmtAxisK(v),
              },
            },
          },
        },
        plugins: [createZeroLinePlugin('y')],
      })
    );
  }

  /**
   * 3. Ponte do Saldo Econômico Anual — Waterfall (Chart.js Floating Bars)
   */
  function renderBreakdownBars(alternative) {
    const netPos = alternative.balanceWithCaeK >= 0;
    return `
      <div class="legend-row" style="margin-bottom:0.55rem">
        <span class="legend-item"><span class="legend-swatch" style="background:#0F766E"></span>Ganhos</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#2C526D"></span>Custos</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#C96A1B"></span>CAE</span>
        <span class="legend-item"><span class="legend-swatch" style="background:${netPos ? '#0B5D56' : '#C53B3B'}"></span>Saldo final</span>
      </div>
      <div class="chart-canvas-wrap" style="height:232px">
        <canvas id="chart-breakdown-waterfall" aria-label="Ponte do saldo econômico anual de ${alternative.name}"></canvas>
      </div>
      <div class="waterfall-summary">
        <div>
          <span class="muted-text" style="font-size:0.75rem">Caixa operacional recorrente</span>
          <strong class="tabular ${alternative.cashRecurringK >= 0 ? 'pos-text' : 'neg-text'}" style="display:block;font-size:0.88rem">${E.fmtBRLK(alternative.cashRecurringK, { showSign: true })}/ano</strong>
        </div>
        <div style="text-align:right">
          <span class="muted-text" style="font-size:0.75rem">Saldo econômico líquido (c/ CAE)</span>
          <strong class="tabular ${netPos ? 'pos-text' : 'neg-text'}" style="display:block;font-size:1.02rem">${E.fmtBRLK(alternative.balanceWithCaeK, { showSign: true })}/ano</strong>
        </div>
      </div>
    `;
  }

  function fmtCompactDelta(val) {
    const sign = val > 0.001 ? '+' : val < -0.001 ? '−' : '';
    const abs = Math.abs(val);
    if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(2).replace('.', ',')} mi`;
    return `${sign}${Math.round(abs)} mil`;
  }

  function mountBreakdownWaterfall(alternative, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-breakdown-waterfall');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const steps = [
      { label: 'Estoque', val: alternative.stockEconomyK, kind: 'pos' },
      { label: 'Compras', val: alternative.purchasingGainK, kind: 'pos' },
      { label: 'Frete entr.', val: alternative.inboundFreightReliefK, kind: 'pos' },
      { label: 'Equipe', val: -alternative.teamCostK, kind: 'neg' },
      { label: 'Espaço', val: -alternative.occupancyCostK, kind: 'neg' },
      { label: 'Frete saída', val: -alternative.outboundFreightK, kind: 'neg' },
      { label: 'Impostos', val: -alternative.taxImpactK, kind: 'tax' },
      { label: 'CAE inv.', val: -alternative.caeK, kind: 'cae' },
    ].filter((s) => Math.abs(s.val) > 0.5);

    let running = 0;
    const floating = [];
    const colors = [];
    const rawDeltas = [];

    steps.forEach((s) => {
      const start = running;
      running += s.val;
      floating.push([Math.min(start, running), Math.max(start, running)]);
      rawDeltas.push({ label: s.label, val: s.val, start, end: running, kind: s.kind, isTotal: false });
      colors.push(
        s.kind === 'pos'
          ? 'rgba(15, 118, 110, 0.85)'
          : s.kind === 'cae'
            ? 'rgba(201, 106, 27, 0.88)'
            : s.kind === 'tax'
              ? 'rgba(197, 59, 59, 0.86)'
              : 'rgba(44, 82, 109, 0.84)'
      );
    });

    const finalBal = alternative.balanceWithCaeK;
    floating.push([Math.min(0, finalBal), Math.max(0, finalBal)]);
    rawDeltas.push({ label: 'Saldo', val: finalBal, start: 0, end: finalBal, kind: 'total', isTotal: true });
    colors.push(finalBal >= 0 ? '#0B5D56' : '#C53B3B');

    const labels = rawDeltas.map((d) => d.label);

    // Plugin McKinsey: linhas pontilhadas conectando os degraus + rótulos diretos de valor
    const waterfallDecorPlugin = {
      id: 'atvosWaterfallDecor',
      afterDatasetsDraw(chart) {
        const meta = chart.getDatasetMeta(0);
        const yScale = chart.scales.y;
        const ctx = chart.ctx;
        if (!meta || !meta.data || !yScale) return;

        ctx.save();
        // 1. Conectores pontilhados entre degraus consecutivos
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        for (let i = 0; i < rawDeltas.length - 1; i += 1) {
          const curEl = meta.data[i];
          const nextEl = meta.data[i + 1];
          if (!curEl || !nextEl) continue;
          const levelY = yScale.getPixelForValue(rawDeltas[i].end);
          const x1 = curEl.x + curEl.width / 2;
          const x2 = nextEl.x - nextEl.width / 2;
          if (x2 > x1) {
            ctx.beginPath();
            ctx.moveTo(x1, levelY);
            ctx.lineTo(x2, levelY);
            ctx.stroke();
          }
        }

        // 2. Rótulos diretos de valor em cima (ou abaixo se barra negativa total)
        ctx.setLineDash([]);
        ctx.textAlign = 'center';
        ctx.font = `700 10px ${FONT_FAMILY}`;
        for (let i = 0; i < rawDeltas.length; i += 1) {
          const el = meta.data[i];
          const item = rawDeltas[i];
          if (!el) continue;
          const topVal = Math.max(item.start, item.end);
          const botVal = Math.min(item.start, item.end);
          const yTop = yScale.getPixelForValue(topVal);
          const yBot = yScale.getPixelForValue(botVal);
          const txt = fmtCompactDelta(item.val);
          ctx.fillStyle =
            item.isTotal
              ? item.val >= 0
                ? '#0B5D56'
                : '#C53B3B'
              : item.kind === 'pos'
                ? '#0F766E'
                : item.kind === 'cae'
                  ? '#A15516'
                  : item.kind === 'tax'
                    ? '#C53B3B'
                    : '#2C526D';

          if (item.val < 0 && item.isTotal) {
            ctx.fillText(txt, el.x, yBot + 13);
          } else {
            ctx.fillText(txt, el.x, Math.max(12, yTop - 6));
          }
        }
        ctx.restore();
      },
    };

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Ponte anual',
              data: floating,
              backgroundColor: colors,
              borderRadius: (ctx) => {
                const item = rawDeltas[ctx.dataIndex];
                if (!item) return 0;
                if (item.isTotal || ctx.dataIndex === 0) {
                  return item.val >= 0
                    ? { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 }
                    : { topLeft: 0, topRight: 0, bottomLeft: 4, bottomRight: 4 };
                }
                return 2;
              },
              borderSkipped: false,
              maxBarThickness: 46,
              barPercentage: 0.62,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 22, bottom: 8 } },
          animation: getAnimationOpt(instant),
          plugins: {
            legend: { display: false },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  const item = rawDeltas[ctx.dataIndex];
                  const prefix = item.isTotal ? 'Saldo líquido' : 'Impacto';
                  return ` ${prefix}: ${E.fmtBRLK(item.val, { showSign: true })}/ano`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 10.5, weight: '600' } },
            },
            y: {
              grace: '14%',
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: {
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.2 },
                callback: (v) => fmtAxisK(v),
              },
            },
          },
        },
        plugins: [createZeroLinePlugin('y'), waterfallDecorPlugin],
      })
    );
  }

  /**
   * 4. Investimento Inicial — Chart.js Doughnut Interativo + Legenda Estruturada
   */
  function getCapexParts(alternative) {
    return [
      { label: 'Preparação do espaço', val: alternative.capexSpaceK, color: '#1E3A4C' },
      { label: 'Equipamentos', val: alternative.capexEquipmentK, color: '#2C526D' },
      { label: 'Sistemas', val: alternative.capexSystemsK, color: '#0284C7' },
      { label: 'Mudança e revisão', val: alternative.capexTransitionK, color: '#0F766E' },
      { label: 'Contingência (15%)', val: alternative.contingencyK, color: '#C96A1B' },
      { label: 'Capital de giro', val: alternative.workingCapitalK, color: '#C53B3B' },
    ].filter((p) => p.val > 0.1);
  }

  function renderInvestmentDonut(alternative) {
    const parts = getCapexParts(alternative);
    const total = parts.reduce((s, p) => s + p.val, 0) || 1;
    const legendRows = parts
      .map((p) => {
        const pct = Math.round((p.val / total) * 100);
        return `
          <div class="donut-legend-row">
            <span class="legend-swatch" style="background:${p.color}"></span>
            <span class="donut-legend-label">${p.label}</span>
            <span class="donut-legend-val tabular">${E.fmtBRLK(p.val)}</span>
            <span class="donut-legend-pct tabular">${pct}%</span>
          </div>
        `;
      })
      .join('');

    return `
      <div class="donut-wrap">
        <div style="width:196px;height:196px;position:relative;flex-shrink:0">
          <canvas id="chart-capex-donut" aria-label="Composição do investimento inicial de ${alternative.name}"></canvas>
        </div>
        <div class="donut-legend">${legendRows}</div>
      </div>
      <div class="waterfall-summary">
        <div>
          <span class="muted-text" style="font-size:0.75rem">Custo anual equivalente (CAE · ${alternative.horizonYears} anos)</span>
          <strong class="tabular" style="display:block;font-size:0.88rem;color:var(--atvos-ink)">${E.fmtBRLK(alternative.caeK)}/ano</strong>
        </div>
        <div style="text-align:right">
          <span class="muted-text" style="font-size:0.75rem">Desembolso inicial total</span>
          <strong class="tabular" style="display:block;font-size:1.02rem;color:var(--atvos-ink)">${E.fmtBRLK(alternative.totalInitialOutlayK)}</strong>
        </div>
      </div>
    `;
  }

  function mountInvestmentDonut(alternative, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-capex-donut');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const parts = getCapexParts(alternative);
    const total = parts.reduce((s, p) => s + p.val, 0) || 1;

    return registerChart(
      new root.Chart(canvas, {
        type: 'doughnut',
        data: {
          labels: parts.map((p) => p.label),
          datasets: [
            {
              data: parts.map((p) => p.val),
              backgroundColor: parts.map((p) => p.color),
              borderColor: '#ffffff',
              borderWidth: 2.5,
              hoverOffset: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          animation: getAnimationOpt(instant),
          plugins: {
            legend: { display: false },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  const pct = Math.round((ctx.parsed / total) * 100);
                  return ` ${ctx.label}: ${E.fmtBRLK(ctx.parsed)} (${pct}%)`;
                },
              },
            }),
          },
        },
        plugins: [createDoughnutCenterPlugin(E.fmtBRLK(total))],
      })
    );
  }

  /**
   * 5. Cenários Agrupados (Conservador · Esperado · Otimista) — Chart.js Grouped Bar
   */
  function renderScenarioGroupedChart(scenariosMap) {
    const ids = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const rows = ids.map((id) => {
      const d = scenariosMap.desfavoravel.find((x) => x.id === id);
      const e = scenariosMap.esperado.find((x) => x.id === id);
      const f = scenariosMap.favoravel.find((x) => x.id === id);
      const posCount = [d, e, f].filter((x) => x.balanceWithCaeK > 0).length;
      return {
        id,
        code: e.code,
        name: e.shortName,
        desf: d.balanceWithCaeK,
        esp: e.balanceWithCaeK,
        fav: f.balanceWithCaeK,
        posCount,
      };
    });

    const tableRows = rows
      .map(
        (r, idx) => `
        <tr data-scen-row="${idx}">
          <td><strong>${r.code}</strong></td>
          <td class="num ${r.desf >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.desf, { showSign: true })}</td>
          <td class="num ${r.esp >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.esp, { showSign: true })}</td>
          <td class="num ${r.fav >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.fav, { showSign: true })}</td>
          <td class="num"><span class="badge ${r.posCount === 3 ? 'badge-green' : r.posCount === 2 ? 'badge-amber' : 'badge-red'}">${r.posCount} de 3</span></td>
        </tr>
      `
      )
      .join('');

    return `
      <div class="chart-canvas-wrap" style="height:248px">
        <canvas id="chart-scenarios-grouped" aria-label="Saldo anual com CAE nos cenários Conservador, Esperado e Otimista"></canvas>
      </div>
      <div class="table-wrap" style="margin-top:0.85rem">
        <table class="clean-table" style="font-size:0.8rem">
          <thead>
            <tr>
              <th>Alternativa</th>
              <th class="num">Conservador</th>
              <th class="num">Esperado</th>
              <th class="num">Otimista</th>
              <th class="num">Positivo</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    `;
  }

  function mountScenarioGroupedChart(scenariosMap, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-scenarios-grouped');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const ids = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const labels = ids.map((id) => scenariosMap.esperado.find((x) => x.id === id).code);

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Conservador',
              data: ids.map((id) => scenariosMap.desfavoravel.find((x) => x.id === id).balanceWithCaeK),
              backgroundColor: 'rgba(197, 59, 59, 0.84)',
              borderRadius: 5,
              borderSkipped: 'start',
              barPercentage: 0.78,
              categoryPercentage: 0.68,
            },
            {
              label: 'Esperado',
              data: ids.map((id) => scenariosMap.esperado.find((x) => x.id === id).balanceWithCaeK),
              backgroundColor: 'rgba(44, 82, 109, 0.9)',
              borderRadius: 5,
              borderSkipped: 'start',
              barPercentage: 0.78,
              categoryPercentage: 0.68,
            },
            {
              label: 'Otimista',
              data: ids.map((id) => scenariosMap.favoravel.find((x) => x.id === id).balanceWithCaeK),
              backgroundColor: 'rgba(15, 118, 110, 0.88)',
              borderRadius: 5,
              borderSkipped: 'start',
              barPercentage: 0.78,
              categoryPercentage: 0.68,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                boxWidth: 12,
                boxHeight: 8,
                padding: 14,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 11, weight: '600' },
              },
            },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  return ` ${ctx.dataset.label}: ${E.fmtBRLK(ctx.parsed.y, { showSign: true })}/ano`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 10.8, weight: '600' } },
            },
            y: {
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: {
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.5 },
                callback: (v) => fmtAxisK(v),
              },
            },
          },
        },
        plugins: [createZeroLinePlugin('y')],
      })
    );
  }

  /**
   * 6. Tornado de Sensibilidade (Chart.js Floating Horizontal Bar)
   */
  function renderTornadoChart(drivers) {
    if (!drivers || !drivers.length) {
      return '<p class="muted-text" style="font-size:0.82rem;margin:0.5rem 0">Sem variáveis com impacto relevante nos parâmetros atuais.</p>';
    }
    const h = Math.max(180, 56 + drivers.length * 40);
    return `
      <div class="chart-canvas-wrap" style="height:${h}px">
        <canvas id="chart-tornado" aria-label="Tornado de sensibilidade dos fatores de maior impacto"></canvas>
      </div>
    `;
  }

  function mountTornadoChart(drivers, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-tornado');
    if (!canvas || !drivers || !drivers.length || typeof root.Chart === 'undefined') return null;

    const baseVal = drivers[0].baseValue;
    const labels = drivers.map((d) => d.label);

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Pior cenário',
              data: drivers.map((d) => [Math.min(d.lowVal, baseVal), baseVal]),
              backgroundColor: 'rgba(197, 59, 59, 0.82)',
              borderRadius: { topLeft: 4, bottomLeft: 4, topRight: 0, bottomRight: 0 },
              borderSkipped: false,
              barThickness: 16,
            },
            {
              label: 'Melhor cenário',
              data: drivers.map((d) => [baseVal, Math.max(d.highVal, baseVal)]),
              backgroundColor: 'rgba(15, 118, 110, 0.86)',
              borderRadius: { topRight: 4, bottomRight: 4, topLeft: 0, bottomLeft: 0 },
              borderSkipped: false,
              barThickness: 16,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 18 } },
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                boxWidth: 12,
                boxHeight: 8,
                padding: 14,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 11, weight: '600' },
              },
            },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  const d = drivers[ctx.dataIndex];
                  if (ctx.datasetIndex === 0) {
                    return ` Pior caso: ${E.fmtBRLK(d.lowVal, { showSign: true })}/ano`;
                  }
                  return ` Melhor caso: ${E.fmtBRLK(d.highVal, { showSign: true })}/ano`;
                },
                afterBody(ctx) {
                  const d = drivers[ctx[0].dataIndex];
                  return `Amplitude total: ${E.fmtBRLK(d.spread)}/ano`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: {
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.5 },
                callback: (v) => fmtAxisK(v),
              },
            },
            y: {
              stacked: true,
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 11, weight: '600' } },
            },
          },
        },
        plugins: [createZeroLinePlugin('x', `Base: ${E.fmtBRLK(baseVal, { showSign: true })}`, baseVal)],
      })
    );
  }

  /**
   * 7. Risco de Falta por Categoria MRO (Chart.js Grouped Horizontal Bar + chips de modelo)
   */
  function renderMroCategoryCards(scopeId) {
    const scope = E.getScope(scopeId);
    const h = scope.mroGroups.length > 4 ? 290 : 225;
    const fitChips = scope.mroGroups
      .map(
        (g) => `
          <div class="mro-fit-chip" title="${g.note || ''}">
            <strong>${g.label}</strong>
            <span>${g.modelFit}</span>
          </div>
        `
      )
      .join('');

    return `
      <div class="chart-canvas-wrap" style="height:${h}px">
        <canvas id="chart-mro-categories" aria-label="Risco de falta por categoria de material MRO"></canvas>
      </div>
      <div class="mro-fit-grid">${fitChips}</div>
    `;
  }

  function mountMroCategoryChart(scopeId, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-mro-categories');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const scope = E.getScope(scopeId);
    const altMap = {};
    scope.alternatives.forEach((a) => {
      altMap[a.id] = a;
    });
    const labels = scope.mroGroups.map((g) => g.label);

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'A0 Atual',
              data: scope.mroGroups.map((g) => altMap.ATUAL.highRiskByGroup[g.id]),
              backgroundColor: '#CBD5E1',
              borderRadius: { topRight: 4, bottomRight: 4, topLeft: 0, bottomLeft: 0 },
              borderSkipped: 'start',
            },
            {
              label: 'A4 Polo Norte',
              data: scope.mroGroups.map((g) => altMap.POLO_NORTE.highRiskByGroup[g.id]),
              backgroundColor: 'rgba(201, 106, 27, 0.85)',
              borderRadius: { topRight: 4, bottomRight: 4, topLeft: 0, bottomLeft: 0 },
              borderSkipped: 'start',
            },
            {
              label: 'A2 Híbrido',
              data: scope.mroGroups.map((g) => altMap.HIBRIDO.highRiskByGroup[g.id]),
              backgroundColor: 'rgba(15, 118, 110, 0.86)',
              borderRadius: { topRight: 4, bottomRight: 4, topLeft: 0, bottomLeft: 0 },
              borderSkipped: 'start',
            },
            {
              label: 'A1 Centralizado',
              data: scope.mroGroups.map((g) => altMap.CENTRALIZADO.highRiskByGroup[g.id]),
              backgroundColor: 'rgba(44, 82, 109, 0.88)',
              borderRadius: { topRight: 4, bottomRight: 4, topLeft: 0, bottomLeft: 0 },
              borderSkipped: 'start',
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 18 } },
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                boxWidth: 11,
                boxHeight: 8,
                padding: 12,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.5, weight: '600' },
              },
            },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  return ` ${ctx.dataset.label}: ${ctx.parsed.x} comb. risco alto`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: { color: PALETTE.tick, font: { family: FONT_FAMILY, size: 10.5 } },
            },
            y: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 10.8, weight: '600' } },
            },
          },
        },
      })
    );
  }

  /**
   * 8. Comparativo 4 Grupos vs 6 Grupos — Saldo Econômico (Chart.js Grouped Bar)
   */
  function renderScopeComparisonChart() {
    return `
      <div class="chart-canvas-wrap" style="height:260px">
        <canvas id="chart-scope-balance" aria-label="Comparação do saldo econômico anual entre 4 e 6 grupos"></canvas>
      </div>
    `;
  }

  function mountScopeComparisonChart(res4g, res6g, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-scope-balance');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const ids = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const labels = ids.map((id) => res4g.find((x) => x.id === id).code);

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: '4 Grupos (oficial)',
              data: ids.map((id) => res4g.find((x) => x.id === id).balanceWithCaeK),
              backgroundColor: 'rgba(44, 82, 109, 0.88)',
              borderRadius: 5,
              borderSkipped: 'start',
              barPercentage: 0.76,
              categoryPercentage: 0.66,
            },
            {
              label: '6 Grupos (ampliado)',
              data: ids.map((id) => res6g.find((x) => x.id === id).balanceWithCaeK),
              backgroundColor: 'rgba(15, 118, 110, 0.86)',
              borderRadius: 5,
              borderSkipped: 'start',
              barPercentage: 0.76,
              categoryPercentage: 0.66,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                boxWidth: 12,
                boxHeight: 8,
                padding: 14,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 11, weight: '600' },
              },
            },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  return ` ${ctx.dataset.label}: ${E.fmtBRLK(ctx.parsed.y, { showSign: true })}/ano`;
                },
                afterBody(ctx) {
                  const id = ids[ctx[0].dataIndex];
                  const d = res6g.find((x) => x.id === id).balanceWithCaeK - res4g.find((x) => x.id === id).balanceWithCaeK;
                  return `Diferença (6g − 4g): ${E.fmtBRLK(d, { showSign: true })}/ano`;
                },
              },
            }),
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 10.6, weight: '600' } },
            },
            y: {
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: {
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.5 },
                callback: (v) => fmtAxisK(v),
              },
            },
          },
        },
        plugins: [createZeroLinePlugin('y')],
      })
    );
  }

  /**
   * 9. Comparativo 4 Grupos vs 6 Grupos — Redução Percentual de Risco (Chart.js Horizontal Bar)
   */
  function renderRiskDropComparisonChart() {
    return `
      <div class="chart-canvas-wrap" style="height:260px">
        <canvas id="chart-scope-risk" aria-label="Comparação percentual da redução do risco alto entre 4 e 6 grupos"></canvas>
      </div>
    `;
  }

  function mountRiskDropComparisonChart(res4g, res6g, baseRisk4, baseRisk6, instant) {
    const canvas = typeof document !== 'undefined' && document.getElementById('chart-scope-risk');
    if (!canvas || typeof root.Chart === 'undefined') return null;

    const ids = ['OTIMIZADA', 'POLO_NORTE', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const labels = ids.map((id) => res4g.find((x) => x.id === id).code);

    return registerChart(
      new root.Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: `4 Grupos (base: ${baseRisk4})`,
              data: ids.map((id) => Math.round(((baseRisk4 - res4g.find((x) => x.id === id).highRiskTotal) / baseRisk4) * 100)),
              backgroundColor: 'rgba(44, 82, 109, 0.88)',
              borderRadius: { topRight: 5, bottomRight: 5, topLeft: 0, bottomLeft: 0 },
              borderSkipped: 'start',
            },
            {
              label: `6 Grupos (base: ${baseRisk6})`,
              data: ids.map((id) => Math.round(((baseRisk6 - res6g.find((x) => x.id === id).highRiskTotal) / baseRisk6) * 100)),
              backgroundColor: 'rgba(15, 118, 110, 0.86)',
              borderRadius: { topRight: 5, bottomRight: 5, topLeft: 0, bottomLeft: 0 },
              borderSkipped: 'start',
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 18 } },
          animation: getAnimationOpt(instant),
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                boxWidth: 12,
                boxHeight: 8,
                padding: 14,
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 11, weight: '600' },
              },
            },
            tooltip: Object.assign(baseTooltip(), {
              callbacks: {
                label(ctx) {
                  return ` ${ctx.dataset.label}: −${ctx.parsed.x}% no risco alto`;
                },
              },
            }),
          },
          scales: {
            x: {
              max: 60,
              grid: { color: PALETTE.grid },
              border: { display: false },
              ticks: {
                color: PALETTE.tick,
                font: { family: FONT_FAMILY, size: 10.5 },
                callback: (v) => (v === 0 ? '0%' : `−${v}%`),
              },
            },
            y: {
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#0F1E2A', font: { family: FONT_FAMILY, size: 10.6, weight: '600' } },
            },
          },
        },
      })
    );
  }

  root.AtvosApp.charts = {
    destroyCharts,
    renderStrategicQuadrant,
    renderBenefitsVsCostsChart,
    mountBenefitsVsCostsChart,
    renderPaybackChart,
    mountPaybackChart,
    getSeriesArray,
    renderBreakdownBars,
    mountBreakdownWaterfall,
    renderInvestmentDonut,
    mountInvestmentDonut,
    renderScenarioGroupedChart,
    mountScenarioGroupedChart,
    renderTornadoChart,
    mountTornadoChart,
    renderMroCategoryCards,
    mountMroCategoryChart,
    renderScopeComparisonChart,
    mountScopeComparisonChart,
    renderRiskDropComparisonChart,
    mountRiskDropComparisonChart,
  };
})(window);
