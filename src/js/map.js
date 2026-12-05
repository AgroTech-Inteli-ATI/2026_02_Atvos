/**
 * Mapa geográfico estilizado da malha Atvos (MT · GO · MS · SP · MG)
 * Contornos reais simplificados dos estados + rotas direcionais + pulso no polo de Mineiros
 */
(function (root) {
  'use strict';
  const D = root.AtvosApp.data;

  const TOPOLOGIES = [
    {
      id: 'POLO_NORTE',
      label: 'Polo Norte + SP',
      desc: '4 unidades BRM (mesmo CNPJ) + consolidação em Ribeirão Preto',
    },
    {
      id: 'CENTRALIZADO',
      label: 'CD Centralizado',
      desc: 'CD único em Chapadão do Sul atendendo as 8 unidades (múltiplos CNPJs)',
    },
    {
      id: 'ATUAL',
      label: 'Operação Atual',
      desc: 'Entregas diretas de SP e MG + piloto em Morro Vermelho',
    },
  ];

  const LON_MIN = -56.2;
  const LON_MAX = -42.8;
  const LAT_MAX = -16.2;
  const LAT_MIN = -24.4;
  const W = 740;
  const H = 430;
  const PAD = 22;

  function project(lat, lon) {
    return {
      x: PAD + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (W - PAD * 2),
      y: PAD + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (H - PAD * 2),
    };
  }

  function polyPath(coords) {
    return (
      coords
        .map((c, idx) => {
          const p = project(c[0], c[1]);
          return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        })
        .join(' ') + ' Z'
    );
  }

  // Stylized simplified geographic polygons for the 5 states in the Atvos corridor
  const STATE_POLYGONS = [
    {
      uf: 'MT',
      labelPos: [-16.9, -54.7],
      coords: [[-16.2, -56.2], [-16.2, -52.3], [-17.5, -53.2], [-17.9, -53.5], [-17.6, -55.2], [-17.8, -56.2]],
    },
    {
      uf: 'GO',
      labelPos: [-17.1, -49.7],
      coords: [[-16.2, -52.3], [-16.2, -47.2], [-17.3, -47.3], [-18.3, -47.9], [-18.5, -49.5], [-19.4, -50.8], [-19.0, -51.7], [-18.1, -52.9], [-17.5, -53.2]],
    },
    {
      uf: 'MS',
      labelPos: [-20.5, -53.3],
      coords: [[-17.6, -55.2], [-17.9, -53.5], [-18.1, -52.9], [-19.0, -51.7], [-19.5, -51.0], [-20.8, -51.6], [-22.1, -52.6], [-23.4, -53.9], [-24.0, -55.2], [-22.6, -56.2], [-17.8, -56.2]],
    },
    {
      uf: 'SP',
      labelPos: [-22.6, -49.1],
      coords: [[-19.8, -50.8], [-20.0, -47.6], [-21.4, -46.6], [-22.6, -45.2], [-23.5, -45.0], [-24.4, -47.2], [-24.4, -49.2], [-23.1, -50.2], [-22.6, -52.4], [-22.1, -52.6], [-20.8, -51.6]],
    },
    {
      uf: 'MG',
      labelPos: [-18.6, -45.3],
      coords: [[-16.2, -47.2], [-16.2, -42.8], [-21.8, -42.8], [-22.6, -45.2], [-21.4, -46.6], [-20.0, -47.6], [-19.8, -50.8], [-19.4, -50.8], [-18.5, -49.5], [-18.3, -47.9], [-17.3, -47.3]],
    },
  ];

  function curved(p1, p2, bend) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const cx = mx - (p2.y - p1.y) * bend;
    const cy = my + (p2.x - p1.x) * bend;
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  function renderNetworkMap(mode, selectedId) {
    const plantById = {};
    const hubById = {};
    const nodePos = {};
    D.ATVOS_PLANTS.forEach((p) => {
      plantById[p.id] = p;
      nodePos[p.id] = project(p.lat, p.lon);
    });
    D.MAP_HUBS_AND_SUPPLIERS.forEach((h) => {
      hubById[h.id] = h;
      nodePos[h.id] = project(h.lat, h.lon);
    });

    const routes = [];
    if (mode === 'POLO_NORTE') {
      ['UAE', 'UAT', 'UCR'].forEach((id) => routes.push({ from: 'UMV', to: id, color: '#FF8100', width: 2.6, dash: '' }));
      routes.push({ from: 'SUP_SP', to: 'HUB_RIBEIRAO', color: '#047857', width: 3.2, dash: '' });
      ['UMV', 'URC', 'USL', 'UCP'].forEach((id) => routes.push({ from: 'HUB_RIBEIRAO', to: id, color: '#10B981', width: 1.9, dash: '6 4' }));
    } else if (mode === 'CENTRALIZADO') {
      routes.push({ from: 'SUP_SP', to: 'HUB_CHAPADAO', color: '#3F5B70', width: 2.3, dash: '5 4' });
      routes.push({ from: 'SUP_MG', to: 'HUB_CHAPADAO', color: '#3F5B70', width: 2.1, dash: '5 4' });
      D.ATVOS_PLANTS.forEach((pl) =>
        routes.push({ from: 'HUB_CHAPADAO', to: pl.id, color: pl.isBrm ? '#FF8100' : '#DC2626', width: 2.1, dash: pl.isBrm ? '' : '4 3' })
      );
    } else {
      ['UMV', 'USL', 'UCP'].forEach((id) => routes.push({ from: 'SUP_SP', to: id, color: '#64748B', width: 1.6, dash: '4 4' }));
      ['UMV', 'USL'].forEach((id) => routes.push({ from: 'SUP_MG', to: id, color: '#94A3B8', width: 1.5, dash: '3 5' }));
      ['UAE', 'UAT', 'UCR'].forEach((id) => routes.push({ from: 'UMV', to: id, color: '#FF8100', width: 2.2, dash: '' }));
    }

    const statesSvg = STATE_POLYGONS.map((st) => {
      const lp = project(st.labelPos[0], st.labelPos[1]);
      return `
        <path d="${polyPath(st.coords)}" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1.4" opacity="0.92" />
        <text x="${lp.x.toFixed(1)}" y="${lp.y.toFixed(1)}" font-size="20" font-weight="700" fill="var(--atvos-petrol)" opacity="0.16" text-anchor="middle">${st.uf}</text>
      `;
    }).join('');

    const routesSvg = routes
      .map(
        (rt, i) =>
          `<path d="${curved(nodePos[rt.from], nodePos[rt.to], i % 2 === 0 ? 0.12 : -0.1)}" fill="none" stroke="${rt.color}" stroke-width="${rt.width}" ${rt.dash ? `stroke-dasharray="${rt.dash}"` : ''} stroke-linecap="round" opacity="0.86" />`
      )
      .join('');

    const hubOffsets = {
      HUB_CHAPADAO: { dx: 12, dy: 14, anchor: 'start' },
      HUB_RIBEIRAO: { dx: 12, dy: 4, anchor: 'start' },
      SUP_SP: { dx: -12, dy: -8, anchor: 'end' },
      SUP_MG: { dx: -12, dy: -8, anchor: 'end' },
    };

    const hubsSvg = D.MAP_HUBS_AND_SUPPLIERS.map((h) => {
      const pt = nodePos[h.id];
      const fill = h.type === 'crossdock' ? '#047857' : h.type === 'supplier' ? '#3F5B70' : '#FFA500';
      const isSel = selectedId === h.id;
      const ho = hubOffsets[h.id] || { dx: 11, dy: 4, anchor: 'start' };
      return `
        <g class="map-node" data-node-id="${h.id}" transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})" style="cursor:pointer">
          ${isSel ? `<circle r="15" fill="${fill}" opacity="0.22" />` : ''}
          <rect x="-6.5" y="-6.5" width="13" height="13" rx="3.5" fill="${fill}" stroke="#ffffff" stroke-width="2" />
          <text x="${ho.dx}" y="${ho.dy}" text-anchor="${ho.anchor}" font-size="10" font-weight="700" fill="var(--text-body)" stroke="var(--bg-card)" stroke-width="4" paint-order="stroke">${h.name}</text>
        </g>
      `;
    }).join('');

    const offsets = {
      UMV: { dx: -13, dy: -11, anchor: 'end' },
      UAE: { dx: 12, dy: -7, anchor: 'start' },
      UAT: { dx: -12, dy: 4, anchor: 'end' },
      UCR: { dx: -12, dy: 13, anchor: 'end' },
      URC: { dx: 12, dy: 4, anchor: 'start' },
      USL: { dx: 12, dy: -3, anchor: 'start' },
      UEL: { dx: 12, dy: 11, anchor: 'start' },
      UCP: { dx: 12, dy: 4, anchor: 'start' },
    };

    const plantsSvg = D.ATVOS_PLANTS.map((p) => {
      const pt = nodePos[p.id];
      const fill = p.isBrm ? '#FF8100' : '#1E293B';
      const isSel = selectedId === p.id;
      const off = offsets[p.id];
      return `
        <g class="map-node" data-node-id="${p.id}" transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})" style="cursor:pointer">
          ${p.isPilotHub ? `<circle r="10" fill="none" stroke="#FF8100" stroke-width="2" class="map-pulse" />` : ''}
          ${isSel ? `<circle r="15" fill="${fill}" opacity="0.22" />` : ''}
          <circle r="${p.isPilotHub ? 9 : 7}" fill="${fill}" stroke="#ffffff" stroke-width="2.2" />
          ${p.isPilotHub ? '<circle r="2.8" fill="#FFCB00" />' : ''}
          <text x="${off.dx}" y="${off.dy}" text-anchor="${off.anchor}" font-size="11" font-weight="700" fill="var(--atvos-ink)" stroke="var(--bg-card)" stroke-width="4" paint-order="stroke">${p.id}</text>
        </g>
      `;
    }).join('');

    const selPlant = plantById[selectedId];
    const selHub = hubById[selectedId];
    const activeTopo = TOPOLOGIES.find((t) => t.id === mode);

    const inspectorHtml = selPlant
      ? `
        <div>
          <div style="font-size:0.73rem;font-weight:600;color:var(--atvos-orange);margin-bottom:0.2rem">${selPlant.cluster} · ${selPlant.cnpjGroup}</div>
          <h3 style="margin:0 0 0.15rem;font-size:1.06rem;color:var(--atvos-ink)">${selPlant.name} (${selPlant.id})</h3>
          <div style="font-size:0.82rem;color:var(--text-muted)">${selPlant.city} / ${selPlant.uf}</div>
        </div>
        <div class="mini-metrics">
          <div class="mini-box"><span>Consumo/ano</span><strong class="tabular">R$ ${selPlant.consumption4M.toFixed(2).replace('.', ',')} mi</strong></div>
          <div class="mini-box"><span>Estoque atual</span><strong class="tabular">R$ ${selPlant.inventory4M.toFixed(2).replace('.', ',')} mi</strong></div>
          <div class="mini-box"><span>Dist. Mineiros</span><strong class="tabular">${selPlant.distFromMineiros} km</strong></div>
          <div class="mini-box"><span>Risco alto</span><strong class="tabular" style="font-size:0.86rem;white-space:nowrap">${selPlant.highRiskAtual}&nbsp;→&nbsp;<span style="color:#FF8100">${selPlant.highRiskPoloNorte}</span></strong></div>
        </div>
        <div class="map-status-tag ${selPlant.isBrm ? 'map-status-tag--brm' : 'map-status-tag--own'}">
          ${selPlant.isBrm
            ? 'Mesmo CNPJ · compartilha estoque sem imposto'
            : 'CNPJ próprio · estoque local + carga SP'}
        </div>
      `
      : selHub
        ? `
        <div>
          <h3 style="margin:0 0 0.35rem;font-size:1.05rem;color:var(--atvos-ink)">${selHub.name} / ${selHub.uf}</h3>
          <p style="font-size:0.81rem;color:var(--text-body);margin:0;line-height:1.45">${selHub.role}</p>
        </div>
      `
        : '';

    const pillsHtml = D.ATVOS_PLANTS.map(
      (pl) => `<button type="button" class="plant-pill ${selectedId === pl.id ? 'is-active' : ''}" data-node-id="${pl.id}">${pl.id}</button>`
    ).join('');

    const modeBtns = TOPOLOGIES.map(
      (t) => `<button type="button" class="mini-switch-btn ${mode === t.id ? 'is-active' : ''}" data-map-mode="${t.id}">${t.label}</button>`
    ).join('');

    return `
      <div class="map-toolbar">
        <div class="mini-switch" id="map-mode-switch">${modeBtns}</div>
        <div class="legend-row" style="margin-bottom:0">
          <span class="legend-item"><span class="legend-swatch legend-swatch--dot" style="background:#FF8100"></span>Mesmo CNPJ</span>
          <span class="legend-item"><span class="legend-swatch legend-swatch--dot" style="background:#1E293B"></span>CNPJ próprio</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#047857"></span>Consolidação SP</span>
        </div>
      </div>
      <div class="map-topo-tag">${activeTopo.desc}</div>
      <div class="grid-map">
        <div class="map-canvas">
          <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="Mapa geográfico das 8 unidades da Atvos">
            <defs>
              <radialGradient id="poloGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FF8100" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#FF8100" stop-opacity="0" />
              </radialGradient>
            </defs>
            ${statesSvg}
            <circle cx="${(nodePos.UMV.x - 8).toFixed(1)}" cy="${(nodePos.UMV.y + 18).toFixed(1)}" r="76" fill="url(#poloGlow)" />
            ${routesSvg}
            ${hubsSvg}
            ${plantsSvg}
          </svg>
        </div>
        <div class="side-panel">
          ${inspectorHtml}
          <div style="margin-top:auto;padding-top:0.75rem;border-top:1px solid var(--border)">
            <div style="font-size:0.72rem;font-weight:600;color:var(--text-muted);margin-bottom:0.45rem">Selecionar unidade</div>
            <div class="plant-pills">${pillsHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  root.AtvosApp.map = { renderNetworkMap };
})(window);
