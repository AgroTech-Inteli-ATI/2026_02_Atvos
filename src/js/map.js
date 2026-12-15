/**
 * Mapa cartográfico oficial (base IBGE — Malhas UF) da malha Atvos.
 * Visualização do corredor logístico Atvos com minimapa do Brasil,
 * sincronizada com o recorte (4 ou 6 grupos) e com a topologia selecionada.
 */
(function (root) {
  'use strict';
  const D = root.AtvosApp.data;
  const E = root.AtvosApp.engine;

  const TOPOLOGIES = [
    {
      id: 'OTIMIZADA',
      label: 'A0+ Otimizada',
      desc: 'Sem CD: transferências entre usinas BRM e revisão de mínimos/máximos.',
    },
    {
      id: 'POLO_NORTE',
      label: 'A4 Polo Norte',
      desc: 'Otimização nas 8 usinas + núcleo de esporádicos na UMV para as 4 usinas BRM.',
    },
    {
      id: 'HIBRIDO',
      label: 'A2/A3 Híbrido',
      desc: 'CD menor em Chapadão do Sul para esporádicos das 8 usinas (cruza CNPJs).',
    },
    {
      id: 'CENTRALIZADO',
      label: 'A1 Centralizado',
      desc: 'CD único em Chapadão do Sul para quase todo o consumo (USL/UEL/UCP > 8h).',
    },
    {
      id: 'ATUAL',
      label: 'A0 Atual',
      desc: 'Entregas diretas de SP/MG + piloto de estoque compartilhado em UMV.',
    },
  ];

  const CORRIDOR_UFS = new Set(['MT', 'GO', 'MS', 'SP', 'MG']);

  // Posições cartográficas limpas dos rótulos das UFs (evitando colisão com pinos das usinas)
  const UF_LABELS = {
    MT: { lat: -14.1, lon: -55.8, main: true },
    GO: { lat: -15.4, lon: -49.5, main: true },
    DF: { lat: -15.78, lon: -47.9, main: false },
    MS: { lat: -20.1, lon: -55.5, main: true },
    SP: { lat: -22.2, lon: -48.6, main: true },
    MG: { lat: -18.2, lon: -44.6, main: true },
    PR: { lat: -24.4, lon: -51.6, main: false },
    RJ: { lat: -22.3, lon: -42.6, main: false },
    ES: { lat: -19.6, lon: -40.7, main: false },
    BA: { lat: -13.6, lon: -42.5, main: false },
    TO: { lat: -12.2, lon: -48.2, main: false },
    RO: { lat: -11.4, lon: -62.8, main: false },
    AM: { lat: -4.2, lon: -64.5, main: false },
    PA: { lat: -4.2, lon: -52.5, main: false },
    RS: { lat: -29.8, lon: -53.4, main: false },
    SC: { lat: -27.2, lon: -50.4, main: false },
    MA: { lat: -5.2, lon: -45.2, main: false },
    PI: { lat: -7.5, lon: -42.8, main: false },
    CE: { lat: -5.3, lon: -39.5, main: false },
    PE: { lat: -8.3, lon: -37.8, main: false },
  };

  function makeProjector(bounds, W, H, pad) {
    const midLatRad = (((bounds.latMin + bounds.latMax) / 2) * Math.PI) / 180;
    const cosLat = Math.cos(midLatRad);
    const lonSpan = (bounds.lonMax - bounds.lonMin) * cosLat;
    const latSpan = bounds.latMax - bounds.latMin;
    const availW = W - pad * 2;
    const availH = H - pad * 2;
    const scale = Math.min(availW / lonSpan, availH / latSpan);
    const usedW = lonSpan * scale;
    const usedH = latSpan * scale;
    const offX = pad + (availW - usedW) / 2;
    const offY = pad + (availH - usedH) / 2;

    return {
      scale,
      cosLat,
      project(lat, lon) {
        return {
          x: offX + (lon - bounds.lonMin) * cosLat * scale,
          y: offY + (bounds.latMax - lat) * scale,
        };
      },
    };
  }

  function statePolysToPath(polys, proj) {
    let d = '';
    for (let i = 0; i < polys.length; i += 1) {
      const rings = polys[i];
      for (let r = 0; r < rings.length; r += 1) {
        const ring = rings[r];
        if (!ring || ring.length < 3) continue;
        for (let k = 0; k < ring.length; k += 1) {
          const pt = proj.project(ring[k][1], ring[k][0]);
          d += (k === 0 ? 'M' : 'L') + pt.x.toFixed(1) + ',' + pt.y.toFixed(1);
        }
        d += 'Z';
      }
    }
    return d;
  }

  function curved(p1, p2, bend) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const cx = mx - (p2.y - p1.y) * bend;
    const cy = my + (p2.x - p1.x) * bend;
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  function renderBrazilInset(states, corridorBounds, W, H) {
    const iW = 132;
    const iH = 132;
    const brBounds = { lonMin: -74.5, lonMax: -34.0, latMin: -34.2, latMax: 5.8 };
    const proj = makeProjector(brBounds, iW, iH, 6);

    const shapes = states
      .map((st) => {
        const isCorr = CORRIDOR_UFS.has(st.uf);
        return `<path d="${statePolysToPath(st.polys, proj)}" fill="${isCorr ? '#0F766E' : '#CBD5E1'}" fill-opacity="${isCorr ? '0.32' : '0.65'}" stroke="#ffffff" stroke-width="0.55" />`;
      })
      .join('');

    const tl = proj.project(corridorBounds.latMax, corridorBounds.lonMin);
    const br = proj.project(corridorBounds.latMin, corridorBounds.lonMax);
    const rx = Math.max(2, tl.x);
    const ry = Math.max(2, tl.y);
    const rw = Math.min(iW - rx - 2, br.x - tl.x);
    const rh = Math.min(iH - ry - 2, br.y - tl.y);

    return `
      <g transform="translate(${W - iW - 14}, ${H - iH - 14})">
        <rect x="0" y="0" width="${iW}" height="${iH}" rx="10" fill="rgba(255,255,255,0.94)" stroke="#CBD5E1" stroke-width="1" />
        ${shapes}
        <rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${Math.max(8, rw).toFixed(1)}" height="${Math.max(8, rh).toFixed(1)}" rx="2" fill="rgba(15,118,110,0.12)" stroke="#0F766E" stroke-width="1.4" />
        <text x="9" y="18" font-size="12" font-weight="700" fill="#475569" letter-spacing="0.04em">BRASIL</text>
      </g>
    `;
  }

  function renderNetworkMap(mode, selectedId, scopeId) {
    const scope = E.getScope(scopeId);
    const states = root.AtvosApp.brStates || [];
    const plants = scope.plants;

    const W = 860;
    const H = 560;
    const corridorBounds = { lonMin: -57.2, lonMax: -42.1, latMin: -24.6, latMax: -14.1 };
    const bounds = corridorBounds;
    const proj = makeProjector(bounds, W, H, 4);

    const plantById = {};
    const hubById = {};
    const nodePos = {};
    plants.forEach((p) => {
      plantById[p.id] = p;
      nodePos[p.id] = proj.project(p.lat, p.lon);
    });
    D.MAP_HUBS_AND_SUPPLIERS.forEach((h) => {
      hubById[h.id] = h;
      nodePos[h.id] = proj.project(h.lat, h.lon);
    });

    // Rotas por topologia
    const routes = [];
    if (mode === 'OTIMIZADA') {
      ['UAE', 'UAT', 'UCR'].forEach((id) => routes.push({ from: 'UMV', to: id, color: '#0F766E', width: 2.1, dash: '5 4' }));
      routes.push({ from: 'SUP_SP', to: 'HUB_RIBEIRAO', color: '#0F766E', width: 1.7, dash: '3 4' });
      routes.push({ from: 'HUB_RIBEIRAO', to: 'UMV', color: '#0F766E', width: 1.5, dash: '3 4' });
    } else if (mode === 'POLO_NORTE') {
      ['UAE', 'UAT', 'UCR'].forEach((id) => routes.push({ from: 'UMV', to: id, color: '#C96A1B', width: 2.5, dash: '' }));
      routes.push({ from: 'SUP_SP', to: 'HUB_RIBEIRAO', color: '#0F766E', width: 1.7, dash: '3 4' });
      routes.push({ from: 'HUB_RIBEIRAO', to: 'UMV', color: '#0F766E', width: 1.5, dash: '3 4' });
    } else if (mode === 'HIBRIDO') {
      routes.push({ from: 'SUP_SP', to: 'HUB_CHAPADAO', color: '#2C526D', width: 1.9, dash: '5 4' });
      plants.forEach((pl) =>
        routes.push({
          from: 'HUB_CHAPADAO',
          to: pl.id,
          color: pl.isBrm ? '#2C526D' : '#C53B3B',
          width: 1.8,
          dash: pl.isBrm ? '6 3' : '3 3',
        })
      );
    } else if (mode === 'CENTRALIZADO') {
      routes.push({ from: 'SUP_SP', to: 'HUB_CHAPADAO', color: '#2C526D', width: 2.2, dash: '5 4' });
      routes.push({ from: 'SUP_MG', to: 'HUB_CHAPADAO', color: '#2C526D', width: 2, dash: '5 4' });
      plants.forEach((pl) =>
        routes.push({
          from: 'HUB_CHAPADAO',
          to: pl.id,
          color: pl.isBrm ? '#C96A1B' : '#C53B3B',
          width: 2,
          dash: pl.isBrm ? '' : '4 3',
        })
      );
    } else {
      ['UMV', 'USL', 'UCP'].forEach((id) => routes.push({ from: 'SUP_SP', to: id, color: '#64748B', width: 1.5, dash: '4 4' }));
      ['UMV', 'USL'].forEach((id) => routes.push({ from: 'SUP_MG', to: id, color: '#94A3B8', width: 1.4, dash: '3 5' }));
      ['UAE', 'UAT', 'UCR'].forEach((id) => routes.push({ from: 'UMV', to: id, color: '#0F766E', width: 2, dash: '' }));
    }

    // Estados reais do IBGE (destacando os 5 estados do corredor Atvos)
    const statesSvg = states
      .map((st) => {
        const isCorr = CORRIDOR_UFS.has(st.uf);
        const fill = isCorr ? '#FFFFFF' : '#E9EFF5';
        const stroke = isCorr ? '#B8C7D6' : '#D4DFE9';
        const sw = isCorr ? 1.25 : 0.85;
        return `<path d="${statePolysToPath(st.polys, proj)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
      })
      .join('');

    const ufLabelsSvg = Object.entries(UF_LABELS)
      .map(([uf, cfg]) => {
        if (cfg.lat > bounds.latMax - 0.5 || cfg.lat < bounds.latMin + 0.4 || cfg.lon < bounds.lonMin + 0.5 || cfg.lon > bounds.lonMax - 0.5) {
          return '';
        }
        const pt = proj.project(cfg.lat, cfg.lon);
        const isCorr = CORRIDOR_UFS.has(uf);
        const fSize = isCorr ? 26 : 16;
        return `<text x="${pt.x.toFixed(1)}" y="${pt.y.toFixed(1)}" font-size="${fSize}" font-weight="${isCorr ? '800' : '600'}" fill="${isCorr ? '#8BA0B4' : '#A0B0C0'}" opacity="${isCorr ? '0.76' : '0.66'}" text-anchor="middle" style="pointer-events:none">${uf}</text>`;
      })
      .join('');

    const routesSvg = routes
      .map(
        (rt, i) =>
          `<path d="${curved(nodePos[rt.from], nodePos[rt.to], i % 2 === 0 ? 0.11 : -0.09)}" fill="none" stroke="${rt.color}" stroke-width="${rt.width}" ${rt.dash ? `stroke-dasharray="${rt.dash}"` : ''} stroke-linecap="round" opacity="0.88" />`
      )
      .join('');

    const hubOffsets = {
      HUB_CHAPADAO: { dx: 14, dy: 21, anchor: 'start' },
      HUB_RIBEIRAO: { dx: 15, dy: 6, anchor: 'start' },
      SUP_SP: { dx: -15, dy: -8, anchor: 'end' },
      SUP_MG: { dx: -15, dy: 6, anchor: 'end' },
    };

    const hubsSvg = D.MAP_HUBS_AND_SUPPLIERS.map((h) => {
      const pt = nodePos[h.id];
      const fill = h.type === 'crossdock' ? '#0F766E' : h.type === 'supplier' ? '#2C526D' : '#C96A1B';
      const isSel = selectedId === h.id;
      const ho = hubOffsets[h.id] || { dx: 14, dy: 6, anchor: 'start' };
      const sz = 13;
      const half = sz / 2;
      return `
        <g class="map-node" data-node-id="${h.id}" transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})" style="cursor:pointer">
          <title>${h.name}/${h.uf} — ${h.role}</title>
          ${isSel ? `<circle r="16" fill="${fill}" opacity="0.22" />` : ''}
          <rect x="${(-half).toFixed(1)}" y="${(-half).toFixed(1)}" width="${sz}" height="${sz}" rx="2.5" fill="${fill}" stroke="#ffffff" stroke-width="2" />
          <text x="${ho.dx}" y="${ho.dy}" text-anchor="${ho.anchor}" font-size="16.5" font-weight="700" fill="#1E293B" stroke="#ffffff" stroke-width="5.5" paint-order="stroke">${h.name}</text>
        </g>
      `;
    }).join('');

    const offsets = {
      UMV: { dx: -15, dy: -16, anchor: 'end' },
      UAE: { dx: 15, dy: -11, anchor: 'start' },
      UAT: { dx: -15, dy: 6, anchor: 'end' },
      UCR: { dx: -15, dy: 14, anchor: 'end' },
      URC: { dx: 15, dy: 6, anchor: 'start' },
      USL: { dx: 15, dy: -7, anchor: 'start' },
      UEL: { dx: 15, dy: 15, anchor: 'start' },
      UCP: { dx: 15, dy: 6, anchor: 'start' },
    };

    const plantsSvg = plants
      .map((p) => {
        const pt = nodePos[p.id];
        const fill = p.isBrm ? '#0F766E' : '#1E3A4C';
        const isSel = selectedId === p.id;
        const off = offsets[p.id];
        const rDot = p.isPilotHub ? 10 : 8;
        return `
          <g class="map-node" data-node-id="${p.id}" transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})" style="cursor:pointer">
            <title>${p.name} (${p.id}) · ${p.city}/${p.uf} · ${p.cnpjGroup}</title>
            ${p.isPilotHub ? `<circle r="${rDot + 1}" fill="none" stroke="#0F766E" stroke-width="1.8" class="map-pulse" />` : ''}
            ${isSel ? `<circle r="${rDot + 6}" fill="${fill}" opacity="0.22" />` : ''}
            <circle r="${rDot}" fill="${fill}" stroke="#ffffff" stroke-width="2.2" />
            ${p.isPilotHub ? `<circle r="3" fill="#E6F4F1" />` : ''}
            <text x="${off.dx}" y="${off.dy}" text-anchor="${off.anchor}" font-size="18.5" font-weight="800" fill="#0F172A" stroke="#ffffff" stroke-width="6" paint-order="stroke">${p.id}</text>
          </g>
        `;
      })
      .join('');

    // Barra de escala real (1° de latitude ≈ 111 km)
    const kmRef = 300;
    const scalePx = (kmRef / 111) * proj.scale;
    const scaleSvg = `
      <g transform="translate(16, ${H - 36})" style="pointer-events:none">
        <rect x="-6" y="-21" width="${(scalePx + 92).toFixed(0)}" height="39" rx="8" fill="rgba(255,255,255,0.94)" stroke="#CBD5E1" stroke-width="1" />
        <line x1="5" y1="6" x2="${(5 + scalePx).toFixed(1)}" y2="6" stroke="#334155" stroke-width="2.4" />
        <line x1="5" y1="1" x2="5" y2="11" stroke="#334155" stroke-width="1.8" />
        <line x1="${(5 + scalePx / 2).toFixed(1)}" y1="2" x2="${(5 + scalePx / 2).toFixed(1)}" y2="10" stroke="#334155" stroke-width="1.4" />
        <line x1="${(5 + scalePx).toFixed(1)}" y1="1" x2="${(5 + scalePx).toFixed(1)}" y2="11" stroke="#334155" stroke-width="1.8" />
        <text x="5" y="-5" font-size="13" font-weight="700" fill="#334155">0</text>
        <text x="${(5 + scalePx).toFixed(1)}" y="-5" text-anchor="end" font-size="13" font-weight="700" fill="#334155">${kmRef} km</text>
        <text x="${(14 + scalePx).toFixed(1)}" y="10" font-size="12.5" font-weight="700" fill="#64748B">IBGE</text>
      </g>
    `;

    // Seta Norte limpa
    const northSvg = `
      <g transform="translate(${W - 30}, 28)" style="pointer-events:none">
        <circle cx="0" cy="0" r="16" fill="rgba(255,255,255,0.92)" stroke="#CBD5E1" stroke-width="1" />
        <path d="M0,-9 L5,4 L0,1.2 L-5,4 Z" fill="#2C526D" />
        <text x="0" y="13" text-anchor="middle" font-size="9" font-weight="800" fill="#2C526D">N</text>
      </g>
    `;

    const selPlant = plantById[selectedId];
    const selHub = hubById[selectedId];
    const activeTopo = TOPOLOGIES.find((t) => t.id === mode) || TOPOLOGIES[0];
    const is6g = scope.id === '6g';

    let inspectorHtml = '';
    if (selPlant) {
      const riskAtual = selPlant.highRiskByAlt.ATUAL;
      const riskActive = selPlant.highRiskByAlt[mode] != null ? selPlant.highRiskByAlt[mode] : selPlant.highRiskByAlt.POLO_NORTE;
      const metric1Label = is6g ? 'Consumo 34m (6g)' : 'Consumo safra (4g)';
      const metric1Val = is6g
        ? `R$ ${selPlant.consumptionHist6M.toFixed(1).replace('.', ',')} mi`
        : `R$ ${selPlant.consumption4M.toFixed(2).replace('.', ',')} mi`;
      const metric2Label = is6g ? 'Estoque atual (6g)' : 'Dist. CD único (MS)';
      const metric2Val = is6g
        ? `R$ ${selPlant.inventory6M.toFixed(2).replace('.', ',')} mi`
        : `${selPlant.distFromChapadao} km`;
      const routeLabel = mode === 'CENTRALIZADO' || mode === 'HIBRIDO' ? 'Urgência CD único' : 'Rota núcleo UMV';
      const routeVal =
        mode === 'CENTRALIZADO' || mode === 'HIBRIDO'
          ? `${selPlant.urgentSameDay ? 'Mesmo dia' : 'D+1 (>8h)'} · R$ ${selPlant.urgentTripCostK.toFixed(1).replace('.', ',')} mil`
          : selPlant.distFromMineiros == null
            ? 'Fora do núcleo'
            : selPlant.distFromMineiros === 0
              ? 'Hub (UMV)'
              : `${selPlant.distFromMineiros} km`;

      inspectorHtml = `
        <div>
          <div style="font-size:0.72rem;font-weight:700;color:var(--atvos-teal);margin-bottom:0.18rem">${selPlant.cluster} · ${selPlant.cnpjGroup}</div>
          <h3 style="margin:0 0 0.12rem;font-size:1.02rem;color:var(--atvos-ink)">${selPlant.name} (${selPlant.id})</h3>
          <div style="font-size:0.8rem;color:var(--text-muted)">${selPlant.city} / ${selPlant.uf}</div>
        </div>
        <div class="mini-metrics">
          <div class="mini-box"><span>${metric1Label}</span><strong class="tabular">${metric1Val}</strong></div>
          <div class="mini-box"><span>${metric2Label}</span><strong class="tabular">${metric2Val}</strong></div>
          <div class="mini-box"><span>${routeLabel}</span><strong class="tabular" style="font-size:0.8rem">${routeVal}</strong></div>
          <div class="mini-box"><span>Risco (${activeTopo.label.split(' ')[0]})</span><strong class="tabular" style="font-size:0.84rem;white-space:nowrap">${riskAtual}&nbsp;→&nbsp;<span style="color:var(--atvos-teal)">${riskActive}</span></strong></div>
        </div>
        <div class="map-status-tag ${selPlant.isBrm ? 'map-status-tag--brm' : 'map-status-tag--own'}">
          ${selPlant.isBrm
            ? 'Grupo BRM: participa das transferências e do núcleo no Polo Norte sem venda entre CNPJs.'
            : 'CNPJ próprio: movimentações via CD configuram venda; priorizar estoque do fornecedor local.'}
        </div>
      `;
    } else if (selHub) {
      inspectorHtml = `
        <div>
          <h3 style="margin:0 0 0.3rem;font-size:1.02rem;color:var(--atvos-ink)">${selHub.name} / ${selHub.uf}</h3>
          <p style="font-size:0.8rem;color:var(--text-body);margin:0;line-height:1.48">${selHub.role}</p>
        </div>
      `;
    }

    const pillsHtml = plants
      .map(
        (pl) => `<button type="button" class="plant-pill ${selectedId === pl.id ? 'is-active' : ''}" data-node-id="${pl.id}">${pl.id}</button>`
      )
      .join('');

    const modeBtns = TOPOLOGIES.map(
      (t) => `<button type="button" class="mini-switch-btn ${mode === t.id ? 'is-active' : ''}" data-map-mode="${t.id}">${t.label}</button>`
    ).join('');

    return `
      <div class="map-toolbar">
        <div class="mini-switch" id="map-mode-switch">${modeBtns}</div>
        <div class="legend-row" style="margin-bottom:0">
          <span class="legend-item"><span class="legend-swatch" style="background:#0F766E"></span>BRM</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#1E3A4C"></span>CNPJ próprio</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#C96A1B"></span>CD ref.</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#0F766E"></span>Consolidação SP</span>
        </div>
      </div>
      <div class="map-topo-tag" style="margin-bottom:0.75rem">${activeTopo.desc}</div>
      <div class="grid-map">
        <div class="map-canvas">
          <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Mapa geográfico oficial IBGE das 8 unidades da Atvos">
            <defs>
              <clipPath id="mapClip"><rect x="0" y="0" width="${W}" height="${H}" rx="10" /></clipPath>
              <radialGradient id="poloGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#0F766E" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#0F766E" stop-opacity="0" />
              </radialGradient>
            </defs>
            <g clip-path="url(#mapClip)">
              <rect x="0" y="0" width="${W}" height="${H}" fill="#DFE8F1" />
              ${statesSvg}
              ${ufLabelsSvg}
              <circle cx="${nodePos.UMV.x.toFixed(1)}" cy="${(nodePos.UMV.y + 8).toFixed(1)}" r="62" fill="url(#poloGlow)" />
              ${routesSvg}
              ${hubsSvg}
              ${plantsSvg}
              ${renderBrazilInset(states, corridorBounds, W, H)}
              ${scaleSvg}
              ${northSvg}
            </g>
          </svg>
        </div>
        <div class="side-panel">
          ${inspectorHtml}
          <div style="margin-top:auto;padding-top:0.75rem;border-top:1px solid var(--border)">
            <div style="font-size:0.72rem;font-weight:600;color:var(--text-muted);margin-bottom:0.45rem">Inspecionar unidade (${scope.shortLabel})</div>
            <div class="plant-pills">${pillsHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  root.AtvosApp.map = { renderNetworkMap };
})(window);
