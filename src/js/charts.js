/**
 * Visualizações executivas SVG — alto impacto visual, leitura imediata e zero poluição
 */
(function (root) {
  'use strict';
  const E = root.AtvosApp.engine;
  const D = root.AtvosApp.data;

  /**
   * Gera um <path> retangular com arredondamento independente por canto
   * (permite manter base reta no eixo e pontas externas arredondadas).
   */
  function roundedBarPath(x, y, w, h, r) {
    const maxR = Math.min(w / 2, h / 2);
    const tl = Math.min(r.tl || 0, maxR);
    const tr = Math.min(r.tr || 0, maxR);
    const br = Math.min(r.br || 0, maxR);
    const bl = Math.min(r.bl || 0, maxR);
    return [
      `M ${(x + tl).toFixed(1)},${y.toFixed(1)}`,
      `H ${(x + w - tr).toFixed(1)}`,
      tr ? `Q ${(x + w).toFixed(1)},${y.toFixed(1)} ${(x + w).toFixed(1)},${(y + tr).toFixed(1)}` : '',
      `V ${(y + h - br).toFixed(1)}`,
      br ? `Q ${(x + w).toFixed(1)},${(y + h).toFixed(1)} ${(x + w - br).toFixed(1)},${(y + h).toFixed(1)}` : '',
      `H ${(x + bl).toFixed(1)}`,
      bl ? `Q ${x.toFixed(1)},${(y + h).toFixed(1)} ${x.toFixed(1)},${(y + h - bl).toFixed(1)}` : '',
      `V ${(y + tl).toFixed(1)}`,
      tl ? `Q ${x.toFixed(1)},${y.toFixed(1)} ${(x + tl).toFixed(1)},${y.toFixed(1)}` : '',
      'Z',
    ]
      .filter(Boolean)
      .join(' ');
  }

  /**
   * Mini anel SVG (Donut Gauge) para cards de KPI
   */
  function renderRingGauge(pct, color, centerText) {
    const clamped = Math.max(0, Math.min(100, pct));
    const r = 21;
    const c = 2 * Math.PI * r;
    const dash = (clamped / 100) * c;
    return `
      <svg width="54" height="54" viewBox="0 0 54 54" class="kpi-visual" aria-hidden="true">
        <circle cx="27" cy="27" r="${r}" fill="none" stroke="var(--atvos-petrol-soft)" stroke-width="5.5" />
        <circle cx="27" cy="27" r="${r}" fill="none" stroke="${color}" stroke-width="5.5" stroke-linecap="round"
          stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 27 27)" />
        <text x="27" y="30.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--atvos-ink)" class="tabular">${centerText}</text>
      </svg>
    `;
  }

  /**
   * 1A. Matriz Estratégica 2×2 (Economia Anual × Redução de Risco de Falta)
   *     Tamanho da bolha = Capital Liberado em estoque
   */
  function renderStrategicQuadrant(results) {
    const items = results.filter((r) => !r.isBaseline);
    const W = 540;
    const H = 285;
    const pad = { top: 30, right: 24, bottom: 42, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const yVals = items.map((r) => r.balanceAfterTaxK);
    const minDataY = Math.min(...yVals);
    const rawMinY = minDataY < 0 ? Math.min(-1500, minDataY) : -400;
    const rawMaxY = Math.max(1200, ...yVals);
    const padSpan = (rawMaxY - rawMinY) * 0.14;
    const niceY = computeNiceTicks(rawMinY - padSpan, rawMaxY + padSpan);
    const maxY = niceY.maxVal;
    const minY = niceY.minVal;
    const spanY = maxY - minY || 1;

    const xMax = 62;
    const xOf = (pct) => pad.left + (Math.min(xMax, Math.max(0, pct)) / xMax) * plotW;
    const yOf = (val) => pad.top + ((maxY - val) / spanY) * plotH;
    const zeroY = yOf(0);
    const midX = xOf(25);

    const yTicks = niceY.ticks;
    const centItem = items.find((r) => r.id === 'CENTRALIZADO');
    const centY = centItem ? yOf(centItem.balanceAfterTaxK) : -999;

    // Render POLO_NORTE last so the recommended bubble always stays on top
    const orderedItems = items.slice().sort((a, b) => (a.id === 'POLO_NORTE' ? 1 : b.id === 'POLO_NORTE' ? -1 : 0));

    const bubblesSvg = orderedItems
      .map((r) => {
        const dropPct = ((569 - r.highRiskTotal) / 569) * 100;
        const cx = xOf(dropPct);
        const cy = yOf(r.balanceAfterTaxK);
        const radius = 15 + (Math.min(6500, r.capitalReleasedK) / 6000) * 10;
        const isHero = r.id === 'POLO_NORTE';

        // Collision-free placement across Conservador, Esperado, Otimista & custom states
        let lx = cx;
        let ly = cy - radius - 8;
        let anchor = 'middle';
        if (r.id === 'OTIMIZADA') {
          lx = cx;
          ly = cy - radius - 8;
          anchor = 'middle';
        } else if (r.id === 'HIBRIDO') {
          lx = cx;
          ly = cy + radius + 14;
          anchor = 'middle';
        } else if (r.id === 'POLO_NORTE') {
          if (Math.abs(cy - centY) < 34 || Math.abs(cy - zeroY) < 15) {
            lx = cx;
            ly = cy - radius - 9;
            anchor = 'middle';
          } else {
            lx = cx + radius + 10;
            ly = cy + 4;
            anchor = 'start';
          }
        } else if (r.id === 'CENTRALIZADO') {
          if (r.balanceAfterTaxK > 0) {
            lx = cx;
            ly = cy + radius + 14;
            anchor = 'middle';
          } else {
            lx = cx - radius - 10;
            ly = cy + 4;
            anchor = 'end';
          }
        }

        const tooltip = `${r.shortName} · Economia: ${E.fmtBRLK(r.balanceAfterTaxK, { showSign: true })}/ano · Risco alto: −${Math.round(dropPct)}% · Capital liberado: ${E.fmtBRLK(r.capitalReleasedK)}`;

        return `
          <g>
            <title>${tooltip}</title>
            ${isHero ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(radius + 6).toFixed(1)}" fill="${r.color}" opacity="0.16" />` : ''}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${radius.toFixed(1)}" fill="${r.color}" opacity="0.9" stroke="#ffffff" stroke-width="2.5" />
            <text x="${cx.toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff" class="tabular">
              ${E.fmtBRLK(r.capitalReleasedK).replace('R$ ', '')}
            </text>
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" font-size="10.8" font-weight="${isHero ? '700' : '600'}" fill="var(--atvos-ink)" stroke="var(--bg-card)" stroke-width="4" paint-order="stroke">
              ${r.code}
            </text>
          </g>
        `;
      })
      .join('');

    return `
      <div class="legend-row">
        <span class="legend-item"><span class="legend-swatch" style="background:rgba(4,120,87,0.22);border:1px solid rgba(4,120,87,0.45)"></span>Zona ideal</span>
        <span class="legend-item"><span class="legend-swatch legend-swatch--ring"></span>Bolha = capital liberado (R$ mi)</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Matriz estratégica comparando economia anual e redução de risco de falta">
        <!-- Zona Ideal (Top-Right Quadrant) -->
        <rect x="${midX.toFixed(1)}" y="${pad.top}" width="${(W - pad.right - midX).toFixed(1)}" height="${Math.max(0, zeroY - pad.top).toFixed(1)}" rx="6" fill="var(--atvos-green)" opacity="0.065" />
        <text x="${W - pad.right - 8}" y="${pad.top + 15}" text-anchor="end" font-size="9" font-weight="700" letter-spacing="0.04em" fill="var(--atvos-green)" opacity="0.88">
          ZONA IDEAL
        </text>

        <!-- Zona Inviável (Bottom) -->
        <rect x="${pad.left}" y="${zeroY.toFixed(1)}" width="${plotW.toFixed(1)}" height="${Math.max(0, pad.top + plotH - zeroY).toFixed(1)}" fill="var(--atvos-red)" opacity="0.03" />

        <!-- Y-axis title -->
        <text x="${pad.left - 8}" y="${pad.top - 16}" text-anchor="end" font-size="9.5" font-weight="600" fill="var(--text-muted)">Economia/ano</text>

        <!-- Grid & Axes -->
        ${yTicks
          .map(
            (t) => `
          <line x1="${pad.left}" x2="${W - pad.right}" y1="${yOf(t).toFixed(1)}" y2="${yOf(t).toFixed(1)}" stroke="${Math.abs(t) < 1 ? 'var(--atvos-petrol)' : 'var(--border-light)'}" stroke-width="${Math.abs(t) < 1 ? '1.3' : '1'}" stroke-dasharray="${Math.abs(t) < 1 ? '' : '3 4'}" />
          <text x="${pad.left - 8}" y="${(yOf(t) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="var(--text-muted)" class="tabular">${Math.abs(t) < 1 ? 'R$ 0' : E.fmtBRLK(t)}</text>
        `
          )
          .join('')}

        <line x1="${midX.toFixed(1)}" x2="${midX.toFixed(1)}" y1="${pad.top}" y2="${pad.top + plotH}" stroke="var(--border)" stroke-dasharray="4 4" />

        ${[0, 15, 30, 45, 60]
          .map(
            (pct) => `
          <text x="${xOf(pct).toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="10" fill="var(--text-muted)" class="tabular">${pct === 0 ? '0%' : `−${pct}%`}</text>
        `
          )
          .join('')}
        <text x="${(pad.left + plotW / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--text-body)">
          Redução do risco de falta (%) →
        </text>

        ${bubblesSvg}
      </svg>
    `;
  }

  /**
   * 1B. Ganhos vs Custos por Alternativa (Barras Verticais Pareadas + saldo líquido alinhado)
   */
  function renderBenefitsVsCostsChart(results) {
    const items = results.filter((r) => !r.isBaseline);
    const rawMax = Math.max(1500, ...items.map((r) => Math.max(r.totalBenefitsK, r.totalOpexK + r.taxImpactK))) * 1.1;
    const maxVal = Math.ceil(rawMax / 1000) * 1000;

    const W = 540;
    const H = 285;
    const pad = { top: 30, right: 16, bottom: 48, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const yOf = (v) => pad.top + ((maxVal - v) / maxVal) * plotH;
    const baseY = pad.top + plotH;

    const groupW = plotW / items.length;
    const barW = Math.min(28, groupW * 0.27);
    const ticks = [0, maxVal * 0.25, maxVal * 0.5, maxVal * 0.75, maxVal];

    const groupsSvg = items
      .map((r, idx) => {
        const cx = pad.left + groupW * idx + groupW / 2;
        const benH = Math.max(2, baseY - yOf(r.totalBenefitsK));
        const costTot = r.totalOpexK + r.taxImpactK;
        const costH = Math.max(2, baseY - yOf(costTot));
        const net = r.balanceAfterTaxK;
        const netColor = net >= 0 ? (r.id === 'POLO_NORTE' ? '#FF8100' : '#047857') : '#DC2626';

        return `
          <g>
            <title>${r.shortName} · Ganhos: ${E.fmtBRLK(r.totalBenefitsK)} · Custos: ${E.fmtBRLK(costTot)} · Saldo: ${E.fmtBRLK(net, { showSign: true })}/ano</title>
            <path d="${roundedBarPath(cx - barW - 3, baseY - benH, barW, benH, { tl: 5, tr: 5 })}" fill="url(#atvosGreenGrad)" />
            <path d="${roundedBarPath(cx + 3, baseY - costH, barW, costH, { tl: 5, tr: 5 })}" fill="url(#atvosPetrolGrad)" />
            <text x="${cx.toFixed(1)}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-main)">${r.code}</text>
            <text x="${cx.toFixed(1)}" y="${baseY + 35}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${netColor}" class="tabular">${E.fmtBRLK(net, { showSign: true })}</text>
          </g>
        `;
      })
      .join('');

    return `
      <div class="legend-row">
        <span class="legend-item"><span class="legend-swatch" style="background:#047857"></span>Ganhos</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#3F5B70"></span>Custos + impostos</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Comparação de ganhos e custos anuais por alternativa">
        <defs>
          <linearGradient id="atvosGreenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C4D600" />
            <stop offset="100%" stop-color="#047857" />
          </linearGradient>
          <linearGradient id="atvosPetrolGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#587489" />
            <stop offset="100%" stop-color="#3F5B70" />
          </linearGradient>
        </defs>
        <text x="${pad.left - 8}" y="${pad.top - 16}" text-anchor="end" font-size="9.5" font-weight="600" fill="var(--text-muted)">R$/ano</text>
        ${ticks
          .map(
            (t) => `
          <line x1="${pad.left}" x2="${W - pad.right}" y1="${yOf(t).toFixed(1)}" y2="${yOf(t).toFixed(1)}" stroke="${t === 0 ? 'var(--atvos-petrol)' : 'var(--border-light)'}" />
          <text x="${pad.left - 8}" y="${(yOf(t) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="var(--text-muted)" class="tabular">${t === 0 ? 'R$ 0' : E.fmtBRLK(t)}</text>
        `
          )
          .join('')}
        <text x="${pad.left - 8}" y="${baseY + 35}" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--text-muted)">Saldo:</text>
        ${groupsSvg}
      </svg>
    `;
  }

  /**
   * Gera ticks redondos e limpos sempre incluindo exatamente R$ 0
   */
  function computeNiceTicks(rawMin, rawMax) {
    const span = Math.max(1000, rawMax - rawMin);
    const candidates = [250, 500, 1000, 1500, 2000, 2500, 3000];
    let step = 1000;
    for (let i = 0; i < candidates.length; i += 1) {
      const s = candidates[i];
      const count = Math.ceil(rawMax / s) - Math.floor(rawMin / s);
      if (count >= 4 && count <= 6) {
        step = s;
        break;
      }
    }
    const minTick = Math.floor(rawMin / step) * step;
    const maxTick = Math.ceil(rawMax / step) * step;
    const ticks = [];
    for (let v = minTick; v <= maxTick + 0.1; v += step) {
      ticks.push(Math.round(v));
    }
    return { minVal: minTick, maxVal: maxTick, ticks };
  }

  /**
   * 2. Curva de Retorno (Payback em 5 anos) — Escala limpa com ticks redondos,
   *    foco nas alternativas viáveis e botão discreto para incluir CD Centralizado.
   */
  function renderPaybackChart(results, horizonYears, mode, includeCentral) {
    const allSeries = results.filter((r) => !r.isBaseline);
    const visibleSeries = includeCentral ? allSeries : allSeries.filter((r) => r.id !== 'CENTRALIZADO');

    const W = 780;
    const H = 305;
    const pad = { top: 28, right: 94, bottom: 38, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const years = Array.from({ length: horizonYears + 1 }, (_, i) => i);
    const getArr = (r) => (mode === 'simple' ? r.cumulativeFlowsK : r.discountedCumulativeK);

    const visVals = visibleSeries.reduce((acc, r) => acc.concat(getArr(r)), [0]);
    const rawMin = Math.min(-750, ...visVals);
    const rawMax = Math.max(2200, ...visVals);
    const nice = computeNiceTicks(rawMin, rawMax);
    const minVal = nice.minVal;
    const maxVal = nice.maxVal;
    const span = maxVal - minVal || 1;

    const xOf = (yr) => pad.left + (yr / horizonYears) * plotW;
    const yOf = (v) => pad.top + ((maxVal - v) / span) * plotH;
    const zeroY = yOf(0);

    // Positive-only gradient area under leading alternative (from exact payback crossing to Ano 5)
    const hero = visibleSeries.find((r) => r.id === 'POLO_NORTE') || visibleSeries[0];
    const heroArr = getArr(hero);
    const heroPbYr = mode === 'simple' ? hero.simplePaybackYears : hero.discountedPaybackYears;
    let positiveAreaPath = '';
    if (heroPbYr !== null && heroPbYr > 0 && heroPbYr < horizonYears && heroArr[horizonYears] > 0) {
      const pts = [`M ${xOf(heroPbYr).toFixed(1)},${zeroY.toFixed(1)}`];
      for (let y = Math.ceil(heroPbYr); y <= horizonYears; y += 1) {
        if (heroArr[y] >= 0) {
          pts.push(`L ${xOf(y).toFixed(1)},${yOf(heroArr[y]).toFixed(1)}`);
        }
      }
      pts.push(`L ${xOf(horizonYears).toFixed(1)},${zeroY.toFixed(1)} Z`);
      positiveAreaPath = pts.join(' ');
    }

    // Clean vertical stem callout for Payback crossing
    let heroCallout = '';
    if (heroPbYr !== null && heroPbYr > 0 && heroPbYr <= horizonYears) {
      const bx = xOf(heroPbYr);
      const pillY = Math.max(pad.top + 16, zeroY - 56);
      const months = Math.round(heroPbYr * 12);
      heroCallout = `
        <g>
          <line x1="${bx.toFixed(1)}" x2="${bx.toFixed(1)}" y1="${(pillY + 12).toFixed(1)}" y2="${(zeroY - 6).toFixed(1)}" stroke="#FF8100" stroke-width="1.4" stroke-dasharray="3 2" />
          <g transform="translate(${bx.toFixed(1)}, ${pillY.toFixed(1)})">
            <rect x="-58" y="-12" width="116" height="24" rx="12" fill="#FF8100" />
            <text x="0" y="3.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff" class="tabular">Payback: ${months} meses</text>
          </g>
        </g>
      `;
    }

    // Legend row with clickable toggle chip for CD Centralizado outlier
    const legendHtml = allSeries
      .map((r) => {
        const arr = getArr(r);
        const endVal = arr[arr.length - 1];
        if (r.id === 'CENTRALIZADO') {
          return `
            <button type="button" class="legend-chip ${includeCentral ? '' : 'is-off'}" id="btn-toggle-central" title="Clique para exibir ou ocultar o CD Centralizado na escala do gráfico">
              <span class="legend-swatch legend-swatch--dot" style="background:${r.color}"></span>
              <span>${includeCentral ? 'Ocultar' : 'Mostrar'} ${r.shortName}</span>
              <strong class="tabular" style="color:${r.color}">(${E.fmtBRLK(endVal, { showSign: true })})</strong>
            </button>
          `;
        }
        return `
          <span class="legend-item">
            <span class="legend-swatch legend-swatch--dot" style="background:${r.color}"></span>
            <span>${r.shortName}</span>
            <strong class="tabular" style="color:${r.color}">(${E.fmtBRLK(endVal, { showSign: true })})</strong>
          </span>
        `;
      })
      .join('');

    const gridSvg = nice.ticks
      .map((t) => {
        const isZero = t === 0;
        const label = isZero ? 'R$ 0' : E.fmtBRLK(t, { showSign: true });
        return `
          <line x1="${pad.left}" x2="${W - pad.right}" y1="${yOf(t).toFixed(1)}" y2="${yOf(t).toFixed(1)}" stroke="${isZero ? 'var(--atvos-petrol)' : 'var(--border-light)'}" stroke-width="${isZero ? '1.5' : '1'}" />
          <text x="${pad.left - 12}" y="${(yOf(t) + 4).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="${isZero ? '700' : '500'}" fill="${isZero ? 'var(--atvos-ink)' : 'var(--text-muted)'}" class="tabular">${label}</text>
        `;
      })
      .join('');

    const yearGuidesSvg = years
      .map(
        (yr) => `
        <line x1="${xOf(yr).toFixed(1)}" x2="${xOf(yr).toFixed(1)}" y1="${pad.top}" y2="${pad.top + plotH}" stroke="var(--border-light)" />
        <text x="${xOf(yr).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--text-muted)">Ano ${yr}</text>
      `
      )
      .join('');

    // Prevent end-label collisions on right margin
    const endPositions = visibleSeries
      .map((r) => {
        const arr = getArr(r);
        const val = arr[arr.length - 1];
        return { id: r.id, color: r.color, val, rawY: yOf(val), y: yOf(val) };
      })
      .sort((a, b) => a.rawY - b.rawY);
    for (let i = 1; i < endPositions.length; i += 1) {
      if (endPositions[i].y - endPositions[i - 1].y < 16) {
        endPositions[i].y = endPositions[i - 1].y + 16;
      }
    }
    const endLabelMap = {};
    endPositions.forEach((ep) => { endLabelMap[ep.id] = ep; });

    const seriesSvg = visibleSeries
      .map((r) => {
        const arr = getArr(r);
        const pts = arr.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
        const pbYr = mode === 'simple' ? r.simplePaybackYears : r.discountedPaybackYears;
        const isHero = r.id === 'POLO_NORTE';
        const dots = arr
          .map((v, i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="${isHero ? 4.2 : 3.4}" fill="var(--bg-card)" stroke="${r.color}" stroke-width="2.3" />`)
          .join('');
        const pbDot =
          pbYr !== null && pbYr > 0 && pbYr <= horizonYears
            ? `<circle cx="${xOf(pbYr).toFixed(1)}" cy="${zeroY.toFixed(1)}" r="5" fill="${r.color}" stroke="#ffffff" stroke-width="2.2" />`
            : '';
        const ep = endLabelMap[r.id];
        const endLbl = ep
          ? `<text x="${W - pad.right + 10}" y="${(ep.y + 4).toFixed(1)}" font-size="10.8" font-weight="700" fill="${r.color}" class="tabular">${E.fmtBRLK(ep.val, { showSign: true })}</text>`
          : '';
        return `
          <polyline fill="none" stroke="${r.color}" stroke-width="${isHero ? '3' : '2.2'}" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
          ${dots}
          ${pbDot}
          ${endLbl}
        `;
      })
      .join('');

    const colW = plotW / Math.max(1, horizonYears);
    const hoverZonesSvg = years
      .map(
        (yr) =>
          `<rect class="pb-hover-zone" data-year="${yr}" x="${Math.max(pad.left, xOf(yr) - colW / 2).toFixed(1)}" y="${pad.top}" width="${colW.toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair" />`
      )
      .join('');

    return `
      <div class="legend-row" style="align-items:center;margin-bottom:0.85rem">${legendHtml}</div>
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Curva de retorno do investimento">
        <defs>
          <linearGradient id="atvosAreaGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FF8100" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#FF8100" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <!-- Subtle positive return zone shading -->
        <rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${Math.max(0, zeroY - pad.top).toFixed(1)}" fill="var(--atvos-green)" opacity="0.03" />

        ${gridSvg}
        ${yearGuidesSvg}
        ${positiveAreaPath ? `<path d="${positiveAreaPath}" fill="url(#atvosAreaGlow)" />` : ''}
        ${seriesSvg}
        ${heroCallout}
        ${hoverZonesSvg}
      </svg>
      <div class="hover-readout tabular" id="payback-readout">
        <span class="muted-text">Passe o cursor sobre os anos para consultar o saldo acumulado.</span>
      </div>
    `;
  }

  /**
   * 3. Composição do Resultado Anual (Barras horizontais limpas)
   */
  function renderBreakdownBars(alternative) {
    const gains = [
      { label: 'Economia de estoque', val: alternative.stockEconomyK, kind: 'pos' },
      { label: 'Ganhos em compras', val: alternative.purchasingGainK, kind: 'pos' },
      { label: 'Frete de entrada', val: alternative.inboundFreightReliefK, kind: 'pos' },
    ].filter((r) => Math.abs(r.val) > 0.5);

    const costs = [
      { label: 'Equipe, espaço e sistemas', val: -alternative.teamCostK, kind: 'neg' },
      { label: 'Estrutura e sistemas', val: -alternative.occupancyCostK, kind: 'neg' },
      { label: 'Frete de saída', val: -alternative.outboundFreightK, kind: 'neg' },
      { label: 'Impostos (CNPJs)', val: -alternative.taxImpactK, kind: 'neg' },
    ].filter((r) => Math.abs(r.val) > 0.5);

    const allRows = gains.concat(costs);
    const maxAbs = Math.max(200, ...allRows.map((r) => Math.abs(r.val)), Math.abs(alternative.balanceAfterTaxK));
    const netPos = alternative.balanceAfterTaxK >= 0;

    const renderRow = (r) => {
      const wPct = Math.max(2, (Math.abs(r.val) / maxAbs) * 100);
      const color = r.kind === 'pos' ? '#047857' : '#3F5B70';
      return `
        <div class="breakdown-row">
          <span class="breakdown-label">${r.label}</span>
          <div class="breakdown-track"><div class="breakdown-fill" style="width:${wPct.toFixed(1)}%;background:${color}"></div></div>
          <span class="breakdown-val tabular" style="color:${color}">${E.fmtBRLK(r.val, { showSign: true })}</span>
        </div>
      `;
    };

    const divider = gains.length && costs.length ? '<div class="breakdown-divider"></div>' : '';

    return `
      <div class="breakdown-list">
        ${gains.map(renderRow).join('')}
        ${divider}
        ${costs.map(renderRow).join('')}
        <div class="breakdown-total">
          <strong style="font-size:0.84rem;color:var(--atvos-ink)">Saldo anual líquido</strong>
          <strong class="tabular" style="font-size:1.02rem;color:${netPos ? '#FF8100' : '#DC2626'}">${E.fmtBRLK(alternative.balanceAfterTaxK, { showSign: true })}/ano</strong>
        </div>
      </div>
    `;
  }

  /**
   * 4. Donut Chart Interativo — Composição do Investimento Inicial (colunas rígidas)
   */
  function renderInvestmentDonut(alternative) {
    const parts = [
      { label: 'Imóvel e obra', val: alternative.capexSpaceK, color: '#1E293B' },
      { label: 'Equipamentos', val: alternative.capexEquipmentK, color: '#3F5B70' },
      { label: 'Sistemas', val: alternative.capexSystemsK, color: '#0284C7' },
      { label: 'Implantação', val: alternative.capexTransitionK, color: '#047857' },
      { label: 'Contingência', val: alternative.contingencyK, color: '#FFA500', tip: '15% sobre o CAPEX base' },
      { label: 'Capital de giro', val: alternative.workingCapitalK, color: '#FF681A' },
    ].filter((p) => p.val > 0.1);

    const total = parts.reduce((s, p) => s + p.val, 0) || 1;
    const r = 56;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    const slices = parts
      .map((p) => {
        const frac = p.val / total;
        const len = frac * circ;
        const pct = Math.round(frac * 100);
        const slice = `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${p.color}" stroke-width="20" stroke-dasharray="${Math.max(1, len - 1.5).toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 80 80)"><title>${p.label}: ${E.fmtBRLK(p.val)} (${pct}%)</title></circle>`;
        offset += len;
        return slice;
      })
      .join('');

    const legendRows = parts
      .map((p) => {
        const pct = Math.round((p.val / total) * 100);
        const titleAttr = p.tip ? ` title="${p.tip}"` : '';
        return `
          <div class="donut-legend-row"${titleAttr}>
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
        <svg class="donut-svg" width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Composição do investimento inicial de ${alternative.name}">
          <circle cx="80" cy="80" r="${r}" fill="none" stroke="var(--atvos-petrol-soft)" stroke-width="20" />
          ${slices}
          <text x="80" y="74" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.04em" fill="var(--text-muted)">TOTAL</text>
          <text x="80" y="94" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--atvos-ink)" class="tabular">${E.fmtBRLK(total)}</text>
        </svg>
        <div class="donut-legend">${legendRows}</div>
      </div>
    `;
  }

  /**
   * 5. Cenários Agrupados (Conservador · Esperado · Otimista)
   */
  function renderScenarioGroupedChart(scenariosMap) {
    const ids = ['POLO_NORTE', 'OTIMIZADA', 'HIBRIDO', 'COMPLETO', 'CENTRALIZADO'];
    const rows = ids.map((id) => {
      const d = scenariosMap.desfavoravel.find((x) => x.id === id);
      const e = scenariosMap.esperado.find((x) => x.id === id);
      const f = scenariosMap.favoravel.find((x) => x.id === id);
      return { id, name: e.shortName, desf: d.balanceAfterTaxK, esp: e.balanceAfterTaxK, fav: f.balanceAfterTaxK };
    });

    const W = 700;
    const H = 235;
    const pad = { top: 18, right: 20, bottom: 38, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const allVals = rows.reduce((acc, r) => acc.concat([r.desf, r.esp, r.fav, 0]), []);
    const nice = computeNiceTicks(Math.min(-1500, ...allVals) * 1.05, Math.max(1500, ...allVals) * 1.08);
    const maxVal = nice.maxVal;
    const minVal = nice.minVal;
    const span = maxVal - minVal || 1;
    const yOf = (v) => pad.top + ((maxVal - v) / span) * plotH;
    const zeroY = yOf(0);
    const yTicks = nice.ticks;
    const groupW = plotW / rows.length;
    const barW = Math.min(26, groupW * 0.2);

    const gridSvg = yTicks
      .map((t) => {
        const isZ = Math.abs(t) < 1;
        return `
          <line x1="${pad.left}" x2="${W - pad.right}" y1="${yOf(t).toFixed(1)}" y2="${yOf(t).toFixed(1)}" stroke="${isZ ? 'var(--atvos-petrol)' : 'var(--border-light)'}" stroke-width="${isZ ? '1.3' : '1'}" />
          <text x="${pad.left - 10}" y="${(yOf(t) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="var(--text-muted)" class="tabular">${isZ ? 'R$ 0' : E.fmtBRLK(t)}</text>
        `;
      })
      .join('');

    const groupsSvg = rows
      .map((r, idx) => {
        const cx = pad.left + groupW * idx + groupW / 2;
        const bars = [
          { val: r.desf, color: '#DC2626', dx: -barW - 4 },
          { val: r.esp, color: '#FF8100', dx: 0 },
          { val: r.fav, color: '#047857', dx: barW + 4 },
        ]
          .map((b) => {
            const isPos = b.val >= 0;
            const y = isPos ? yOf(b.val) : zeroY;
            const h = Math.max(2, Math.abs(yOf(b.val) - zeroY));
            const radii = isPos ? { tl: 5, tr: 5 } : { bl: 5, br: 5 };
            return `<path d="${roundedBarPath(cx + b.dx - barW / 2, y, barW, h, radii)}" fill="${b.color}" opacity="0.9" />`;
          })
          .join('');
        return `
          <g class="scen-group" data-scen-idx="${idx}">
            ${bars}
            <text x="${cx.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-main)">${r.name}</text>
          </g>
        `;
      })
      .join('');

    const tableRows = rows
      .map(
        (r, idx) => `
        <tr data-scen-row="${idx}">
          <td><strong>${r.name}</strong></td>
          <td class="num ${r.desf >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.desf, { showSign: true })}</td>
          <td class="num ${r.esp >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.esp, { showSign: true })}</td>
          <td class="num ${r.fav >= 0 ? 'pos-text' : 'neg-text'}">${E.fmtBRLK(r.fav, { showSign: true })}</td>
        </tr>
      `
      )
      .join('');

    return `
      <div class="legend-row">
        <span class="legend-item"><span class="legend-swatch" style="background:#DC2626"></span>Desfavorável</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#FF8100"></span>Esperado</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#047857"></span>Favorável</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Economia anual por cenário Conservador, Esperado e Otimista">
        ${gridSvg}
        ${groupsSvg}
      </svg>
      <div class="table-wrap" style="margin-top:0.8rem">
        <table class="clean-table" style="font-size:0.81rem">
          <thead>
            <tr>
              <th>Alternativa</th>
              <th class="num">Desfavorável</th>
              <th class="num">Esperado</th>
              <th class="num">Favorável</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    `;
  }

  /**
   * 6. Tornado de Sensibilidade
   */
  function renderTornadoChart(drivers) {
    if (!drivers || !drivers.length) return '';
    const baseVal = drivers[0].baseValue;
    const allVals = drivers.reduce((acc, d) => acc.concat([d.lowVal, d.highVal, baseVal]), []);
    const rawMin = Math.min(...allVals);
    const rawMax = Math.max(...allVals);
    const rawSpan = rawMax - rawMin || 500;
    const minVal = rawMin - rawSpan * 0.08;
    const maxVal = rawMax + rawSpan * 0.08;
    const span = maxVal - minVal || 1;

    const W = 700;
    const H = 195;
    const pad = { top: 10, right: 165, bottom: 26, left: 155 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const xOf = (v) => pad.left + ((v - minVal) / span) * plotW;
    const baseX = xOf(baseVal);
    const rowH = plotH / drivers.length;

    const rowsSvg = drivers
      .map((d, idx) => {
        const cy = pad.top + rowH * idx + rowH / 2;
        const barH = 14;
        const lowX = xOf(d.lowVal);
        const highX = xOf(d.highVal);
        const leftW = Math.max(0, baseX - lowX);
        const rightW = Math.max(0, highX - baseX);
        return `
          <g>
            <line x1="${pad.left}" x2="${W - pad.right}" y1="${cy}" y2="${cy}" stroke="var(--border-light)" />
            <text x="${pad.left - 12}" y="${cy + 4}" text-anchor="end" font-size="11" font-weight="600" fill="var(--text-main)">${d.label}</text>
            ${leftW > 0 ? `<path d="${roundedBarPath(lowX, cy - barH / 2, leftW, barH, { tl: 4, bl: 4 })}" fill="#DC2626" opacity="0.82" />` : ''}
            ${rightW > 0 ? `<path d="${roundedBarPath(baseX, cy - barH / 2, rightW, barH, { tr: 4, br: 4 })}" fill="#047857" opacity="0.85" />` : ''}
            <text x="${W - 4}" y="${cy + 3.5}" text-anchor="end" font-size="10" font-weight="600" fill="var(--text-body)" class="tabular">${E.fmtBRLK(d.lowVal, { showSign: true })} a ${E.fmtBRLK(d.highVal, { showSign: true })}</text>
          </g>
        `;
      })
      .join('');

    return `
      <div class="legend-row">
        <span class="legend-item"><span class="legend-swatch" style="background:#DC2626"></span>Pior cenário</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#047857"></span>Melhor cenário</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Fatores de maior impacto no resultado">
        <line x1="${baseX.toFixed(1)}" x2="${baseX.toFixed(1)}" y1="${pad.top}" y2="${pad.top + plotH}" stroke="var(--atvos-petrol)" stroke-width="1.2" />
        <text x="${baseX.toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-muted)" class="tabular">Base: ${E.fmtBRLK(baseVal, { showSign: true })}</text>
        ${rowsSvg}
      </svg>
    `;
  }

  /**
   * 7. Cards Visuais por Categoria de Material MRO
   */
  function renderMroCategoryCards() {
    const altMap = {};
    D.ALTERNATIVES_BASE.forEach((a) => { altMap[a.id] = a; });
    const maxVal = 215;

    const cards = D.MRO_GROUPS.map((g) => {
      const vAtual = altMap.ATUAL.highRiskByGroup[g.id];
      const vPolo = altMap.POLO_NORTE.highRiskByGroup[g.id];
      const vCent = altMap.CENTRALIZADO.highRiskByGroup[g.id];
      const drop = Math.round(((vAtual - vPolo) / vAtual) * 100);

      return `
        <div class="mro-card">
          <div class="mro-card-top">
            <strong style="font-size:0.88rem;color:var(--atvos-ink)">${g.label}</strong>
            <span class="mro-drop tabular">−${drop}%</span>
          </div>
          <div class="risk-track">
            <div class="risk-layer" style="top:0;bottom:0;width:${((vAtual / maxVal) * 100).toFixed(1)}%;background:#CBD5E1"></div>
            <div class="risk-layer" style="top:2px;bottom:2px;width:${((vPolo / maxVal) * 100).toFixed(1)}%;background:#FF8100"></div>
            <div class="risk-layer" style="top:5px;bottom:5px;width:${((vCent / maxVal) * 100).toFixed(1)}%;background:#3F5B70"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-muted)">
            <span>${g.modelFit}</span>
            <strong class="tabular" style="color:var(--atvos-ink);white-space:nowrap">${vAtual} → ${vPolo}</strong>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="legend-row">
        <span class="legend-item"><span class="legend-swatch" style="background:#CBD5E1"></span>Operação Atual</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#FF8100"></span>Núcleo no Polo Norte</span>
        <span class="legend-item"><span class="legend-swatch" style="background:#3F5B70"></span>CD Centralizado</span>
      </div>
      <div class="mro-grid">${cards}</div>
    `;
  }

  root.AtvosApp.charts = {
    renderRingGauge,
    renderStrategicQuadrant,
    renderBenefitsVsCostsChart,
    renderPaybackChart,
    renderBreakdownBars,
    renderInvestmentDonut,
    renderScenarioGroupedChart,
    renderTornadoChart,
    renderMroCategoryCards,
  };
})(window);
