/* Carbón Chavín — Controlador de Interfaz (Fintech / POS Native) */
(function () {
  'use strict';

  const S = window.CarbonStore;
  let state = S.loadState();
  let currentView = 'dashboard';
  let ventasSubTab = 'ventas';
  let gastosSubTab = 'gastos';
  let lotesSubTab = 'lotes';
  let reportPreset = 'mes_actual';
  let reportFrom = '';
  let reportTo = '';
  let reportLoteId = '';
  let salesFilterStatus = 'todos';
  let salesFilterSearch = '';
  let expenseFilterCat = 'todos';

  const VIEW_TITLES = {
    dashboard: 'Inicio',
    ventas: 'Ventas y Fiados',
    gastos: 'Gastos y Deudas',
    lotes: 'Carbón y Reportes',
    config: 'Ajustes'
  };

  /* ================= ÍCONOS SVG MINIMALISTAS (0 EMOJIS) ================= */

  const ICON_PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    receipt: '<path d="M5 3v18l3-2 2 2 2-2 2 2 2-2 3 2V3H5Z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h3"/>',
    truck: '<path d="M1 3h14v13H1z"/><path d="M15 8h4l4 4v4h-8V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    bank: '<path d="M3 10h18"/><path d="M5 10v8"/><path d="M10 10v8"/><path d="M14 10v8"/><path d="M19 10v8"/><path d="M2 21h20"/><path d="m12 3 9 5H3l9-5Z"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    arrowDownLeft: '<path d="M17 7 7 17"/><path d="M17 17H7V7"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.36"/><path d="M3 12a9 9 0 0 1 15.5-6.36"/><path d="M16 5h5V0"/><path d="M8 19H3v5"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
    upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 20h16"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    message: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>'
  };

  function ico(name, size) {
    const sz = size || 16;
    const p = ICON_PATHS[name] || '';
    return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-ico]').forEach((el) => {
      const sz = el.classList.contains('m-ico') ? 20 : el.classList.contains('nav-icon') ? 17 : 15;
      el.innerHTML = ico(el.dataset.ico, sz);
    });
  }

  /* ================= UTILIDADES UI ================= */

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg, isError) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    if (isError) el.style.background = '#991b1b';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function payTag(medio) {
    const m = medio || 'Efectivo';
    const cls = m === 'Yape' ? 'yape' : m === 'Plin' ? 'plin' : m === 'Transferencia' ? 'transferencia' : 'efectivo';
    return `<span class="pay-tag"><span class="pay-dot ${cls}"></span>${esc(m)}</span>`;
  }

  function statusTag(estado) {
    if (estado === 'pagado') return `<span class="status-tag success">Pagado</span>`;
    if (estado === 'parcial') return `<span class="status-tag warning">Parcial</span>`;
    return `<span class="status-tag danger">Fiado</span>`;
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    const parts = iso.split('-');
    if (parts.length !== 3) return iso;
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${parts[2]} ${months[Number(parts[1]) - 1] || parts[1]}`;
  }

  function getClientName(id) {
    const c = state.clientes.find((x) => x.id === id);
    return c ? c.nombre : 'Cliente general';
  }

  function getProviderName(id) {
    const p = state.proveedores.find((x) => x.id === id);
    return p ? p.nombre : 'Sin proveedor';
  }

  function getLoteName(id) {
    const l = state.lotes.find((x) => x.id === id);
    return l ? l.nombre : 'Sin lote';
  }

  function getPresetDates(preset) {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = now.getDate();
    const pad = (n) => String(n).padStart(2, '0');
    const lastDay = (yr, mo) => new Date(yr, mo + 1, 0).getDate();

    if (preset === 'quincena_actual') {
      if (d <= 15) return { from: `${y}-${pad(m + 1)}-01`, to: `${y}-${pad(m + 1)}-15` };
      return { from: `${y}-${pad(m + 1)}-16`, to: `${y}-${pad(m + 1)}-${pad(lastDay(y, m))}` };
    }
    if (preset === 'quincena_anterior') {
      if (d > 15) return { from: `${y}-${pad(m + 1)}-01`, to: `${y}-${pad(m + 1)}-15` };
      const prev = new Date(y, m - 1, 1);
      const py = prev.getFullYear();
      const pm = prev.getMonth();
      return { from: `${py}-${pad(pm + 1)}-16`, to: `${py}-${pad(pm + 1)}-${pad(lastDay(py, pm))}` };
    }
    if (preset === 'mes_anterior') {
      const prev = new Date(y, m - 1, 1);
      const py = prev.getFullYear();
      const pm = prev.getMonth();
      return { from: `${py}-${pad(pm + 1)}-01`, to: `${py}-${pad(pm + 1)}-${pad(lastDay(py, pm))}` };
    }
    return { from: `${y}-${pad(m + 1)}-01`, to: `${y}-${pad(m + 1)}-${pad(lastDay(y, m))}` };
  }

  function applyTheme() {
    const theme = state.config.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const themeIco = document.getElementById('themeIco');
    if (themeIco) themeIco.innerHTML = ico(theme === 'dark' ? 'sun' : 'moon', 15);
  }

  function updateSyncPill(status) {
    const dot = document.getElementById('syncDot');
    const txt = document.getElementById('syncStatusText');
    if (!dot || !txt) return;
    dot.className = 'sync-dot';
    if (status === 'syncing') {
      dot.classList.add('syncing');
      txt.textContent = 'Sincronizando...';
      return;
    }
    if (state.config.scriptUrl) {
      dot.classList.add('online');
      txt.textContent = 'Sheets conectado';
    } else {
      txt.textContent = 'Modo local';
    }
  }

  async function persistAndSync(successMsg) {
    S.saveState(state);
    render();
    if (successMsg) toast(successMsg);
    if (state.config.scriptUrl) {
      updateSyncPill('syncing');
      try {
        await S.syncPush(state);
        updateSyncPill('online');
      } catch (err) {
        updateSyncPill('online');
        toast('Guardado local OK, falló envío a Sheets: ' + err.message, true);
      }
    }
  }

  async function pullFromCloud(silent) {
    if (!state.config.scriptUrl) {
      if (!silent) toast('Configura primero tu URL de Google Sheets en Nube y Ajustes.', true);
      return;
    }
    updateSyncPill('syncing');
    try {
      state = await S.syncPull(state);
      updateSyncPill('online');
      render();
      if (!silent) toast('Datos actualizados desde Google Sheets');
    } catch (err) {
      updateSyncPill('online');
      if (!silent) toast('Error al sincronizar: ' + err.message, true);
    }
  }

  /* ================= MODAL ================= */

  function openModal(title, bodyHTML, footerHTML, onMount) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHTML;
    document.getElementById('modalFooter').innerHTML = footerHTML;
    document.getElementById('modalBackdrop').classList.add('open');
    if (typeof onMount === 'function') onMount();
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.remove('open');
  }

  /* ================= NAVEGACIÓN ================= */

  function navigate(view) {
    if (view === 'clientes') { currentView = 'ventas'; ventasSubTab = 'clientes'; }
    else if (view === 'prestamo') { currentView = 'gastos'; gastosSubTab = 'deudas'; }
    else if (view === 'reportes') { currentView = 'lotes'; lotesSubTab = 'reportes'; }
    else if (view === 'proveedores') { currentView = 'lotes'; lotesSubTab = 'proveedores'; }
    else { currentView = view; }

    document.getElementById('pageTitle').textContent = VIEW_TITLES[currentView] || 'Carbón Chavín';
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === currentView));
    document.querySelectorAll('.mobile-nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === currentView));
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function render() {
    updateSyncPill();
    const deudores = state.clientes.filter((c) => S.calcClientBalance(c.id, state).deuda > 0.01).length;
    const badge = document.getElementById('badgeFiados');
    if (badge) {
      badge.style.display = deudores > 0 ? 'inline-flex' : 'none';
      badge.textContent = deudores;
    }

    const container = document.getElementById('appContent');
    let html = '';

    if (state.isDemo) {
      html += `
        <div class="demo-banner no-print">
          <div><strong>Modo demostración activo.</strong> Cuando quieras empezar con tus números reales, limpia el ejemplo en un toque.</div>
          <button class="btn btn-primary btn-sm" id="btnClearDemoTop">Empezar en cero</button>
        </div>
      `;
    }

    switch (currentView) {
      case 'dashboard': html += renderDashboard(); break;
      case 'ventas': html += renderVentasSection(); break;
      case 'gastos': html += renderGastosSection(); break;
      case 'lotes': html += renderLotesSection(); break;
      case 'config': html += renderConfig(); break;
      default: html += renderDashboard();
    }

    container.innerHTML = html;
    bindViewEvents();
  }

  /* ================= VISTAS ================= */

  function renderDashboard() {
    const activeLote = S.getActiveLote(state);
    const loteStats = activeLote ? S.calcLoteStats(activeLote, state) : null;
    const mes = getPresetDates('mes_actual');
    const repMes = S.calcPeriodReport(state, mes.from, mes.to);
    const saldos = S.calcOperationCashBalances(state);
    const totalFiados = S.calcTotalReceivables(state);
    const loan = S.calcLoanSummary(state);
    const owner = S.calcOwnerLoanSummary(state);

    const payMap = S.calcSalesPaymentMap(state);

    // Datos simples para gráficos visuales en Inicio
    const totalFacturadoHist = S.round2(state.ventas.reduce((s, v) => s + (Number(v.total) || 0), 0));
    const totalCobradoHist = S.round2(Math.max(0, totalFacturadoHist - totalFiados));
    const cobradoPct = totalFacturadoHist > 0 ? Math.round((totalCobradoHist / totalFacturadoHist) * 100) : 0;

    // Lista de deudores ordenados por mayor deuda + días desde última venta pendiente
    const hoyMs = Date.now();
    const deudoresList = state.clientes
      .map((c) => {
        const bal = S.calcClientBalance(c.id, state);
        const ventasPend = state.ventas.filter((v) => v.clienteId === c.id && (payMap[v.id]?.saldo || 0) > 0.01);
        const oldestFecha = ventasPend.map((v) => v.fecha).sort()[0] || '';
        const dias = oldestFecha ? Math.max(0, Math.floor((hoyMs - new Date(oldestFecha + 'T12:00:00').getTime()) / 86400000)) : 0;
        return { cliente: c, deuda: bal.deuda, dias };
      })
      .filter((d) => d.deuda > 0.01)
      .sort((a, b) => b.deuda - a.deuda);

    // Feed unificado (ventas y gastos recientes)
    const feedItems = [
      ...state.ventas.map((v) => ({
        kind: 'venta',
        fecha: v.fecha,
        title: getClientName(v.clienteId),
        meta: `${v.cantidad} ${v.unidad === 'kilo' ? 'kg' : v.unidad === 'cisco' ? 'cisco' : v.unidad === 'saco' ? 'sacos' : 'bolsas'} · ${formatDateShort(v.fecha)}`,
        medio: v.medioPago,
        status: payMap[v.id]?.estadoReal || v.estadoPago,
        amount: Number(v.total) || 0
      })),
      ...state.gastos.map((g) => ({
        kind: 'gasto',
        fecha: g.fecha,
        title: g.descripcion || g.categoria,
        meta: `${g.categoria} · ${formatDateShort(g.fecha)}`,
        medio: g.medioPago,
        status: null,
        amount: -(Number(g.monto) || 0)
      }))
    ]
      .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''))
      .slice(0, 6);

    return `
      <!-- Hero Fintech Balance Card (Caja Operativa Real, sin -42,000) -->
      <section class="hero-card">
        <div class="hero-top">
          <div>
            <div class="hero-label">Dinero ingresado en caja (Cobrado menos gastos diarios)</div>
            <div class="hero-balance">${S.formatMoney(saldos.Total)}</div>
          </div>
          <div class="hero-pill-meta">
            ${loteStats ? `Quedan ~${S.formatNumber(loteStats.bolsasDisponibles)} bolsas` : 'Sin lote activo'}
          </div>
        </div>

        <div class="hero-channels">
          <div class="hero-channel">
            <span class="hero-ch-name"><span class="pay-dot efectivo"></span>Efectivo</span>
            <span class="hero-ch-val">${S.formatMoney(saldos.Efectivo)}</span>
          </div>
          <div class="hero-channel">
            <span class="hero-ch-name"><span class="pay-dot yape"></span>Yape</span>
            <span class="hero-ch-val">${S.formatMoney(saldos.Yape)}</span>
          </div>
          <div class="hero-channel">
            <span class="hero-ch-name"><span class="pay-dot plin"></span>Plin</span>
            <span class="hero-ch-val">${S.formatMoney(saldos.Plin)}</span>
          </div>
          <div class="hero-channel">
            <span class="hero-ch-name"><span class="pay-dot transferencia"></span>Transf.</span>
            <span class="hero-ch-val">${S.formatMoney(saldos.Transferencia)}</span>
          </div>
          <div class="hero-channel">
            <span class="hero-ch-name"><span class="pay-dot" style="background:#f59e0b"></span>Caja Chica</span>
            <span class="hero-ch-val">${S.formatMoney(saldos['Caja Chica'])}</span>
          </div>
        </div>
      </section>

      <!-- Acciones Rápidas (Estilo App Nativa) -->
      <section class="fintech-actions no-print">
        <button class="fintech-act-btn" id="qaVenta">
          <span class="fintech-act-ico">${ico('plus', 18)}</span>
          <div>
            <div>Vender</div>
            <div class="fintech-act-sub">Bolsas 10 kg</div>
          </div>
        </button>
        <button class="fintech-act-btn" id="qaGasto">
          <span class="fintech-act-ico expense">${ico('minus', 18)}</span>
          <div>
            <div>Gasto</div>
            <div class="fintech-act-sub">Caja chica</div>
          </div>
        </button>
        <button class="fintech-act-btn" id="qaCobro">
          <span class="fintech-act-ico collect">${ico('arrowDownLeft', 18)}</span>
          <div>
            <div>Cobrar</div>
            <div class="fintech-act-sub">Abono fiado</div>
          </div>
        </button>
        <button class="fintech-act-btn" id="qaCompra">
          <span class="fintech-act-ico">${ico('layers', 18)}</span>
          <div>
            <div>Compra</div>
            <div class="fintech-act-sub">Carbón / flete</div>
          </div>
        </button>
      </section>

      <!-- Franja Segmentada de Indicadores Clave -->
      <section class="metrics-strip">
        <div class="metric-cell">
          <span class="metric-label">Ganancia de lo vendido (Lote)</span>
          <span class="metric-val ${loteStats && loteStats.utilidadBruta >= 0 ? 'text-success' : 'text-danger'}">${loteStats ? S.formatMoney(loteStats.utilidadBruta) : 'S/ 0.00'}</span>
          <span class="metric-sub">Solo de lo ya vendido · Mes: ${S.formatMoney(repMes.gananciaNeta)}</span>
        </div>
        <div class="metric-cell">
          <span class="metric-label">Te deben (Fiados)</span>
          <span class="metric-val ${totalFiados > 0 ? 'text-danger' : 'text-success'}">${S.formatMoney(totalFiados)}</span>
          <span class="metric-sub">${deudoresList.length} cliente(s) por cobrar</span>
        </div>
        <div class="metric-cell">
          <span class="metric-label">Por devolverte a ti</span>
          <span class="metric-val text-danger">${S.formatMoney(owner.pendiente)}</span>
          <span class="metric-sub">De S/ ${S.formatNumber(owner.prestado)} prestados (ya -${S.formatMoney(owner.devuelto)})</span>
        </div>
        <div class="metric-cell">
          <span class="metric-label">Banco + Alquiler / mes</span>
          <span class="metric-val">${S.formatMoney((loan.activo ? loan.cuotaMensual : 0) + (state.config.alquilerMensual || 0))}</span>
          <span class="metric-sub">${loan.activo ? `Banco S/ ${loan.cuotaMensual} (día ${loan.diaVencimiento})` : 'Sin banco'} · Alq. S/ ${state.config.alquilerMensual || 0}</span>
        </div>
      </section>

      <!-- 2 Gráficos Simples + Cuentas por Cobrar -->
      <div class="grid-2">
        <div style="display:flex; flex-direction:column; gap:16px">
          <!-- Gráfico Simple 1: Cobrado vs. Por Cobrar -->
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Cobrado vs. Te deben</div>
                <div class="card-subtitle">Total vendido hasta hoy: ${S.formatMoney(totalFacturadoHist)}</div>
              </div>
              <span class="status-tag ${cobradoPct >= 70 ? 'success' : 'warning'}">${cobradoPct}% cobrado</span>
            </div>
            <div class="split-bar" style="height:14px; margin-bottom:10px">
              <div class="split-seg-in" style="width:${cobradoPct}%"></div>
              <div class="split-seg-out" style="width:${100 - cobradoPct}%"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:13px">
              <span>Ya cobraste: <strong class="text-success">${S.formatMoney(totalCobradoHist)}</strong></span>
              <span>Te deben: <strong class="text-danger">${S.formatMoney(totalFiados)}</strong></span>
            </div>
          </div>

          <!-- Gráfico Simple 2: Avance del Lote -->
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Avance del carbón en almacén</div>
                <div class="card-subtitle">${activeLote ? esc(activeLote.nombre) : 'Sin lote activo'}</div>
              </div>
              <span class="status-tag neutral">${loteStats ? loteStats.avancePct.toFixed(0) : 0}% vendido</span>
            </div>
            ${loteStats ? `
              <div class="progress-track" style="height:14px; margin-bottom:10px">
                <div class="progress-fill" style="width:${loteStats.avancePct}%"></div>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:13px">
                <span>Vendidas: <strong>${loteStats.bolsasVendidas} bolsas</strong> (+ ${S.formatNumber(loteStats.kilosVendidosPorPeso)} kg)</span>
                <span>Quedan: <strong style="color:var(--brand)">~${S.formatNumber(loteStats.bolsasDisponibles)} bolsas</strong></span>
              </div>
            ` : `<div class="text-muted">Crea un lote en Carbón y Reportes.</div>`}
          </div>

          <!-- Deudas por Pagar (Banco + Capital del Dueño) -->
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Deudas y pagos pendientes</div>
                <div class="card-subtitle">Compromisos fijos y devolución de tu préstamo</div>
              </div>
              <button class="btn btn-ghost btn-sm" data-goto="prestamo">Gestionar</button>
            </div>
            <div class="debtor-row">
              <div>
                <div class="font-bold">Tu préstamo al negocio (Paraguayo)</div>
                <div class="text-muted" style="font-size:12px">Prestado ${S.formatMoney(owner.prestado)} · Ya recuperado ${S.formatMoney(owner.devuelto)}</div>
              </div>
              <div class="font-mono font-bold text-danger">${S.formatMoney(owner.pendiente)}</div>
            </div>
            ${loan.activo ? `
              <div class="debtor-row">
                <div>
                  <div class="font-bold">${esc(loan.banco)}</div>
                  <div class="text-muted" style="font-size:12px">Cuota ${loan.pagadas + 1} de ${loan.totalCuotas} · Vence el día ${loan.diaVencimiento}</div>
                </div>
                <div class="font-mono font-bold">${S.formatMoney(loan.cuotaMensual)}/mes</div>
              </div>
            ` : ''}
            <div class="debtor-row">
              <div>
                <div class="font-bold">Alquiler de almacén</div>
                <div class="text-muted" style="font-size:12px">Pago mensual fijo</div>
              </div>
              <div class="font-mono font-bold">${S.formatMoney(state.config.alquilerMensual || 0)}/mes</div>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:16px">
          <!-- Lista de Deudores con WhatsApp + Cobrar -->
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Quiénes te deben (Fiados)</div>
                <div class="card-subtitle">${deudoresList.length ? `${deudoresList.length} cliente(s) con saldo` : 'Todos al día'}</div>
              </div>
              <button class="btn btn-ghost btn-sm" data-goto="clientes">Ver todos</button>
            </div>
            ${deudoresList.length ? `
              <div>
                ${deudoresList.map((d) => `
                  <div class="debtor-row">
                    <div style="min-width:0">
                      <div class="font-bold" style="font-size:13.5px">${esc(d.cliente.nombre)}</div>
                      <div class="text-muted" style="font-size:12px">
                        Debe <strong class="text-danger font-mono">${S.formatMoney(d.deuda)}</strong>
                        ${d.dias >= 10 ? ` · <span class="status-tag warning">${d.dias} días</span>` : d.dias > 0 ? ` · hace ${d.dias}d` : ''}
                      </div>
                    </div>
                    <div style="display:flex; gap:6px; flex-shrink:0">
                      <button class="btn btn-wa btn-sm" data-wa-cli="${d.cliente.id}" data-wa-type="deuda" title="Enviar recordatorio por WhatsApp">${ico('message', 13)} WhatsApp</button>
                      <button class="btn btn-success btn-sm" data-cobrar-cli="${d.cliente.id}">Cobrar</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="empty-state">Excelente, no hay fiados pendientes.</div>`}
          </div>

        <!-- Feed de Actividad Reciente (Estilo App Bancaria / POS) -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Movimientos recientes</div>
              <div class="card-subtitle">Ventas y gastos registrados</div>
            </div>
            <button class="btn btn-ghost btn-sm" data-goto="ventas">Ver todo</button>
          </div>
          ${feedItems.length ? `
            <div class="feed-list">
              ${feedItems.map((it) => `
                <div class="feed-item">
                  <div class="feed-ico ${it.kind === 'venta' ? 'in' : 'out'}">
                    ${ico(it.kind === 'venta' ? 'arrowDownLeft' : 'arrowUpRight', 16)}
                  </div>
                  <div class="feed-body">
                    <div class="feed-title">${esc(it.title)}</div>
                    <div class="feed-meta">
                      <span>${esc(it.meta)}</span>
                      <span>·</span>
                      ${payTag(it.medio)}
                    </div>
                  </div>
                  <div class="feed-amount">
                    <div class="feed-val ${it.amount >= 0 ? 'text-success' : ''}">${it.amount >= 0 ? '+' : ''}${S.formatMoney(it.amount)}</div>
                    ${it.status && it.status !== 'pagado' ? statusTag(it.status) : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state">Aún no hay movimientos registrados.</div>`}
        </div>
        </div>
      </div>
    `;
  }

  function renderVentasSection() {
    return `
      <div class="subtabs no-print">
        <button class="subtab-btn ${ventasSubTab === 'ventas' ? 'active' : ''}" data-subtab="ventas:ventas">Lista de Ventas</button>
        <button class="subtab-btn ${ventasSubTab === 'clientes' ? 'active' : ''}" data-subtab="ventas:clientes">Clientes, Fiados y Abonos</button>
      </div>
      ${ventasSubTab === 'clientes' ? renderClientes() : renderVentas()}
    `;
  }

  function renderGastosSection() {
    return `
      <div class="subtabs no-print">
        <button class="subtab-btn ${gastosSubTab === 'gastos' ? 'active' : ''}" data-subtab="gastos:gastos">Gastos y Caja Chica</button>
        <button class="subtab-btn ${gastosSubTab === 'deudas' ? 'active' : ''}" data-subtab="gastos:deudas">Banco y Tu Préstamo</button>
      </div>
      ${gastosSubTab === 'deudas' ? renderPrestamo() : renderGastos()}
    `;
  }

  function renderLotesSection() {
    return `
      <div class="subtabs no-print">
        <button class="subtab-btn ${lotesSubTab === 'lotes' ? 'active' : ''}" data-subtab="lotes:lotes">Lotes y Compras</button>
        <button class="subtab-btn ${lotesSubTab === 'reportes' ? 'active' : ''}" data-subtab="lotes:reportes">Reportes de Ganancia</button>
        <button class="subtab-btn ${lotesSubTab === 'proveedores' ? 'active' : ''}" data-subtab="lotes:proveedores">Proveedores</button>
      </div>
      ${lotesSubTab === 'reportes' ? renderReportes() : lotesSubTab === 'proveedores' ? renderProveedores() : renderLotes()}
    `;
  }

  function renderLotes() {
    const lotes = [...state.lotes].reverse();
    return `
      <div class="card-header" style="margin-bottom:0">
        <div>
          <div class="card-title">Lotes de Carbón (Mezcla y Merma)</div>
          <div class="card-subtitle">Agrupa tus compras de carbón bueno y regular por campaña</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="btnNewLote">${ico('plus', 15)} Nuevo Lote</button>
          <button class="btn btn-primary" id="btnNewCompra">${ico('plus', 15)} Registrar Compra</button>
        </div>
      </div>

      ${lotes.length === 0 ? `
        <div class="card empty-state">
          <p style="font-weight:600; color:var(--text); margin-bottom:4px">No hay lotes creados todavía</p>
          <p>Crea tu primer lote y registra la compra del carbón bueno que acaba de llegar.</p>
        </div>
      ` : lotes.map((lote) => {
        const st = S.calcLoteStats(lote, state);
        const compras = state.compras.filter((c) => c.loteId === lote.id);
        return `
          <div class="card">
            <div class="card-header">
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap">
                  <span class="card-title">${esc(lote.nombre)}</span>
                  <span class="status-tag ${lote.estado === 'activo' ? 'success' : 'neutral'}">${lote.estado === 'activo' ? 'Activo' : 'Cerrado'}</span>
                </div>
                <div class="card-subtitle">Inicio: ${formatDateShort(lote.fechaInicio)}${lote.fechaCierre ? ' · Cierre: ' + formatDateShort(lote.fechaCierre) : ''}</div>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap">
                ${lote.estado === 'activo'
                  ? `<button class="btn btn-secondary btn-sm" data-add-compra="${lote.id}">+ Compra</button>
                     <button class="btn btn-success btn-sm" data-close-lote="${lote.id}">${ico('check', 14)} Cerrar Lote</button>`
                  : `<button class="btn btn-secondary btn-sm" data-reopen-lote="${lote.id}">Reabrir</button>`}
              </div>
            </div>

            <div class="grid-4" style="margin-bottom:14px">
              <div class="stat-tile">
                <div class="stat-tile-label">Mezcla Total</div>
                <div class="stat-tile-val">${S.formatNumber(st.kilosTotales)} kg</div>
                <div class="form-hint">Bueno ${S.formatNumber(st.kilosBueno)} · Reg. ${S.formatNumber(st.kilosRegular)}</div>
              </div>
              <div class="stat-tile">
                <div class="stat-tile-label">Inversión Total</div>
                <div class="stat-tile-val">${S.formatMoney(st.costoTotalLote)}</div>
                <div class="form-hint">Flete y extras: ${S.formatMoney(st.costoFlete + st.costoExtrasCompra + st.gastosExtraLote)}</div>
              </div>
              <div class="stat-tile">
                <div class="stat-tile-label">Costo Real / Bolsa 10 kg</div>
                <div class="stat-tile-val" style="color:var(--brand)">${S.formatMoney(st.costoPorBolsa)}</div>
                <div class="form-hint">${lote.estado === 'cerrado' ? 'Merma real' : 'Merma est.'}: ${st.mermaPct.toFixed(1)}% (${S.formatNumber(st.mermaKilos, 0)} kg)</div>
              </div>
              <div class="stat-tile">
                <div class="stat-tile-label">Utilidad Bruta</div>
                <div class="stat-tile-val ${st.utilidadBruta >= 0 ? 'text-success' : 'text-danger'}">${S.formatMoney(st.utilidadBruta)}</div>
                <div class="form-hint">Vendidas: ${st.bolsasVendidas} · Stock: ${st.bolsasDisponibles}</div>
              </div>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Proveedor</th>
                    <th class="text-right">Sacos</th>
                    <th class="text-right">Kilos</th>
                    <th class="text-right">Carbón</th>
                    <th class="text-right">Flete/Ext.</th>
                    <th class="text-right">Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${compras.length ? compras.map((c) => {
                    const ext = (Number(c.flete) || 0) + (Number(c.descarga) || 0) + (Number(c.bolsasVacias) || 0);
                    const tot = (Number(c.montoCarbon) || 0) + ext;
                    return `
                      <tr>
                        <td>${formatDateShort(c.fecha)}</td>
                        <td><span class="status-tag ${c.tipoCarbon === 'Bueno' ? 'success' : 'neutral'}">${esc(c.tipoCarbon)}</span></td>
                        <td>${esc(getProviderName(c.proveedorId))}</td>
                        <td class="text-right font-mono">${c.sacos || '—'}</td>
                        <td class="text-right font-mono font-bold">${S.formatNumber(c.kilos)} kg</td>
                        <td class="text-right font-mono">${S.formatMoney(c.montoCarbon)}</td>
                        <td class="text-right font-mono">${S.formatMoney(ext)}</td>
                        <td class="text-right font-mono font-bold">${S.formatMoney(tot)}</td>
                        <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-compra="${c.id}" title="Eliminar">${ico('trash', 14)}</button></td>
                      </tr>
                    `;
                  }).join('') : `<tr><td colspan="9" class="text-center text-muted">Sin compras registradas en este lote.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  function renderVentas() {
    const payMap = S.calcSalesPaymentMap(state);
    const filtered = [...state.ventas]
      .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''))
      .filter((v) => {
        const estadoReal = payMap[v.id]?.estadoReal || v.estadoPago;
        if (salesFilterStatus !== 'todos' && estadoReal !== salesFilterStatus) return false;
        if (salesFilterSearch) {
          const q = salesFilterSearch.toLowerCase();
          const cli = getClientName(v.clienteId).toLowerCase();
          const nota = (v.notas || '').toLowerCase();
          if (!cli.includes(q) && !nota.includes(q)) return false;
        }
        return true;
      });

    const totalSum = filtered.reduce((s, v) => s + (Number(v.total) || 0), 0);
    const bolsasSum = filtered.filter((v) => v.unidad === 'bolsa_10kg' || !v.unidad).reduce((s, v) => s + (Number(v.cantidad) || 0), 0);

    return `
      <div class="card">
        <div class="card-header">
          <div class="filters-bar">
            <input class="input" id="salesSearch" placeholder="Buscar cliente o nota..." value="${esc(salesFilterSearch)}" />
            <select class="select" id="salesStatus">
              <option value="todos" ${salesFilterStatus === 'todos' ? 'selected' : ''}>Todos</option>
              <option value="pagado" ${salesFilterStatus === 'pagado' ? 'selected' : ''}>Pagados</option>
              <option value="parcial" ${salesFilterStatus === 'parcial' ? 'selected' : ''}>Parciales</option>
              <option value="fiado" ${salesFilterStatus === 'fiado' ? 'selected' : ''}>Fiados</option>
            </select>
          </div>
          <button class="btn btn-primary" id="btnAddVenta">${ico('plus', 15)} Nueva Venta</button>
        </div>

        <div style="display:flex; gap:16px; margin-bottom:12px; font-size:12.5px; color:var(--text-muted); flex-wrap:wrap">
          <span><strong>${filtered.length}</strong> ventas</span>
          <span><strong>${S.formatNumber(bolsasSum)}</strong> bolsas 10 kg</span>
          <span>Total: <strong class="text-success">${S.formatMoney(totalSum)}</strong></span>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Cliente</th>
                <th class="text-right">Cant.</th>
                <th class="text-right">P. Unit</th>
                <th class="text-right">Total</th>
                <th class="text-right">Pagado</th>
                <th>Medio</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map((v) => {
                const p = payMap[v.id] || { inicial: Number(v.montoPagado) || 0, abonos: 0, pagadoTotal: Number(v.montoPagado) || 0, estadoReal: v.estadoPago };
                return `
                <tr>
                  <td>${formatDateShort(v.fecha)}</td>
                  <td>
                    <div class="font-bold">${esc(getClientName(v.clienteId))}</div>
                    ${v.notas ? `<div class="text-muted" style="font-size:11.5px">${esc(v.notas)}</div>` : ''}
                  </td>
                  <td class="text-right font-mono font-bold">${v.cantidad} ${v.unidad === 'kilo' ? 'kg' : v.unidad === 'cisco' ? 'cisco' : v.unidad === 'saco' ? 'sacos' : 'bol.'}</td>
                  <td class="text-right font-mono">${S.formatMoney(v.precioUnitario)}</td>
                  <td class="text-right font-mono font-bold">${S.formatMoney(v.total)}</td>
                  <td class="text-right font-mono">
                    <div class="font-bold">${S.formatMoney(p.pagadoTotal)}</div>
                    ${p.abonos > 0 ? `<div class="text-muted" style="font-size:11px">${S.formatMoney(p.inicial)} + ${S.formatMoney(p.abonos)} abono</div>` : ''}
                  </td>
                  <td>${payTag(v.medioPago)}</td>
                  <td>${statusTag(p.estadoReal)}</td>
                  <td class="text-right" style="white-space:nowrap">
                    <button class="btn btn-ghost btn-icon-sm" data-edit-venta="${v.id}" title="Editar venta">${ico('edit', 14)}</button>
                    <button class="btn btn-ghost btn-icon-sm" data-del-venta="${v.id}" title="Eliminar">${ico('trash', 14)}</button>
                  </td>
                </tr>
              `; }).join('') : `<tr><td colspan="9" class="empty-state">No hay ventas con estos filtros.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderClientes() {
    const totalFiados = S.calcTotalReceivables(state);
    const list = [...state.clientes].sort((a, b) => S.calcClientBalance(b.id, state).deuda - S.calcClientBalance(a.id, state).deuda);

    return `
      <div class="metrics-strip">
        <div class="metric-cell">
          <span class="metric-label">Clientes registrados</span>
          <span class="metric-val">${state.clientes.length}</span>
        </div>
        <div class="metric-cell">
          <span class="metric-label">Total por cobrar</span>
          <span class="metric-val ${totalFiados > 0 ? 'text-danger' : 'text-success'}">${S.formatMoney(totalFiados)}</span>
        </div>
        <div class="metric-cell" style="grid-column: span 2; flex-direction:row; align-items:center; justify-content:flex-end; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="btnAddCliente">${ico('plus', 15)} Nuevo Cliente</button>
          <button class="btn btn-primary" id="btnAddCobro">${ico('arrowDownLeft', 15)} Registrar Abono</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">Directorio y Cuentas por Cobrar</div></div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Teléfono</th>
                <th class="text-right">Bolsas</th>
                <th class="text-right">Precio Hab.</th>
                <th class="text-right">Comprado</th>
                <th class="text-right">Deuda</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${list.length ? list.map((c) => {
                const bal = S.calcClientBalance(c.id, state);
                const telClean = (c.telefono || '').replace(/\D/g, '');
                return `
                  <tr>
                    <td>
                      <div class="font-bold">${esc(c.nombre)}</div>
                      <div class="text-muted" style="font-size:11.5px">${esc(c.zona || '')}${c.notas ? ' · ' + esc(c.notas) : ''}</div>
                    </td>
                    <td>
                      ${telClean ? `<a href="https://wa.me/51${telClean}" target="_blank" class="pay-tag" style="color:var(--brand); text-decoration:none">${ico('phone', 13)} ${esc(c.telefono)}</a>` : '<span class="text-muted">—</span>'}
                    </td>
                    <td class="text-right font-mono">${S.formatNumber(bal.bolsasCompradas)}</td>
                    <td class="text-right font-mono">${S.formatMoney(c.precioHabitual || 0)}</td>
                    <td class="text-right font-mono">${S.formatMoney(bal.totalVendido)}</td>
                    <td class="text-right font-mono font-bold ${bal.deuda > 0.01 ? 'text-danger' : 'text-success'}">${S.formatMoney(bal.deuda)}</td>
                    <td class="text-right" style="white-space:nowrap">
                      <button class="btn btn-wa btn-sm" data-wa-cli="${c.id}" data-wa-type="${bal.deuda > 0.01 ? 'deuda' : 'venta'}" title="Mensaje WhatsApp">${ico('message', 13)}</button>
                      ${bal.deuda > 0.01 ? `<button class="btn btn-success btn-sm" data-cobrar-cli="${c.id}">Cobrar</button>` : ''}
                      <button class="btn btn-ghost btn-icon-sm" data-del-cli="${c.id}" title="Eliminar">${ico('trash', 14)}</button>
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="7" class="empty-state">Aún no tienes clientes registrados.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      ${state.cobros.length ? `
        <div class="card">
          <div class="card-header"><div class="card-title">Abonos Recibidos</div></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fecha</th><th>Cliente</th><th>Medio</th><th>Nota</th><th class="text-right">Monto</th><th></th></tr></thead>
              <tbody>
                ${[...state.cobros].sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '')).map((cb) => `
                  <tr>
                    <td>${formatDateShort(cb.fecha)}</td>
                    <td class="font-bold">${esc(getClientName(cb.clienteId))}</td>
                    <td>${payTag(cb.medioPago)}</td>
                    <td class="text-muted">${esc(cb.notas || '')}</td>
                    <td class="text-right font-mono font-bold text-success">+${S.formatMoney(cb.monto)}</td>
                    <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-cobro="${cb.id}">${ico('trash', 14)}</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Capital Prestado por el Dueño (S/ 7,000 Paraguayo) -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Capital Prestado por el Dueño (Recuperación)</div>
            <div class="card-subtitle">Se descuenta de Caja al devolverte, pero NO altera la ganancia real del carbón</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-secondary" id="btnConfigOwnerLoan">${ico('settings', 15)} Ajustar Prestado</button>
            <button class="btn btn-primary" id="btnAddOwnerDev">${ico('plus', 15)} Registrar Devolución / Retiro</button>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:14px">
          <div class="stat-tile">
            <div class="stat-tile-label">Capital Prestado al Negocio</div>
            <div class="stat-tile-val">${S.formatMoney(owner.prestado)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Ya Recuperado / Descontado</div>
            <div class="stat-tile-val text-success">${S.formatMoney(owner.devuelto)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Falta por Devolverte</div>
            <div class="stat-tile-val text-danger">${S.formatMoney(owner.pendiente)}</div>
          </div>
        </div>

        <div class="progress-track" style="margin-bottom:14px">
          <div class="progress-fill success" style="width:${owner.avancePct}%"></div>
        </div>

        ${devs.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fecha</th><th>Concepto (ej. Terreno, Gastos, Efectivo)</th><th>Medio</th><th class="text-right">Monto</th><th></th></tr></thead>
              <tbody>
                ${devs.map((d) => `
                  <tr>
                    <td>${formatDateShort(d.fecha)}</td>
                    <td class="font-bold">${esc(d.concepto)}</td>
                    <td>${payTag(d.medioPago)}</td>
                    <td class="text-right font-mono font-bold text-success">${S.formatMoney(d.monto)}</td>
                    <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-dev="${d.id}">${ico('trash', 14)}</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Registra aquí los S/ 2,000 del terreno y los S/ 500 de gastos que ya tomaste a cuenta de tus S/ 7,000.</div>`}
      </div>
    `;
  }

  function renderGastos() {
    const filtered = [...state.gastos]
      .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''))
      .filter((g) => expenseFilterCat === 'todos' || g.categoria === expenseFilterCat);

    const total = filtered.reduce((s, g) => s + (Number(g.monto) || 0), 0);

    return `
      <div class="card">
        <div class="card-header">
          <div class="filters-bar">
            <select class="select" id="expenseCatFilter">
              <option value="todos">Todas las categorías</option>
              ${S.CATEGORIAS_GASTO.map((c) => `<option value="${c.id}" ${expenseFilterCat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
            </select>
            <span class="status-tag danger font-mono">Total: ${S.formatMoney(total)}</span>
          </div>
          <button class="btn btn-primary" id="btnAddGasto">${ico('plus', 15)} Registrar Gasto</button>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Categoría</th>
                <th>Descripción</th>
                <th>Responsable</th>
                <th>Medio</th>
                <th class="text-right">Monto</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map((g) => `
                <tr>
                  <td>${formatDateShort(g.fecha)}</td>
                  <td><span class="status-tag neutral">${esc(g.categoria)}</span></td>
                  <td>
                    <div class="font-bold">${esc(g.descripcion)}</div>
                    ${g.loteId ? `<div class="text-muted" style="font-size:11px">Lote: ${esc(getLoteName(g.loteId))}</div>` : ''}
                  </td>
                  <td class="text-muted">${esc(g.responsable || '—')}</td>
                  <td>${payTag(g.medioPago)}</td>
                  <td class="text-right font-mono font-bold text-danger">-${S.formatMoney(g.monto)}</td>
                  <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-gasto="${g.id}">${ico('trash', 14)}</button></td>
                </tr>
              `).join('') : `<tr><td colspan="7" class="empty-state">No hay gastos registrados en esta categoría.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderProveedores() {
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Proveedores y Transporte</div>
            <div class="card-subtitle">Directorio de carbón mayorista y fletes</div>
          </div>
          <button class="btn btn-primary" id="btnAddProv">${ico('plus', 15)} Nuevo Proveedor</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Nombre</th><th>Rubro</th><th>Teléfono</th><th>Notas</th><th class="text-right">Compras Reg.</th><th></th></tr>
            </thead>
            <tbody>
              ${state.proveedores.length ? state.proveedores.map((p) => {
                const cmpSum = state.compras
                  .filter((c) => c.proveedorId === p.id)
                  .reduce((s, c) => s + (Number(c.montoCarbon) || 0) + (Number(c.flete) || 0), 0);
                const telClean = (p.telefono || '').replace(/\D/g, '');
                return `
                  <tr>
                    <td class="font-bold">${esc(p.nombre)}</td>
                    <td><span class="status-tag neutral">${esc(p.tipo || 'Carbón')}</span></td>
                    <td>${telClean ? `<a href="https://wa.me/51${telClean}" target="_blank" class="pay-tag" style="color:var(--brand); text-decoration:none">${ico('phone', 13)} ${esc(p.telefono)}</a>` : '—'}</td>
                    <td class="text-muted">${esc(p.notas || '')}</td>
                    <td class="text-right font-mono font-bold">${S.formatMoney(cmpSum)}</td>
                    <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-prov="${p.id}">${ico('trash', 14)}</button></td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="6" class="empty-state">Sin proveedores registrados.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderPrestamo() {
    const loan = S.calcLoanSummary(state);
    const owner = S.calcOwnerLoanSummary(state);
    const cuotas = [...state.cuotasPrestamo].sort((a, b) => (b.numero || 0) - (a.numero || 0));
    const devs = [...(state.devolucionesDueno || [])].sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Préstamo Bancario (Cuota Fija)</div>
            <div class="card-subtitle">${loan.activo ? `${esc(loan.banco)} · Vence el día ${loan.diaVencimiento} de cada mes` : 'Configura tu préstamo para incluirlo en tus reportes'}</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-secondary" id="btnConfigLoan">${ico('settings', 15)} Configurar</button>
            ${loan.activo ? `<button class="btn btn-primary" id="btnPayLoan">${ico('plus', 15)} Pagar Cuota</button>` : ''}
          </div>
        </div>

        ${loan.activo ? `
          <div class="grid-4" style="margin-bottom:14px">
            <div class="stat-tile">
              <div class="stat-tile-label">Cuota Mensual</div>
              <div class="stat-tile-val">${S.formatMoney(loan.cuotaMensual)}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Cuotas Pagadas</div>
              <div class="stat-tile-val">${loan.pagadas} / ${loan.totalCuotas}</div>
              <div class="form-hint">Restan ${loan.pendientes} cuotas</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Total Pagado</div>
              <div class="stat-tile-val text-success">${S.formatMoney(loan.totalPagado)}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Saldo Pendiente</div>
              <div class="stat-tile-val text-danger">${S.formatMoney(loan.saldoPendiente)}</div>
            </div>
          </div>

          <div style="margin-bottom:6px; display:flex; justify-content:space-between; font-size:12.5px">
            <span class="text-muted">Avance total</span>
            <span class="font-bold">${loan.avancePct.toFixed(1)}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill success" style="width:${loan.avancePct}%"></div>
          </div>
        ` : `<div class="empty-state">Usa <strong>Configurar</strong> para ingresar tu banco, cuota fija mensual y cantidad de cuotas.</div>`}
      </div>

      ${loan.activo ? `
        <div class="card">
          <div class="card-header"><div class="card-title">Cuotas Pagadas</div></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Cuota</th><th>Fecha</th><th>Medio</th><th>Notas</th><th class="text-right">Monto</th><th></th></tr></thead>
              <tbody>
                ${cuotas.length ? cuotas.map((c) => `
                  <tr>
                    <td class="font-bold">Cuota #${c.numero}</td>
                    <td>${formatDateShort(c.fecha)}</td>
                    <td>${payTag(c.medioPago)}</td>
                    <td class="text-muted">${esc(c.notas || '')}</td>
                    <td class="text-right font-mono font-bold">${S.formatMoney(c.monto)}</td>
                    <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-cuota="${c.id}">${ico('trash', 14)}</button></td>
                  </tr>
                `).join('') : `<tr><td colspan="6" class="empty-state">Aún no registras cuotas pagadas.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Capital Prestado por el Dueño (S/ 7,000 Paraguayo) -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Capital Prestado por el Dueño (Recuperación)</div>
            <div class="card-subtitle">Se descuenta de Caja al devolverte, pero NO altera la ganancia real del carbón</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-secondary" id="btnConfigOwnerLoan">${ico('settings', 15)} Ajustar Prestado</button>
            <button class="btn btn-primary" id="btnAddOwnerDev">${ico('plus', 15)} Registrar Devolución / Retiro</button>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:14px">
          <div class="stat-tile">
            <div class="stat-tile-label">Capital Prestado al Negocio</div>
            <div class="stat-tile-val">${S.formatMoney(owner.prestado)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Ya Recuperado / Descontado</div>
            <div class="stat-tile-val text-success">${S.formatMoney(owner.devuelto)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Falta por Devolverte</div>
            <div class="stat-tile-val text-danger">${S.formatMoney(owner.pendiente)}</div>
          </div>
        </div>

        <div class="progress-track" style="margin-bottom:14px">
          <div class="progress-fill success" style="width:${owner.avancePct}%"></div>
        </div>

        ${devs.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fecha</th><th>Concepto (ej. Terreno, Gastos, Efectivo)</th><th>Medio</th><th class="text-right">Monto</th><th></th></tr></thead>
              <tbody>
                ${devs.map((d) => `
                  <tr>
                    <td>${formatDateShort(d.fecha)}</td>
                    <td class="font-bold">${esc(d.concepto)}</td>
                    <td>${payTag(d.medioPago)}</td>
                    <td class="text-right font-mono font-bold text-success">${S.formatMoney(d.monto)}</td>
                    <td class="text-right"><button class="btn btn-ghost btn-icon-sm" data-del-dev="${d.id}">${ico('trash', 14)}</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Registra aquí los S/ 2,000 del terreno y los S/ 500 de gastos que ya tomaste a cuenta de tus S/ 7,000.</div>`}
      </div>
    `;
  }

  function renderReportes() {
    if (!reportFrom || !reportTo) {
      const p = getPresetDates(reportPreset);
      reportFrom = p.from;
      reportTo = p.to;
    }

    const rep = reportPreset === 'por_lote'
      ? S.calcPeriodReport(state, null, null, reportLoteId || (state.lotes[0]?.id || ''))
      : S.calcPeriodReport(state, reportFrom, reportTo, null);

    const isProfit = rep.gananciaNeta >= 0;
    const catEntries = Object.entries(rep.gastosPorCategoria).sort((a, b) => b[1] - a[1]);
    const maxCat = catEntries.length ? catEntries[0][1] : 1;

    return `
      <div class="card no-print">
        <div class="card-header" style="margin-bottom:10px">
          <div class="card-title">Periodo del Reporte</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <button class="btn btn-secondary btn-sm" id="btnExportCSV">${ico('download', 14)} Excel (CSV)</button>
            <button class="btn btn-primary btn-sm" id="btnPrintReport">${ico('printer', 14)} Imprimir / PDF</button>
          </div>
        </div>
        <div class="filters-bar">
          <select class="select" id="repPreset">
            <option value="quincena_actual" ${reportPreset === 'quincena_actual' ? 'selected' : ''}>Esta Quincena</option>
            <option value="quincena_anterior" ${reportPreset === 'quincena_anterior' ? 'selected' : ''}>Quincena Anterior</option>
            <option value="mes_actual" ${reportPreset === 'mes_actual' ? 'selected' : ''}>Este Mes</option>
            <option value="mes_anterior" ${reportPreset === 'mes_anterior' ? 'selected' : ''}>Mes Anterior</option>
            <option value="por_lote" ${reportPreset === 'por_lote' ? 'selected' : ''}>Por Lote / Campaña</option>
            <option value="personalizado" ${reportPreset === 'personalizado' ? 'selected' : ''}>Rango Personalizado</option>
          </select>

          ${reportPreset === 'por_lote' ? `
            <select class="select" id="repLote">
              ${state.lotes.map((l) => `<option value="${l.id}" ${(reportLoteId || state.lotes[0]?.id) === l.id ? 'selected' : ''}>${esc(l.nombre)}</option>`).join('')}
            </select>
          ` : `
            <input type="date" class="input" id="repFrom" value="${reportFrom}" />
            <span class="text-muted">a</span>
            <input type="date" class="input" id="repTo" value="${reportTo}" />
          `}
        </div>
      </div>

      <div class="verdict-box ${isProfit ? 'profit' : 'loss'}">
        <div>
          <div class="text-muted" style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.04em">
            ${reportPreset === 'por_lote' ? esc(getLoteName(reportLoteId || state.lotes[0]?.id)) : `${formatDateShort(reportFrom)} — ${formatDateShort(reportTo)}`}
          </div>
          <div style="font-size:20px; font-weight:800; margin-top:3px" class="${isProfit ? 'text-success' : 'text-danger'}">
            ${isProfit ? 'Resultado positivo (Ganancia neta)' : 'Resultado negativo (Pérdida)'}
          </div>
          <div class="text-muted" style="font-size:13px; margin-top:2px">
            ${S.formatNumber(rep.bolsasVendidas)} bolsas de 10 kg vendidas en ${rep.numVentas} pedido(s)
          </div>
        </div>
        <div style="text-align:right">
          <div class="text-muted" style="font-size:12px">Ganancia neta libre</div>
          <div style="font-size:30px; font-weight:800; letter-spacing:-0.03em" class="font-mono ${isProfit ? 'text-success' : 'text-danger'}">${S.formatMoney(rep.gananciaNeta)}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><div class="card-title">Estado de Resultados</div></div>
          <table>
            <tbody>
              <tr><td>Ventas facturadas</td><td class="text-right font-mono font-bold">${S.formatMoney(rep.ventasFacturadas)}</td></tr>
              <tr><td class="text-muted">Costo del carbón vendido (mezcla + merma)</td><td class="text-right font-mono text-danger">-${S.formatMoney(rep.costoCarbonVendido)}</td></tr>
              <tr style="background:var(--surface-alt)"><td class="font-bold">Utilidad bruta</td><td class="text-right font-mono font-bold">${S.formatMoney(rep.utilidadBruta)}</td></tr>
              <tr><td class="text-muted">Gastos fijos (Alquiler / Servicios)</td><td class="text-right font-mono text-danger">-${S.formatMoney(rep.gastosFijos)}</td></tr>
              <tr><td class="text-muted">Caja chica y gastos operativos</td><td class="text-right font-mono text-danger">-${S.formatMoney(rep.gastosCajaChica)}</td></tr>
              <tr style="background:var(--surface-alt)"><td class="font-bold">Utilidad operativa</td><td class="text-right font-mono font-bold">${S.formatMoney(rep.utilidadOperativa)}</td></tr>
              <tr><td class="text-muted">Cuotas del préstamo bancario</td><td class="text-right font-mono text-danger">-${S.formatMoney(rep.pagosPrestamo)}</td></tr>
              <tr style="background:var(--surface-alt)"><td class="font-bold">Ganancia neta libre</td><td class="text-right font-mono font-bold ${isProfit ? 'text-success' : 'text-danger'}">${S.formatMoney(rep.gananciaNeta)}</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">Cobranza y Distribución de Gastos</div></div>
          <div class="grid-2" style="margin-bottom:16px">
            <div class="stat-tile">
              <div class="stat-tile-label">Cobrado real</div>
              <div class="stat-tile-val text-success">${S.formatMoney(rep.ingresosCobrados)}</div>
            </div>
            <div class="stat-tile">
              <div class="stat-tile-label">Fiado del periodo</div>
              <div class="stat-tile-val text-danger">${S.formatMoney(rep.porCobrarPeriodo)}</div>
            </div>
          </div>

          <div class="card-title" style="font-size:13px; margin-bottom:10px">Gastos por categoría</div>
          ${catEntries.length ? `
            <div class="bar-chart">
              ${catEntries.map(([cat, val]) => `
                <div class="bar-row">
                  <span class="font-bold">${esc(cat)}</span>
                  <div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, (val / maxCat) * 100)}%"></div></div>
                  <span class="text-right font-mono font-bold">${S.formatMoney(val)}</span>
                </div>
              `).join('')}
            </div>
          ` : `<div class="text-muted">Sin gastos en este periodo.</div>`}
        </div>
      </div>
    `;
  }

  function renderConfig() {
    const cfg = state.config;
    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Sincronización Google Sheets</div>
              <div class="card-subtitle">Base de datos gratuita en tu Google Drive</div>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-group full">
              <label class="form-label">URL de Web App (Apps Script)</label>
              <input class="input" id="cfgScriptUrl" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(cfg.scriptUrl || '')}" />
            </div>
            <div class="form-group full">
              <label class="form-label">PIN de seguridad</label>
              <input class="input" id="cfgPin" placeholder="chavin2026" value="${esc(cfg.apiPin || '')}" />
            </div>
          </div>
          <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap">
            <button class="btn btn-primary" id="btnSaveCloud">Guardar</button>
            <button class="btn btn-secondary" id="btnCloudPull">${ico('download', 14)} Traer</button>
            <button class="btn btn-secondary" id="btnCloudPush">${ico('upload', 14)} Subir</button>
          </div>
          ${cfg.lastSync ? `<div class="form-hint" style="margin-top:8px">Última sincronización: ${new Date(cfg.lastSync).toLocaleString('es-PE')}</div>` : ''}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Parámetros del Negocio</div>
              <div class="card-subtitle">Valores base y saldos iniciales</div>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">Alquiler Mensual (S/)</label>
              <input type="number" step="0.01" class="input" id="cfgAlquiler" value="${cfg.alquilerMensual || 0}" />
            </div>
            <div class="form-group">
              <label class="form-label">Merma estimada (%)</label>
              <input type="number" step="0.5" class="input" id="cfgMerma" value="${cfg.mermaDefaultPct ?? 8}" />
            </div>
            <div class="form-group">
              <label class="form-label">Precio sugerido bolsa (S/)</label>
              <input type="number" step="0.5" class="input" id="cfgPrecio" value="${cfg.precioSugeridoBolsa ?? 28}" />
            </div>
            <div class="form-group">
              <label class="form-label">Saldo inicial Efectivo (S/)</label>
              <input type="number" step="0.01" class="input" id="cfgIniEf" value="${cfg.saldosIniciales.Efectivo || 0}" />
            </div>
            <div class="form-group">
              <label class="form-label">Saldo inicial Yape (S/)</label>
              <input type="number" step="0.01" class="input" id="cfgIniYape" value="${cfg.saldosIniciales.Yape || 0}" />
            </div>
            <div class="form-group">
              <label class="form-label">Saldo inicial Plin (S/)</label>
              <input type="number" step="0.01" class="input" id="cfgIniPlin" value="${cfg.saldosIniciales.Plin || 0}" />
            </div>
          </div>
          <div style="margin-top:14px">
            <button class="btn btn-primary" id="btnSaveParams">Guardar Parámetros</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Historial de Ediciones (Auditoría)</div>
            <div class="card-subtitle">Registro de cambios realizados en ventas para evitar errores o pérdidas</div>
          </div>
        </div>
        ${(state.historialEdiciones || []).length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fecha / Hora</th><th>Registro</th><th>Cambios realizados</th></tr></thead>
              <tbody>
                ${[...state.historialEdiciones].reverse().slice(0, 30).map((h) => `
                  <tr>
                    <td class="text-muted" style="white-space:nowrap; font-size:12px">${esc(h.fechaHora)}</td>
                    <td class="font-bold">${esc(h.registro)}</td>
                    <td style="font-size:12.5px">${esc(h.cambios)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Aún no se ha editado ninguna venta. Cuando edites una venta aparecerá aquí el registro de antes y después.</div>`}
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">Respaldo y Datos Locales</div></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn btn-secondary" id="btnBackupJson">${ico('download', 14)} Descargar Respaldo</button>
          <label class="btn btn-secondary" style="cursor:pointer">
            ${ico('upload', 14)} Restaurar Respaldo
            <input type="file" id="inputRestoreJson" accept=".json" style="display:none" />
          </label>
          <button class="btn btn-danger" id="btnResetEmpty">Limpiar todo y empezar en cero</button>
          <button class="btn btn-ghost" id="btnLoadDemo">Cargar ejemplo</button>
        </div>
      </div>
    `;
  }

  /* ================= MODALES ================= */

  function openEditVentaModal(ventaId) {
    const v = state.ventas.find((x) => x.id === ventaId);
    if (!v) return;

    // Abonos vinculados a esta venta (o del mismo cliente sin ventaId) para verlos y editarlos aquí mismo
    const linkedCobros = state.cobros.filter((c) => c.ventaId === v.id);
    const unlinkedCobros = state.cobros.filter((c) => !c.ventaId && c.clienteId === v.clienteId);
    const modalCobros = [...linkedCobros, ...unlinkedCobros].map((c) => ({
      id: c.id,
      fecha: c.fecha || S.todayISO(),
      monto: S.round2(c.monto),
      medioPago: c.medioPago || 'Yape',
      notas: c.notas || '',
      wasUnlinked: !c.ventaId
    }));

    const body = `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" class="input" id="mEVFecha" value="${esc(v.fecha || S.todayISO())}" />
        </div>
        <div class="form-group">
          <label class="form-label">Cliente</label>
          <select class="select" id="mEVCliente">
            ${state.clientes.map((c) => `<option value="${c.id}" ${c.id === v.clienteId ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Presentación</label>
          <select class="select" id="mEVUnidad">
            <option value="bolsa_10kg" ${v.unidad === 'bolsa_10kg' || !v.unidad ? 'selected' : ''}>Bolsas de 10 kg</option>
            <option value="kilo" ${v.unidad === 'kilo' ? 'selected' : ''}>Sacos por Kilo</option>
            <option value="cisco" ${v.unidad === 'cisco' ? 'selected' : ''}>Polvillo / Cisco</option>
            <option value="saco" ${v.unidad === 'saco' ? 'selected' : ''}>Sacos por unidad</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Cantidad</label>
          <input type="number" step="0.1" min="0.1" class="input" id="mEVCant" value="${v.cantidad}" />
        </div>
        <div class="form-group">
          <label class="form-label">Precio Unitario (S/)</label>
          <input type="number" step="0.01" min="0" class="input" id="mEVPrecio" value="${v.precioUnitario}" />
        </div>
        <div class="form-group">
          <label class="form-label">Medio de Pago inicial</label>
          <select class="select" id="mEVMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}" ${m === v.medioPago ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label">Pago inicial (al entregar la venta, S/)</label>
          <input type="number" step="0.01" min="0" class="input" id="mEVPagado" value="${S.round2(v.montoPagado)}" />
        </div>

        <div class="form-group full" style="border-top:1px solid var(--border); padding-top:10px; margin-top:2px">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px">
            <label class="form-label" style="margin:0">Pagos / Abonos adicionales (ej. 500, 600, 1000)</label>
            <button type="button" class="btn btn-secondary btn-sm" id="mEVAddPay">+ Agregar pago</button>
          </div>
          <div id="mEVPaymentsList" style="display:flex; flex-direction:column; gap:6px"></div>
        </div>

        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mEVNotas" value="${esc(v.notas || '')}" />
        </div>
      </div>
      <div class="form-preview" id="mEVPreview"></div>
    `;

    openModal(`Editar Venta — ${getClientName(v.clienteId)}`, body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveEditVenta">Guardar Cambios</button>
    `, () => {
      const renderPayments = () => {
        const box = document.getElementById('mEVPaymentsList');
        if (!modalCobros.length) {
          box.innerHTML = `<div class="form-hint">Sin abonos adicionales. Usa "+ Agregar pago" para anotar cada Yape o efectivo que te envíen.</div>`;
        } else {
          box.innerHTML = modalCobros.map((p, idx) => `
            <div style="display:grid; grid-template-columns:125px 95px 1fr 32px; gap:6px; align-items:center">
              <input type="date" class="input" data-pay-idx="${idx}" data-pay-field="fecha" value="${esc(p.fecha)}" style="padding:6px 8px; font-size:12.5px" />
              <select class="select" data-pay-idx="${idx}" data-pay-field="medioPago" style="padding:6px 6px; font-size:12.5px">
                ${S.MEDIOS_PAGO.map((m) => `<option value="${m}" ${m === p.medioPago ? 'selected' : ''}>${m}</option>`).join('')}
              </select>
              <input type="number" step="0.01" min="0" class="input" data-pay-idx="${idx}" data-pay-field="monto" value="${p.monto}" placeholder="Monto S/" style="padding:6px 8px; font-size:12.5px" />
              <button type="button" class="btn btn-ghost btn-icon-sm" data-pay-del="${idx}" title="Quitar pago">${ico('trash', 14)}</button>
            </div>
          `).join('');

          box.querySelectorAll('[data-pay-field]').forEach((el) => {
            el.addEventListener('input', () => {
              const i = Number(el.dataset.payIdx);
              const f = el.dataset.payField;
              modalCobros[i][f] = f === 'monto' ? S.round2(el.value) : el.value;
              upd();
            });
          });
          box.querySelectorAll('[data-pay-del]').forEach((btn) => {
            btn.onclick = () => {
              modalCobros.splice(Number(btn.dataset.payDel), 1);
              renderPayments();
              upd();
            };
          });
        }
      };

      const upd = () => {
        const cant = S.round2(document.getElementById('mEVCant').value);
        const precio = S.round2(document.getElementById('mEVPrecio').value);
        const tot = S.round2(cant * precio);
        const pagIni = S.round2(document.getElementById('mEVPagado').value);
        const sumAbonos = S.round2(modalCobros.reduce((s, p) => s + S.round2(p.monto), 0));
        const pagTotal = S.round2(pagIni + sumAbonos);
        const falta = S.round2(Math.max(0, tot - pagTotal));
        document.getElementById('mEVPreview').innerHTML = `
          <div>Total venta: <strong class="font-mono">${S.formatMoney(tot)}</strong></div>
          <div>Pagado: <strong class="font-mono text-success">${S.formatMoney(pagTotal)}</strong> · Falta: <strong class="font-mono ${falta > 0 ? 'text-danger' : 'text-success'}">${S.formatMoney(falta)}</strong></div>
        `;
      };

      document.getElementById('mEVAddPay').onclick = () => {
        modalCobros.push({
          id: S.uid('cob'),
          fecha: S.todayISO(),
          monto: 0,
          medioPago: 'Yape',
          notas: 'Abono registrado al editar venta',
          wasUnlinked: false
        });
        renderPayments();
        upd();
      };

      ['mEVCant', 'mEVPrecio', 'mEVPagado'].forEach((id) => document.getElementById(id).addEventListener('input', upd));
      renderPayments();
      upd();

      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveEditVenta').onclick = () => {
        const newFecha = document.getElementById('mEVFecha').value || v.fecha;
        const newCli = document.getElementById('mEVCliente').value;
        const newUnidad = document.getElementById('mEVUnidad').value;
        const newCant = S.round2(document.getElementById('mEVCant').value);
        const newPrecio = S.round2(document.getElementById('mEVPrecio').value);
        if (newCant <= 0) return toast('La cantidad debe ser mayor a 0.', true);
        const newTotal = S.round2(newCant * newPrecio);
        const newMedio = document.getElementById('mEVMedio').value;
        const newPagadoIni = S.round2(Math.max(0, S.round2(document.getElementById('mEVPagado').value)));
        const validAbonos = modalCobros.filter((p) => S.round2(p.monto) > 0);
        const sumAbonos = S.round2(validAbonos.reduce((s, p) => s + S.round2(p.monto), 0));
        const totalPagadoReal = S.round2(newPagadoIni + sumAbonos);
        const newEstado = totalPagadoReal >= newTotal - 0.01 && newTotal > 0 ? 'pagado' : totalPagadoReal > 0.01 ? 'parcial' : 'fiado';
        const newNotas = document.getElementById('mEVNotas').value.trim();

        const diffs = [];
        if (v.cantidad !== newCant) diffs.push(`Cant: ${v.cantidad} → ${newCant}`);
        if (v.precioUnitario !== newPrecio) diffs.push(`Precio: S/${v.precioUnitario} → S/${newPrecio}`);
        if (v.total !== newTotal) diffs.push(`Total: S/${v.total} → S/${newTotal}`);
        if (S.round2(v.montoPagado) !== newPagadoIni) diffs.push(`Pago inicial: S/${v.montoPagado} → S/${newPagadoIni}`);
        if (v.clienteId !== newCli) diffs.push(`Cliente: ${getClientName(v.clienteId)} → ${getClientName(newCli)}`);
        if (v.fecha !== newFecha) diffs.push(`Fecha: ${v.fecha} → ${newFecha}`);

        v.fecha = newFecha;
        v.clienteId = newCli;
        v.unidad = newUnidad;
        v.cantidad = newCant;
        v.precioUnitario = newPrecio;
        v.total = newTotal;
        v.medioPago = newMedio;
        v.estadoPago = newEstado;
        v.montoPagado = Math.min(newTotal, newPagadoIni);
        v.notas = newNotas;

        // Reemplazar los cobros que correspondían a esta venta (vinculados o mostrados del cliente)
        const shownIds = new Set([...linkedCobros, ...unlinkedCobros].map((c) => c.id));
        state.cobros = state.cobros.filter((c) => !shownIds.has(c.id));
        validAbonos.forEach((p) => {
          state.cobros.push({
            id: p.id,
            fecha: p.fecha || S.todayISO(),
            clienteId: newCli,
            ventaId: v.id,
            monto: S.round2(p.monto),
            medioPago: p.medioPago || 'Yape',
            notas: p.notas || `Abono a venta ${formatDateShort(newFecha)}`
          });
        });

        if (!Array.isArray(state.historialEdiciones)) state.historialEdiciones = [];
        state.historialEdiciones.push({
          id: S.uid('hist'),
          fechaHora: new Date().toLocaleString('es-PE'),
          registro: `Venta ${getClientName(newCli)} (${newFecha})`,
          cambios: diffs.length ? diffs.join(' · ') : `Pagos actualizados (Total pagado: S/${totalPagadoReal})`
        });

        closeModal();
        persistAndSync('Venta y pagos guardados correctamente');
      };
    });
  }

  function openNewVentaModal() {
    const activeLote = S.getActiveLote(state);
    const activeStats = activeLote ? S.calcLoteStats(activeLote, state) : null;
    const defaultPrice = state.config.precioSugeridoBolsa || 28;

    const body = `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" class="input" id="mVFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Lote</label>
          <select class="select" id="mVLote">
            ${state.lotes.length ? state.lotes.map((l) => `<option value="${l.id}" ${activeLote && l.id === activeLote.id ? 'selected' : ''}>${esc(l.nombre)}</option>`).join('') : '<option value="">Sin lote</option>'}
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label">Cliente</label>
          <select class="select" id="mVCliente">
            <option value="__nuevo__">+ Crear cliente nuevo...</option>
            ${state.clientes.map((c) => `<option value="${c.id}" data-price="${c.precioHabitual || defaultPrice}">${esc(c.nombre)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group full" id="mVNuevoCliBox" style="display:${state.clientes.length ? 'none' : 'flex'}">
          <label class="form-label">Nombre del nuevo cliente</label>
          <input class="input" id="mVNuevoCliNombre" placeholder="Ej: Pollería El Sol" />
        </div>
        <div class="form-group">
          <label class="form-label">Presentación</label>
          <select class="select" id="mVUnidad">
            <option value="bolsa_10kg">Bolsas de 10 kg</option>
            <option value="kilo">Sacos por Kilo (ej: 335 kg)</option>
            <option value="cisco">Polvillo / Cisco</option>
            <option value="saco">Sacos por unidad</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Cantidad</label>
          <input type="number" step="1" min="1" class="input" id="mVCant" value="20" />
        </div>
        <div class="form-group">
          <label class="form-label">Precio Unitario (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mVPrecio" value="${defaultPrice}" />
        </div>
        <div class="form-group">
          <label class="form-label">Medio de Pago</label>
          <select class="select" id="mVMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Estado de Pago</label>
          <select class="select" id="mVEstado">
            <option value="pagado">Pagado completo</option>
            <option value="parcial">Abono parcial</option>
            <option value="fiado">Fiado completo</option>
          </select>
        </div>
        <div class="form-group" id="mVAbonoBox" style="display:none">
          <label class="form-label">Abono recibido hoy (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mVAbono" value="0" />
        </div>
        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mVNotas" placeholder="Opcional" />
        </div>
      </div>
      <div class="form-preview" id="mVPreview"></div>
    `;

    openModal('Nueva Venta', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveVenta">Guardar Venta</button>
    `, () => {
      const cliSel = document.getElementById('mVCliente');
      if (state.clientes.length) cliSel.selectedIndex = 1;

      const updatePreview = () => {
        const cant = Number(document.getElementById('mVCant').value) || 0;
        const precio = Number(document.getElementById('mVPrecio').value) || 0;
        const total = cant * precio;
        const unidad = document.getElementById('mVUnidad').value;
        const costoUnit = activeStats ? (unidad === 'kilo' ? activeStats.costoPorKilo : activeStats.costoPorBolsa) : 0;
        const gananciaEst = (unidad === 'bolsa_10kg' || unidad === 'kilo') ? total - (cant * costoUnit) : total;
        document.getElementById('mVPreview').innerHTML = `
          <div>Total: <strong class="font-mono">${S.formatMoney(total)}</strong></div>
          <div>Margen est.: <strong class="font-mono ${gananciaEst >= 0 ? 'text-success' : 'text-danger'}">${S.formatMoney(gananciaEst)}</strong></div>
        `;
      };

      cliSel.addEventListener('change', () => {
        const isNew = cliSel.value === '__nuevo__';
        document.getElementById('mVNuevoCliBox').style.display = isNew ? 'flex' : 'none';
        if (!isNew) {
          const opt = cliSel.options[cliSel.selectedIndex];
          if (opt && opt.dataset.price) document.getElementById('mVPrecio').value = opt.dataset.price;
        }
        updatePreview();
      });

      document.getElementById('mVEstado').addEventListener('change', (e) => {
        document.getElementById('mVAbonoBox').style.display = e.target.value === 'parcial' ? 'flex' : 'none';
      });

      ['mVCant', 'mVPrecio', 'mVUnidad'].forEach((id) => document.getElementById(id).addEventListener('input', updatePreview));
      updatePreview();

      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveVenta').onclick = () => {
        let clienteId = cliSel.value;
        if (clienteId === '__nuevo__') {
          const nombre = document.getElementById('mVNuevoCliNombre').value.trim();
          if (!nombre) return toast('Escribe el nombre del cliente.', true);
          const nuevoCli = {
            id: S.uid('cli'),
            nombre,
            telefono: '',
            zona: 'Chavín',
            precioHabitual: Number(document.getElementById('mVPrecio').value) || defaultPrice,
            notas: ''
          };
          state.clientes.push(nuevoCli);
          clienteId = nuevoCli.id;
        }

        const cant = Number(document.getElementById('mVCant').value) || 0;
        const precio = Number(document.getElementById('mVPrecio').value) || 0;
        if (cant <= 0) return toast('La cantidad debe ser mayor a 0.', true);

        const total = Number((cant * precio).toFixed(2));
        const estadoPago = document.getElementById('mVEstado').value;
        let montoPagado = total;
        if (estadoPago === 'fiado') montoPagado = 0;
        if (estadoPago === 'parcial') montoPagado = Math.min(total, Number(document.getElementById('mVAbono').value) || 0);

        state.ventas.push({
          id: S.uid('vta'),
          fecha: document.getElementById('mVFecha').value || S.todayISO(),
          loteId: document.getElementById('mVLote').value,
          clienteId,
          unidad: document.getElementById('mVUnidad').value,
          cantidad: cant,
          precioUnitario: precio,
          total,
          montoPagado,
          medioPago: document.getElementById('mVMedio').value,
          estadoPago,
          notas: document.getElementById('mVNotas').value.trim()
        });

        closeModal();
        persistAndSync('Venta registrada');
      };
    });
  }

  function openNewGastoModal() {
    const presets = [
      { cat: 'Gaseosa', desc: 'Gaseosa / agua' },
      { cat: 'Comida', desc: 'Pollito / comida llenadores' },
      { cat: 'Pasaje', desc: 'Pasaje / moto' },
      { cat: 'Estiba', desc: 'Pago llenador / cargador' },
      { cat: 'Insumos', desc: 'Guantes / cintas / bolsas' },
      { cat: 'Alquiler', desc: 'Alquiler mensual almacén' }
    ];

    const body = `
      <div class="form-group">
        <label class="form-label">Atajos rápidos (1 toque)</label>
        <div class="quick-chips" id="gastoChips">
          ${presets.map((p) => `<button type="button" class="quick-chip" data-cat="${p.cat}" data-desc="${p.desc}">${esc(p.desc)}</button>`).join('')}
        </div>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" class="input" id="mGFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Categoría</label>
          <select class="select" id="mGCat">
            ${S.CATEGORIAS_GASTO.map((c) => `<option value="${c.id}" data-tipo="${c.tipo}">${c.label}</option>`).join('')}
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label">Descripción</label>
          <input class="input" id="mGDesc" placeholder="Ej: Pollito llenadores, pasaje mamá, guantes..." />
        </div>
        <div class="form-group">
          <label class="form-label">Monto (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mGMonto" placeholder="0.00" autofocus />
        </div>
        <div class="form-group">
          <label class="form-label">Medio de Pago</label>
          <select class="select" id="mGMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Responsable</label>
          <input class="input" id="mGResp" value="Esposo" />
        </div>
        <div class="form-group">
          <label class="form-label">¿Es compra directa de carbón? (Dejar en "No" para gastos diarios)</label>
          <select class="select" id="mGLote">
            <option value="">No — Gasto aparte / Caja chica (Recomendado)</option>
            ${state.lotes.filter((l) => l.estado === 'activo').map((l) => `<option value="${l.id}">Sí — Sumar al costo de ${esc(l.nombre)}</option>`).join('')}
          </select>
        </div>
      </div>
    `;

    openModal('Registrar Gasto', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveGasto">Guardar Gasto</button>
    `, () => {
      document.querySelectorAll('#gastoChips .quick-chip').forEach((chip) => {
        chip.onclick = () => {
          document.querySelectorAll('#gastoChips .quick-chip').forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
          document.getElementById('mGCat').value = chip.dataset.cat;
          document.getElementById('mGDesc').value = chip.dataset.desc;
          document.getElementById('mGMonto').focus();
        };
      });
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveGasto').onclick = () => {
        const monto = Number(document.getElementById('mGMonto').value) || 0;
        const desc = document.getElementById('mGDesc').value.trim();
        if (monto <= 0) return toast('Ingresa un monto mayor a 0.', true);
        const catSel = document.getElementById('mGCat');
        const tipo = catSel.options[catSel.selectedIndex]?.dataset?.tipo || 'variable';

        state.gastos.push({
          id: S.uid('gst'),
          fecha: document.getElementById('mGFecha').value || S.todayISO(),
          categoria: catSel.value,
          tipo,
          descripcion: desc || catSel.value,
          monto,
          medioPago: document.getElementById('mGMedio').value,
          responsable: document.getElementById('mGResp').value.trim(),
          loteId: document.getElementById('mGLote').value
        });
        closeModal();
        persistAndSync('Gasto registrado');
      };
    });
  }

  function openNewLoteModal() {
    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Nombre del Lote / Campaña</label>
          <input class="input" id="mLNombre" placeholder="Ej: Lote Diciembre 2026" />
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Inicio</label>
          <input type="date" class="input" id="mLFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Merma estimada (%)</label>
          <input type="number" step="0.5" min="0" max="40" class="input" id="mLMerma" value="${state.config.mermaDefaultPct ?? 8}" />
        </div>
        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mLNotas" placeholder="Opcional" />
        </div>
      </div>
    `;

    openModal('Nuevo Lote', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveLote">Crear Lote</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveLote').onclick = () => {
        const nombre = document.getElementById('mLNombre').value.trim();
        if (!nombre) return toast('Escribe un nombre para el lote.', true);
        state.lotes.push({
          id: S.uid('lote'),
          nombre,
          fechaInicio: document.getElementById('mLFecha').value || S.todayISO(),
          fechaCierre: '',
          estado: 'activo',
          mermaEstimadaPct: Number(document.getElementById('mLMerma').value) || 8,
          notas: document.getElementById('mLNotas').value.trim()
        });
        closeModal();
        persistAndSync('Lote creado');
      };
    });
  }

  function openNewCompraModal(preselectedLoteId) {
    if (!state.lotes.length) {
      toast('Primero crea un lote.', true);
      openNewLoteModal();
      return;
    }
    const activeLote = S.getActiveLote(state);
    const targetLote = preselectedLoteId || (activeLote ? activeLote.id : state.lotes[0].id);

    const body = `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Lote</label>
          <select class="select" id="mCLote">
            ${state.lotes.map((l) => `<option value="${l.id}" ${l.id === targetLote ? 'selected' : ''}>${esc(l.nombre)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" class="input" id="mCFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de Carbón</label>
          <select class="select" id="mCTipo">
            <option value="Bueno">Carbón Bueno (Algarrobo)</option>
            <option value="Regular">Carbón Regular (Paraguayo)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Proveedor</label>
          <select class="select" id="mCProv">
            <option value="">Sin especificar</option>
            ${state.proveedores.map((p) => `<option value="${p.id}">${esc(p.nombre)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Kilos Totales *</label>
          <input type="number" step="1" min="1" class="input" id="mCKilos" placeholder="Ej: 6400" />
        </div>
        <div class="form-group">
          <label class="form-label">Sacos aprox.</label>
          <input type="number" step="1" min="0" class="input" id="mCSacos" placeholder="Ej: 80" />
        </div>
        <div class="form-group">
          <label class="form-label">Monto Carbón (S/) *</label>
          <input type="number" step="0.1" min="0" class="input" id="mCMonto" placeholder="0.00" />
        </div>
        <div class="form-group">
          <label class="form-label">Flete (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mCFlete" value="0" />
        </div>
        <div class="form-group">
          <label class="form-label">Descarga (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mCDescarga" value="0" />
        </div>
        <div class="form-group">
          <label class="form-label">Bolsas vacías (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mCBolsas" value="0" />
        </div>
        <div class="form-group">
          <label class="form-label">Medio de Pago</label>
          <select class="select" id="mCMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Notas</label>
          <input class="input" id="mCNotas" placeholder="Opcional" />
        </div>
      </div>
    `;

    openModal('Registrar Compra de Carbón', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveCompra">Guardar Compra</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveCompra').onclick = () => {
        const kilos = Number(document.getElementById('mCKilos').value) || 0;
        const montoCarbon = Number(document.getElementById('mCMonto').value) || 0;
        if (kilos <= 0 || montoCarbon <= 0) return toast('Ingresa kilos totales y monto del carbón.', true);

        state.compras.push({
          id: S.uid('cmp'),
          loteId: document.getElementById('mCLote').value,
          fecha: document.getElementById('mCFecha').value || S.todayISO(),
          tipoCarbon: document.getElementById('mCTipo').value,
          proveedorId: document.getElementById('mCProv').value,
          sacos: Number(document.getElementById('mCSacos').value) || 0,
          kilos,
          montoCarbon,
          flete: Number(document.getElementById('mCFlete').value) || 0,
          descarga: Number(document.getElementById('mCDescarga').value) || 0,
          bolsasVacias: Number(document.getElementById('mCBolsas').value) || 0,
          medioPago: document.getElementById('mCMedio').value,
          notas: document.getElementById('mCNotas').value.trim()
        });
        closeModal();
        persistAndSync('Compra agregada al lote');
      };
    });
  }

  function openNewClienteModal() {
    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Nombre del Cliente *</label>
          <input class="input" id="mCliNombre" placeholder="Ej: Pollería El Brasero" />
        </div>
        <div class="form-group">
          <label class="form-label">Teléfono</label>
          <input class="input" id="mCliTel" placeholder="943123456" />
        </div>
        <div class="form-group">
          <label class="form-label">Precio habitual (S/)</label>
          <input type="number" step="0.5" class="input" id="mCliPrecio" value="${state.config.precioSugeridoBolsa || 28}" />
        </div>
        <div class="form-group full">
          <label class="form-label">Zona / Dirección</label>
          <input class="input" id="mCliZona" placeholder="Chavín" />
        </div>
        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mCliNotas" placeholder="Opcional" />
        </div>
      </div>
    `;
    openModal('Nuevo Cliente', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveCli">Guardar Cliente</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveCli').onclick = () => {
        const nombre = document.getElementById('mCliNombre').value.trim();
        if (!nombre) return toast('Ingresa el nombre.', true);
        state.clientes.push({
          id: S.uid('cli'),
          nombre,
          telefono: document.getElementById('mCliTel').value.trim(),
          precioHabitual: Number(document.getElementById('mCliPrecio').value) || 28,
          zona: document.getElementById('mCliZona').value.trim(),
          notas: document.getElementById('mCliNotas').value.trim()
        });
        closeModal();
        persistAndSync('Cliente guardado');
      };
    });
  }

  function openNewCobroModal(preClientId) {
    const deudores = state.clientes.filter((c) => S.calcClientBalance(c.id, state).deuda > 0.01);
    const list = deudores.length ? deudores : state.clientes;
    if (!list.length) return toast('Primero registra un cliente.', true);

    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Cliente</label>
          <select class="select" id="mCbCli">
            ${list.map((c) => {
              const d = S.calcClientBalance(c.id, state).deuda;
              return `<option value="${c.id}" ${c.id === preClientId ? 'selected' : ''}>${esc(c.nombre)} (Debe: ${S.formatMoney(d)})</option>`;
            }).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" class="input" id="mCbFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Monto recibido (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mCbMonto" />
        </div>
        <div class="form-group">
          <label class="form-label">Medio de Pago</label>
          <select class="select" id="mCbMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Nota</label>
          <input class="input" id="mCbNota" placeholder="Opcional" />
        </div>
      </div>
    `;
    openModal('Registrar Abono', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-success" id="mSaveCobro">Guardar Cobro</button>
    `, () => {
      const cliSel = document.getElementById('mCbCli');
      const fillDeuda = () => {
        const d = S.calcClientBalance(cliSel.value, state).deuda;
        if (d > 0) document.getElementById('mCbMonto').value = d.toFixed(2);
      };
      cliSel.addEventListener('change', fillDeuda);
      fillDeuda();
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveCobro').onclick = () => {
        const monto = Number(document.getElementById('mCbMonto').value) || 0;
        if (monto <= 0) return toast('Ingresa un monto mayor a 0.', true);
        state.cobros.push({
          id: S.uid('cob'),
          fecha: document.getElementById('mCbFecha').value || S.todayISO(),
          clienteId: cliSel.value,
          monto,
          medioPago: document.getElementById('mCbMedio').value,
          notas: document.getElementById('mCbNota').value.trim()
        });
        closeModal();
        persistAndSync('Abono registrado');
      };
    });
  }

  function openWhatsAppModal(clienteId, defaultType) {
    const cli = state.clientes.find((c) => c.id === clienteId);
    if (!cli) return;
    const bal = S.calcClientBalance(cli.id, state);
    const buildMsg = (type) => {
      if (type === 'venta') {
        return `Hola ${cli.nombre}, ¿cómo estás? Te escribimos de Carbón Chavín. Esta semana estamos pasando por tu zona con carbón selecto (Algarrobo + Paraguayo) en bolsas de 10 kg. ¿Cuántas bolsas te separamos?`;
      }
      return `Hola ${cli.nombre}, ¿qué tal? Te saluda Carbón Chavín. Te recordamos amablemente que tienes un saldo pendiente de ${S.formatMoney(bal.deuda)}. Si deseas puedes yapearnos o coordinar el pago. ¡Gracias!`;
    };

    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Teléfono / WhatsApp de ${esc(cli.nombre)} (9 dígitos Perú)</label>
          <input class="input" id="mWaTel" placeholder="Ej: 943123456" value="${esc(cli.telefono || '')}" />
          <span class="form-hint">Si lo escribes ahora, se guardará automáticamente en el cliente.</span>
        </div>
        <div class="form-group full">
          <label class="form-label">Tipo de mensaje</label>
          <div class="quick-chips" id="waTypeChips">
            <button type="button" class="quick-chip ${defaultType !== 'venta' ? 'active' : ''}" data-watype="deuda">Recordatorio de deuda</button>
            <button type="button" class="quick-chip ${defaultType === 'venta' ? 'active' : ''}" data-watype="venta">Aviso de venta / reparto</button>
          </div>
        </div>
        <div class="form-group full">
          <label class="form-label">Mensaje (puedes editarlo antes de enviar)</label>
          <textarea class="textarea" id="mWaMsg" style="min-height:110px">${esc(buildMsg(defaultType || 'deuda'))}</textarea>
        </div>
      </div>
    `;

    openModal(`WhatsApp a ${cli.nombre}`, body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-success" id="mSendWa">${ico('message', 14)} Abrir en WhatsApp</button>
    `, () => {
      document.querySelectorAll('#waTypeChips .quick-chip').forEach((chip) => {
        chip.onclick = () => {
          document.querySelectorAll('#waTypeChips .quick-chip').forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
          document.getElementById('mWaMsg').value = buildMsg(chip.dataset.watype);
        };
      });
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSendWa').onclick = () => {
        const rawTel = document.getElementById('mWaTel').value.trim();
        const digits = rawTel.replace(/\D/g, '');
        if (digits.length < 9) return toast('Ingresa un número de WhatsApp válido (9 dígitos).', true);
        if (rawTel !== (cli.telefono || '')) {
          cli.telefono = rawTel;
          persistAndSync('Teléfono guardado en cliente');
        }
        const phoneIntl = digits.startsWith('51') ? digits : '51' + digits;
        const text = encodeURIComponent(document.getElementById('mWaMsg').value.trim());
        closeModal();
        window.open(`https://wa.me/${phoneIntl}?text=${text}`, '_blank');
      };
    });
  }

  function openNewProveedorModal() {
    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Nombre *</label>
          <input class="input" id="mPrNombre" placeholder="Ej: Carbón del Norte" />
        </div>
        <div class="form-group">
          <label class="form-label">Tipo</label>
          <select class="select" id="mPrTipo">
            <option value="Carbón Bueno">Carbón Bueno</option>
            <option value="Carbón Regular">Carbón Regular</option>
            <option value="Transporte / Flete">Transporte / Flete</option>
            <option value="Bolsas / Insumos">Bolsas / Insumos</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Teléfono</label>
          <input class="input" id="mPrTel" placeholder="943123456" />
        </div>
        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mPrNotas" placeholder="Opcional" />
        </div>
      </div>
    `;
    openModal('Nuevo Proveedor', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveProv">Guardar</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveProv').onclick = () => {
        const nombre = document.getElementById('mPrNombre').value.trim();
        if (!nombre) return toast('Escribe el nombre.', true);
        state.proveedores.push({
          id: S.uid('prov'),
          nombre,
          tipo: document.getElementById('mPrTipo').value,
          telefono: document.getElementById('mPrTel').value.trim(),
          notas: document.getElementById('mPrNotas').value.trim()
        });
        closeModal();
        persistAndSync('Proveedor guardado');
      };
    });
  }

  function openConfigOwnerLoanModal() {
    const p = state.prestamoDueno || { montoPrestado: 7000, notas: '' };
    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Monto total prestado al negocio (S/)</label>
          <input type="number" step="0.1" class="input" id="mOwMonto" value="${p.montoPrestado || 0}" />
        </div>
        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mOwNotas" value="${esc(p.notas || '')}" placeholder="Ej: Capital para compra Paraguayo" />
        </div>
      </div>
    `;
    openModal('Capital Prestado por el Dueño', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveOw">Guardar</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveOw').onclick = () => {
        state.prestamoDueno = {
          montoPrestado: Number(document.getElementById('mOwMonto').value) || 0,
          notas: document.getElementById('mOwNotas').value.trim()
        };
        closeModal();
        persistAndSync('Capital prestado actualizado');
      };
    });
  }

  function openAddOwnerDevModal() {
    const body = `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" class="input" id="mDvFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Monto (S/)</label>
          <input type="number" step="0.1" min="0" class="input" id="mDvMonto" placeholder="Ej: 2000" />
        </div>
        <div class="form-group full">
          <label class="form-label">Concepto</label>
          <input class="input" id="mDvConcepto" placeholder="Ej: Pago terreno / Gastos personales / Devolución" />
        </div>
        <div class="form-group full">
          <label class="form-label">Medio de donde salió el dinero</label>
          <select class="select" id="mDvMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
      </div>
    `;
    openModal('Registrar Devolución / Retiro al Dueño', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveDv">Guardar</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveDv').onclick = () => {
        const monto = Number(document.getElementById('mDvMonto').value) || 0;
        if (monto <= 0) return toast('Ingresa un monto mayor a 0.', true);
        if (!Array.isArray(state.devolucionesDueno)) state.devolucionesDueno = [];
        state.devolucionesDueno.push({
          id: S.uid('dev'),
          fecha: document.getElementById('mDvFecha').value || S.todayISO(),
          monto,
          concepto: document.getElementById('mDvConcepto').value.trim() || 'Devolución al dueño',
          medioPago: document.getElementById('mDvMedio').value
        });
        closeModal();
        persistAndSync('Devolución registrada');
      };
    });
  }

  function openConfigLoanModal() {
    const p = state.prestamo;
    const body = `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Banco o Caja</label>
          <input class="input" id="mLnBanco" value="${esc(p.banco || '')}" placeholder="Ej: BCP, Caja Huancayo" />
        </div>
        <div class="form-group">
          <label class="form-label">Monto recibido (S/)</label>
          <input type="number" step="1" class="input" id="mLnMonto" value="${p.montoTotal || 0}" />
        </div>
        <div class="form-group">
          <label class="form-label">Cuota mensual fija (S/)</label>
          <input type="number" step="0.1" class="input" id="mLnCuota" value="${p.cuotaMensual || 0}" />
        </div>
        <div class="form-group">
          <label class="form-label">Total de cuotas</label>
          <input type="number" step="1" class="input" id="mLnTotal" value="${p.totalCuotas || 12}" />
        </div>
        <div class="form-group">
          <label class="form-label">Día de vencimiento</label>
          <input type="number" min="1" max="31" class="input" id="mLnDia" value="${p.diaVencimiento || 15}" />
        </div>
      </div>
    `;
    openModal('Configurar Préstamo', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveLoan">Guardar</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveLoan').onclick = () => {
        const cuota = Number(document.getElementById('mLnCuota').value) || 0;
        const total = Number(document.getElementById('mLnTotal').value) || 0;
        if (cuota <= 0 || total <= 0) return toast('Ingresa la cuota y el total de cuotas.', true);
        state.prestamo = {
          banco: document.getElementById('mLnBanco').value.trim() || 'Préstamo Bancario',
          montoTotal: Number(document.getElementById('mLnMonto').value) || 0,
          cuotaMensual: cuota,
          totalCuotas: total,
          diaVencimiento: Number(document.getElementById('mLnDia').value) || 15,
          fechaInicio: state.prestamo.fechaInicio || S.todayISO(),
          activo: true
        };
        closeModal();
        persistAndSync('Préstamo configurado');
      };
    });
  }

  function openPayLoanModal() {
    const nextNum = state.cuotasPrestamo.length + 1;
    const body = `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Número de Cuota</label>
          <input type="number" class="input" id="mPlNum" value="${nextNum}" />
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" class="input" id="mPlFecha" value="${S.todayISO()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Monto Pagado (S/)</label>
          <input type="number" step="0.1" class="input" id="mPlMonto" value="${state.prestamo.cuotaMensual || 0}" />
        </div>
        <div class="form-group">
          <label class="form-label">Medio de Pago</label>
          <select class="select" id="mPlMedio">
            ${S.MEDIOS_PAGO.map((m) => `<option value="${m}">${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label">Notas</label>
          <input class="input" id="mPlNota" placeholder="Opcional" />
        </div>
      </div>
    `;
    openModal('Pagar Cuota del Préstamo', body, `
      <button class="btn btn-secondary" id="mCancel">Cancelar</button>
      <button class="btn btn-primary" id="mSaveCuota">Registrar Pago</button>
    `, () => {
      document.getElementById('mCancel').onclick = closeModal;
      document.getElementById('mSaveCuota').onclick = () => {
        const monto = Number(document.getElementById('mPlMonto').value) || 0;
        if (monto <= 0) return toast('Ingresa el monto pagado.', true);
        state.cuotasPrestamo.push({
          id: S.uid('cuo'),
          numero: Number(document.getElementById('mPlNum').value) || nextNum,
          fecha: document.getElementById('mPlFecha').value || S.todayISO(),
          monto,
          medioPago: document.getElementById('mPlMedio').value,
          notas: document.getElementById('mPlNota').value.trim()
        });
        closeModal();
        persistAndSync('Cuota registrada');
      };
    });
  }

  function exportReportCSV() {
    const rows = [['TIPO', 'FECHA', 'DETALLE', 'CANTIDAD', 'MONTO (S/)', 'MEDIO PAGO', 'ESTADO / CATEGORIA']];
    state.ventas.forEach((v) => rows.push(['VENTA', v.fecha, getClientName(v.clienteId), v.cantidad, v.total, v.medioPago, v.estadoPago]));
    state.gastos.forEach((g) => rows.push(['GASTO', g.fecha, g.descripcion, 1, -g.monto, g.medioPago, g.categoria]));
    state.cuotasPrestamo.forEach((c) => rows.push(['PRESTAMO', c.fecha, 'Cuota #' + c.numero, 1, -c.monto, c.medioPago, 'Banco']));
    const csv = '\uFEFF' + rows.map((r) => r.map((x) => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `reporte-carbon-chavin-${S.todayISO()}.csv`;
    a.click();
    toast('Archivo CSV descargado');
  }

  /* ================= EVENTOS ================= */

  function bindViewEvents() {
    const clearDemo = document.getElementById('btnClearDemoTop');
    if (clearDemo) {
      clearDemo.onclick = () => {
        if (!confirm('¿Borrar los datos de ejemplo y empezar limpio con tu negocio real?')) return;
        const { scriptUrl, apiPin, theme } = state.config;
        state = S.createEmptyState();
        state.config.scriptUrl = scriptUrl;
        state.config.apiPin = apiPin;
        state.config.theme = theme;
        persistAndSync('Sistema limpio para tus datos reales');
      };
    }

    document.querySelectorAll('[data-subtab]').forEach((b) => {
      b.onclick = () => {
        const [sec, tab] = b.dataset.subtab.split(':');
        if (sec === 'ventas') ventasSubTab = tab;
        if (sec === 'gastos') gastosSubTab = tab;
        if (sec === 'lotes') lotesSubTab = tab;
        render();
      };
    });

    document.querySelectorAll('[data-goto]').forEach((b) => { b.onclick = () => navigate(b.dataset.goto); });

    const qaVenta = document.getElementById('qaVenta');
    if (qaVenta) qaVenta.onclick = openNewVentaModal;
    const qaGasto = document.getElementById('qaGasto');
    if (qaGasto) qaGasto.onclick = openNewGastoModal;
    const qaCobro = document.getElementById('qaCobro');
    if (qaCobro) qaCobro.onclick = () => openNewCobroModal();
    const qaCompra = document.getElementById('qaCompra');
    if (qaCompra) qaCompra.onclick = () => openNewCompraModal();

    const btnNewLote = document.getElementById('btnNewLote');
    if (btnNewLote) btnNewLote.onclick = openNewLoteModal;
    const btnNewCompra = document.getElementById('btnNewCompra');
    if (btnNewCompra) btnNewCompra.onclick = () => openNewCompraModal();

    document.querySelectorAll('[data-add-compra]').forEach((b) => { b.onclick = () => openNewCompraModal(b.dataset.addCompra); });
    document.querySelectorAll('[data-close-lote]').forEach((b) => {
      b.onclick = () => {
        const lote = state.lotes.find((l) => l.id === b.dataset.closeLote);
        if (!lote || !confirm(`¿Cerrar "${lote.nombre}" para calcular la merma real exacta?`)) return;
        lote.estado = 'cerrado';
        lote.fechaCierre = S.todayISO();
        persistAndSync('Lote cerrado y merma calculada');
      };
    });
    document.querySelectorAll('[data-reopen-lote]').forEach((b) => {
      b.onclick = () => {
        const lote = state.lotes.find((l) => l.id === b.dataset.reopenLote);
        if (!lote) return;
        lote.estado = 'activo';
        lote.fechaCierre = '';
        persistAndSync('Lote reabierto');
      };
    });
    document.querySelectorAll('[data-del-compra]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar esta compra?')) return;
        state.compras = state.compras.filter((c) => c.id !== b.dataset.delCompra);
        persistAndSync('Compra eliminada');
      };
    });

    const btnAddVenta = document.getElementById('btnAddVenta');
    if (btnAddVenta) btnAddVenta.onclick = openNewVentaModal;
    const salesSearch = document.getElementById('salesSearch');
    if (salesSearch) salesSearch.oninput = (e) => { salesFilterSearch = e.target.value; render(); };
    const salesStatus = document.getElementById('salesStatus');
    if (salesStatus) salesStatus.onchange = (e) => { salesFilterStatus = e.target.value; render(); };
    document.querySelectorAll('[data-edit-venta]').forEach((b) => {
      b.onclick = () => openEditVentaModal(b.dataset.editVenta);
    });
    document.querySelectorAll('[data-del-venta]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar esta venta?')) return;
        state.ventas = state.ventas.filter((v) => v.id !== b.dataset.delVenta);
        persistAndSync('Venta eliminada');
      };
    });

    const btnAddCli = document.getElementById('btnAddCliente');
    if (btnAddCli) btnAddCli.onclick = openNewClienteModal;
    const btnAddCobro = document.getElementById('btnAddCobro');
    if (btnAddCobro) btnAddCobro.onclick = () => openNewCobroModal();
    document.querySelectorAll('[data-cobrar-cli]').forEach((b) => { b.onclick = () => openNewCobroModal(b.dataset.cobrarCli); });
    document.querySelectorAll('[data-wa-cli]').forEach((b) => { b.onclick = () => openWhatsAppModal(b.dataset.waCli, b.dataset.waType); });
    document.querySelectorAll('[data-del-cli]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar este cliente?')) return;
        state.clientes = state.clientes.filter((c) => c.id !== b.dataset.delCli);
        persistAndSync('Cliente eliminado');
      };
    });
    document.querySelectorAll('[data-del-cobro]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar este abono?')) return;
        state.cobros = state.cobros.filter((c) => c.id !== b.dataset.delCobro);
        persistAndSync('Abono eliminado');
      };
    });

    const btnAddGasto = document.getElementById('btnAddGasto');
    if (btnAddGasto) btnAddGasto.onclick = openNewGastoModal;
    const expCat = document.getElementById('expenseCatFilter');
    if (expCat) expCat.onchange = (e) => { expenseFilterCat = e.target.value; render(); };
    document.querySelectorAll('[data-del-gasto]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar este gasto?')) return;
        state.gastos = state.gastos.filter((g) => g.id !== b.dataset.delGasto);
        persistAndSync('Gasto eliminado');
      };
    });

    const btnAddProv = document.getElementById('btnAddProv');
    if (btnAddProv) btnAddProv.onclick = openNewProveedorModal;
    document.querySelectorAll('[data-del-prov]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar este proveedor?')) return;
        state.proveedores = state.proveedores.filter((p) => p.id !== b.dataset.delProv);
        persistAndSync('Proveedor eliminado');
      };
    });

    const btnCfgLoan = document.getElementById('btnConfigLoan');
    if (btnCfgLoan) btnCfgLoan.onclick = openConfigLoanModal;
    const btnPayLoan = document.getElementById('btnPayLoan');
    if (btnPayLoan) btnPayLoan.onclick = openPayLoanModal;
    const btnCfgOw = document.getElementById('btnConfigOwnerLoan');
    if (btnCfgOw) btnCfgOw.onclick = openConfigOwnerLoanModal;
    const btnAddDv = document.getElementById('btnAddOwnerDev');
    if (btnAddDv) btnAddDv.onclick = openAddOwnerDevModal;
    document.querySelectorAll('[data-del-dev]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar este registro de devolución?')) return;
        state.devolucionesDueno = (state.devolucionesDueno || []).filter((d) => d.id !== b.dataset.delDev);
        persistAndSync('Registro eliminado');
      };
    });
    document.querySelectorAll('[data-del-cuota]').forEach((b) => {
      b.onclick = () => {
        if (!confirm('¿Eliminar esta cuota?')) return;
        state.cuotasPrestamo = state.cuotasPrestamo.filter((c) => c.id !== b.dataset.delCuota);
        persistAndSync('Cuota eliminada');
      };
    });

    const repPreset = document.getElementById('repPreset');
    if (repPreset) {
      repPreset.onchange = (e) => {
        reportPreset = e.target.value;
        if (reportPreset !== 'personalizado' && reportPreset !== 'por_lote') {
          const d = getPresetDates(reportPreset);
          reportFrom = d.from;
          reportTo = d.to;
        }
        render();
      };
    }
    const repLote = document.getElementById('repLote');
    if (repLote) repLote.onchange = (e) => { reportLoteId = e.target.value; render(); };
    const repFromEl = document.getElementById('repFrom');
    if (repFromEl) repFromEl.onchange = (e) => { reportPreset = 'personalizado'; reportFrom = e.target.value; render(); };
    const repToEl = document.getElementById('repTo');
    if (repToEl) repToEl.onchange = (e) => { reportPreset = 'personalizado'; reportTo = e.target.value; render(); };
    const btnExportCSV = document.getElementById('btnExportCSV');
    if (btnExportCSV) btnExportCSV.onclick = exportReportCSV;
    const btnPrintReport = document.getElementById('btnPrintReport');
    if (btnPrintReport) btnPrintReport.onclick = () => window.print();

    const btnSaveCloud = document.getElementById('btnSaveCloud');
    if (btnSaveCloud) {
      btnSaveCloud.onclick = () => {
        state.config.scriptUrl = document.getElementById('cfgScriptUrl').value.trim();
        state.config.apiPin = document.getElementById('cfgPin').value.trim();
        S.saveState(state);
        updateSyncPill();
        toast('Conexión guardada');
      };
    }
    const btnCloudPull = document.getElementById('btnCloudPull');
    if (btnCloudPull) btnCloudPull.onclick = () => pullFromCloud(false);
    const btnCloudPush = document.getElementById('btnCloudPush');
    if (btnCloudPush) btnCloudPush.onclick = () => persistAndSync('Datos enviados a Google Sheets');

    const btnSaveParams = document.getElementById('btnSaveParams');
    if (btnSaveParams) {
      btnSaveParams.onclick = () => {
        state.config.alquilerMensual = Number(document.getElementById('cfgAlquiler').value) || 0;
        state.config.mermaDefaultPct = Number(document.getElementById('cfgMerma').value) || 8;
        state.config.precioSugeridoBolsa = Number(document.getElementById('cfgPrecio').value) || 28;
        state.config.saldosIniciales.Efectivo = Number(document.getElementById('cfgIniEf').value) || 0;
        state.config.saldosIniciales.Yape = Number(document.getElementById('cfgIniYape').value) || 0;
        state.config.saldosIniciales.Plin = Number(document.getElementById('cfgIniPlin').value) || 0;
        persistAndSync('Parámetros guardados');
      };
    }

    const btnBackup = document.getElementById('btnBackupJson');
    if (btnBackup) {
      btnBackup.onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `backup-carbon-chavin-${S.todayISO()}.json`;
        a.click();
        toast('Respaldo descargado');
      };
    }

    const inpRestore = document.getElementById('inputRestoreJson');
    if (inpRestore) {
      inpRestore.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            state = S.normalizeState(JSON.parse(reader.result));
            persistAndSync('Respaldo restaurado');
          } catch (err) {
            toast('Archivo inválido', true);
          }
        };
        reader.readAsText(file);
      };
    }

    const btnResetEmpty = document.getElementById('btnResetEmpty');
    if (btnResetEmpty) {
      btnResetEmpty.onclick = () => {
        if (!confirm('¿Borrar todos los registros locales y empezar en cero?')) return;
        const { scriptUrl, apiPin, theme } = state.config;
        state = S.createEmptyState();
        state.config.scriptUrl = scriptUrl;
        state.config.apiPin = apiPin;
        state.config.theme = theme;
        persistAndSync('Sistema reiniciado en cero');
      };
    }

    const btnLoadDemo = document.getElementById('btnLoadDemo');
    if (btnLoadDemo) {
      btnLoadDemo.onclick = () => {
        if (!confirm('¿Cargar el ejemplo de demostración?')) return;
        state = S.createDemoState();
        S.saveState(state);
        render();
        toast('Datos de ejemplo cargados');
      };
    }
  }

  function init() {
    hydrateStaticIcons();
    applyTheme();

    document.querySelectorAll('.nav-item, .mobile-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.getElementById('btnOpenMenu').onclick = () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarOverlay').classList.add('open');
    };
    document.getElementById('sidebarOverlay').onclick = () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarOverlay').classList.remove('open');
    };

    document.getElementById('modalClose').onclick = closeModal;
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });

    document.getElementById('btnTopQuickSale').onclick = openNewVentaModal;
    document.getElementById('btnTopQuickExpense').onclick = openNewGastoModal;

    document.getElementById('btnThemeToggle').onclick = () => {
      state.config.theme = state.config.theme === 'dark' ? 'light' : 'dark';
      S.saveState(state);
      applyTheme();
    };

    document.getElementById('btnSyncNow').onclick = () => pullFromCloud(false);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    render();
    if (state.config.scriptUrl) pullFromCloud(true);

    // Auto-sincronizar al volver a abrir la app en Android/iPhone para evitar datos desactualizados
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && state.config.scriptUrl) {
        pullFromCloud(true);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
