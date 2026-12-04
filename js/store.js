/* Carbón Chavín — Motor de Datos, Cálculos Financieros y Sincronización Nube */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'carbon_chavin_state_v3';
  const DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwhDImRU72M88MuC-Wmct1nA4CeImS_M9xg4sbAlSLXtrSqamosW1mnkZxV9okM8FWBAg/exec';
  const DEFAULT_API_PIN = 'chavin2026';

  const MEDIOS_PAGO = ['Efectivo', 'Yape', 'Plin', 'Transferencia', 'Caja Chica'];

  const CATEGORIAS_GASTO = [
    { id: 'Alquiler', label: 'Alquiler de almacén', tipo: 'fijo', icon: '🏠' },
    { id: 'Gaseosa', label: 'Gaseosa / Agua / Bebidas', tipo: 'variable', icon: '🥤' },
    { id: 'Comida', label: 'Comida / Pollito / Almuerzo', tipo: 'variable', icon: '🍽️' },
    { id: 'Pasaje', label: 'Pasajes (Moto / Mamá / Llenador)', tipo: 'variable', icon: '🚌' },
    { id: 'Estiba', label: 'Llenador / Estiba / Cargadores', tipo: 'variable', icon: '💪' },
    { id: 'Insumos', label: 'Guantes / Cintas / Bolsas / Rafia', tipo: 'variable', icon: '🛍️' },
    { id: 'Flete', label: 'Flete / Transporte', tipo: 'variable', icon: '🚛' },
    { id: 'Servicios', label: 'Luz / Agua / Celular', tipo: 'fijo', icon: '💡' },
    { id: 'Otros', label: 'Otros gastos', tipo: 'variable', icon: '🧾' }
  ];

  function toNum(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    if (v === null || v === undefined || v === '') return 0;
    const s = String(v).trim().replace(/\s+/g, '');
    // Si tiene coma y punto (ej. 1,234.50), quitar coma de miles; si solo tiene coma (ej. 2112,6), cambiar a punto
    const normalized = (s.includes(',') && s.includes('.'))
      ? s.replace(/,/g, '')
      : s.replace(',', '.');
    const n = Number(normalized);
    return Number.isFinite(n) ? n : 0;
  }

  function round2(n) {
    return Math.round((toNum(n) + Number.EPSILON) * 100) / 100;
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function shiftDaysISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatMoney(n) {
    const val = Number(n) || 0;
    const sign = val < 0 ? '-' : '';
    return sign + 'S/ ' + Math.abs(val).toLocaleString('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function formatNumber(n, decimals) {
    const val = Number(n) || 0;
    return val.toLocaleString('es-PE', {
      minimumFractionDigits: decimals || 0,
      maximumFractionDigits: decimals || 0
    });
  }

  function createEmptyState() {
    return {
      isDemo: false,
      config: {
        negocio: 'Carbón Chavín',
        alquilerMensual: 250,
        mermaDefaultPct: 8,
        precioSugeridoBolsa: 45,
        scriptUrl: DEFAULT_SCRIPT_URL,
        apiPin: DEFAULT_API_PIN,
        lastSync: null,
        theme: 'light',
        saldosIniciales: { Efectivo: 0, Yape: 0, Plin: 0, Transferencia: 0, 'Caja Chica': 0 }
      },
      lotes: [],
      compras: [],
      ventas: [],
      clientes: [],
      cobros: [],
      gastos: [],
      proveedores: [],
      prestamo: {
        banco: '',
        montoTotal: 0,
        cuotaMensual: 0,
        totalCuotas: 0,
        diaVencimiento: 15,
        fechaInicio: todayISO(),
        activo: false
      },
      cuotasPrestamo: [],
      prestamoDueno: {
        montoPrestado: 7000,
        notas: 'Capital prestado por el dueño para compra de Paraguayo'
      },
      devolucionesDueno: [
        {
          id: 'dev_terreno_1',
          fecha: '2026-11-28',
          monto: 2000,
          concepto: 'Pago terreno (descontado de S/ 7,000)',
          medioPago: 'Efectivo'
        }
      ],
      historialEdiciones: []
    };
  }

  function createDemoState() {
    const loteId = 'lote_demo_1';
    const prov1 = 'prov_demo_1';
    const prov2 = 'prov_demo_2';
    const prov3 = 'prov_demo_3';
    const cli1 = 'cli_demo_1';
    const cli2 = 'cli_demo_2';
    const cli3 = 'cli_demo_3';
    const cli4 = 'cli_demo_4';

    return {
      isDemo: true,
      config: {
        negocio: 'Carbón Chavín',
        alquilerMensual: 600,
        mermaDefaultPct: 8,
        precioSugeridoBolsa: 28,
        scriptUrl: '',
        apiPin: '',
        lastSync: null,
        theme: 'light',
        saldosIniciales: { Efectivo: 1200, Yape: 850, Plin: 150, Transferencia: 0 }
      },
      lotes: [
        {
          id: loteId,
          nombre: 'Lote Campaña Actual (Ejemplo)',
          fechaInicio: shiftDaysISO(-18),
          fechaCierre: '',
          estado: 'activo',
          mermaEstimadaPct: 8,
          notas: 'Mezcla de carbón bueno + carbón regular embolsado en 10 kg selecto.'
        }
      ],
      proveedores: [
        { id: prov1, nombre: 'Carbón del Norte EIRL', tipo: 'Carbón Bueno', telefono: '943112233', notas: 'Sacos de 75–85 kg, muy buena brasa' },
        { id: prov2, nombre: 'Distribuidora Santa Clara', tipo: 'Carbón Regular', telefono: '943445566', notas: 'Más económico, ideal para mezclar' },
        { id: prov3, nombre: 'Transportes Huari Express', tipo: 'Transporte / Flete', telefono: '943778899', notas: 'Camión directo hasta almacén en Chavín' }
      ],
      compras: [
        {
          id: 'cmp_demo_1',
          loteId: loteId,
          fecha: shiftDaysISO(-18),
          tipoCarbon: 'Bueno',
          proveedorId: prov1,
          sacos: 80,
          kilos: 6400,
          montoCarbon: 10880,
          flete: 950,
          descarga: 180,
          bolsasVacias: 240,
          medioPago: 'Efectivo',
          notas: 'Sacos variables entre 75 y 85 kg (peso balanza total 6,400 kg)'
        },
        {
          id: 'cmp_demo_2',
          loteId: loteId,
          fecha: shiftDaysISO(-12),
          tipoCarbon: 'Regular',
          proveedorId: prov2,
          sacos: 50,
          kilos: 4000,
          montoCarbon: 5200,
          flete: 600,
          descarga: 120,
          bolsasVacias: 150,
          medioPago: 'Yape',
          notas: 'Carbón regular para entreverar con el bueno'
        }
      ],
      clientes: [
        { id: cli1, nombre: 'Pollería El Brasero', telefono: '943101010', zona: 'Plaza de Armas Chavín', precioHabitual: 28, notas: 'Pide 40–50 bolsas cada 10 días' },
        { id: cli2, nombre: 'Don Carlos — Anticuchería', telefono: '943202020', zona: 'Av. 17 de Enero', precioHabitual: 29, notas: 'Paga mitad contado y mitad a la semana' },
        { id: cli3, nombre: 'Pollería La Cabaña', telefono: '943303030', zona: 'Barrio Nuevo', precioHabitual: 27.5, notas: 'Cliente mayorista, pide por volumen' },
        { id: cli4, nombre: 'Sra. Rosa — Restaurante', telefono: '943404040', zona: 'Mercado Chavín', precioHabitual: 29, notas: 'Paga por Yape al entregar' }
      ],
      ventas: [
        {
          id: 'vta_demo_1',
          fecha: shiftDaysISO(-10),
          loteId: loteId,
          clienteId: cli1,
          unidad: 'bolsa_10kg',
          cantidad: 50,
          precioUnitario: 28,
          total: 1400,
          montoPagado: 1400,
          medioPago: 'Yape',
          estadoPago: 'pagado',
          notas: 'Entrega en local'
        },
        {
          id: 'vta_demo_2',
          fecha: shiftDaysISO(-7),
          loteId: loteId,
          clienteId: cli2,
          unidad: 'bolsa_10kg',
          cantidad: 30,
          precioUnitario: 29,
          total: 870,
          montoPagado: 500,
          medioPago: 'Efectivo',
          estadoPago: 'parcial',
          notas: 'Quedó saldo S/ 370 para fin de semana'
        },
        {
          id: 'vta_demo_3',
          fecha: shiftDaysISO(-4),
          loteId: loteId,
          clienteId: cli3,
          unidad: 'bolsa_10kg',
          cantidad: 60,
          precioUnitario: 27.5,
          total: 1650,
          montoPagado: 1650,
          medioPago: 'Efectivo',
          estadoPago: 'pagado',
          notas: ''
        },
        {
          id: 'vta_demo_4',
          fecha: shiftDaysISO(-2),
          loteId: loteId,
          clienteId: cli4,
          unidad: 'bolsa_10kg',
          cantidad: 20,
          precioUnitario: 29,
          total: 580,
          montoPagado: 580,
          medioPago: 'Yape',
          estadoPago: 'pagado',
          notas: 'Pedido rápido por WhatsApp'
        },
        {
          id: 'vta_demo_5',
          fecha: shiftDaysISO(-1),
          loteId: loteId,
          clienteId: cli1,
          unidad: 'bolsa_10kg',
          cantidad: 40,
          precioUnitario: 28,
          total: 1120,
          montoPagado: 0,
          medioPago: 'Efectivo',
          estadoPago: 'fiado',
          notas: 'Paga el viernes'
        }
      ],
      cobros: [
        {
          id: 'cob_demo_1',
          fecha: shiftDaysISO(-3),
          clienteId: cli2,
          monto: 200,
          medioPago: 'Yape',
          notas: 'Abono a cuenta'
        }
      ],
      gastos: [
        { id: 'gst_demo_1', fecha: shiftDaysISO(-15), categoria: 'Alquiler', tipo: 'fijo', descripcion: 'Alquiler mensual almacén', monto: 600, medioPago: 'Efectivo', responsable: 'Esposo', loteId: '' },
        { id: 'gst_demo_2', fecha: shiftDaysISO(-10), categoria: 'Gaseosa', tipo: 'variable', descripcion: 'Gaseosa para estibadores', monto: 18, medioPago: 'Efectivo', responsable: 'Esposo', loteId: '' },
        { id: 'gst_demo_3', fecha: shiftDaysISO(-8), categoria: 'Comida', tipo: 'variable', descripcion: 'Almuerzo día de embolsado', monto: 36, medioPago: 'Efectivo', responsable: 'Yo', loteId: '' },
        { id: 'gst_demo_4', fecha: shiftDaysISO(-5), categoria: 'Pasaje', tipo: 'variable', descripcion: 'Pasaje moto entregas', monto: 25, medioPago: 'Efectivo', responsable: 'Esposo', loteId: '' },
        { id: 'gst_demo_5', fecha: shiftDaysISO(-2), categoria: 'Estiba', tipo: 'variable', descripcion: 'Ayudante embolsado 100 bolsas', monto: 80, medioPago: 'Yape', responsable: 'Yo', loteId: '' }
      ],
      prestamo: {
        banco: 'Caja / Banco (Ejemplo)',
        montoTotal: 15000,
        cuotaMensual: 1450,
        totalCuotas: 12,
        diaVencimiento: 15,
        fechaInicio: shiftDaysISO(-60),
        activo: true
      },
      cuotasPrestamo: [
        { id: 'cuo_demo_1', numero: 1, fecha: shiftDaysISO(-35), monto: 1450, medioPago: 'Efectivo', notas: 'Cuota 1 pagada puntual' },
        { id: 'cuo_demo_2', numero: 2, fecha: shiftDaysISO(-5), monto: 1450, medioPago: 'Yape', notas: 'Cuota 2 pagada' }
      ]
    };
  }

  function loadState() {
    if (typeof localStorage === 'undefined') return createEmptyState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const initial = createEmptyState();
        saveState(initial);
        return initial;
      }
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (e) {
      return createEmptyState();
    }
  }

  function normalizeState(raw) {
    const base = createEmptyState();
    const merged = Object.assign({}, base, raw || {});
    merged.config = Object.assign({}, base.config, (raw && raw.config) || {});
    merged.config.saldosIniciales = Object.assign(
      {},
      base.config.saldosIniciales,
      (merged.config && merged.config.saldosIniciales) || {}
    );
    merged.prestamo = Object.assign({}, base.prestamo, (raw && raw.prestamo) || {});
    merged.prestamoDueno = Object.assign({}, base.prestamoDueno, (raw && raw.prestamoDueno) || {});
    ['lotes', 'compras', 'ventas', 'clientes', 'cobros', 'gastos', 'proveedores', 'cuotasPrestamo', 'devolucionesDueno', 'historialEdiciones'].forEach((k) => {
      if (!Array.isArray(merged[k])) merged[k] = [];
    });
    // Normalizar campos numéricos que pudieron llegar como "2112,6" desde Google Sheets
    (merged.compras || []).forEach((c) => {
      ['sacos', 'kilos', 'montoCarbon', 'flete', 'descarga', 'bolsasVacias'].forEach((f) => { c[f] = toNum(c[f]); });
    });
    (merged.ventas || []).forEach((v) => {
      ['cantidad', 'precioUnitario', 'total', 'montoPagado'].forEach((f) => { v[f] = toNum(v[f]); });
      if (v.cantidad > 0 && v.precioUnitario > 0 && v.total === 0) v.total = round2(v.cantidad * v.precioUnitario);
      if (v.cantidad > 0 && v.total > 0 && v.precioUnitario === 0) v.precioUnitario = round2(v.total / v.cantidad);
    });
    (merged.cobros || []).forEach((cb) => { cb.monto = toNum(cb.monto); });
    (merged.gastos || []).forEach((g) => { g.monto = toNum(g.monto); });
    (merged.cuotasPrestamo || []).forEach((cuo) => { cuo.monto = toNum(cuo.monto); });
    (merged.devolucionesDueno || []).forEach((d) => { d.monto = toNum(d.monto); });
    return merged;
  }

  function saveState(state) {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  /* ================= CÁLCULOS FINANCIEROS ================= */

  function calcLoteStats(lote, state) {
    const compras = (state.compras || []).filter((c) => c.loteId === lote.id);
    const ventas = (state.ventas || []).filter((v) => v.loteId === lote.id);
    const gastosLote = (state.gastos || []).filter((g) => g.loteId === lote.id);

    let kilosBueno = 0;
    let kilosRegular = 0;
    let sacosTotales = 0;
    let costoCarbon = 0;
    let costoFlete = 0;
    let costoExtrasCompra = 0;

    compras.forEach((c) => {
      const kg = Number(c.kilos) || 0;
      if (c.tipoCarbon === 'Regular') kilosRegular += kg;
      else kilosBueno += kg;
      sacosTotales += Number(c.sacos) || 0;
      costoCarbon += Number(c.montoCarbon) || 0;
      costoFlete += Number(c.flete) || 0;
      costoExtrasCompra += (Number(c.descarga) || 0) + (Number(c.bolsasVacias) || 0);
    });

    const gastosExtraLote = gastosLote.reduce((acc, g) => acc + (Number(g.monto) || 0), 0);
    const kilosTotales = kilosBueno + kilosRegular;
    const costoTotalLote = costoCarbon + costoFlete + costoExtrasCompra + gastosExtraLote;
    const bolsasTeoricas = kilosTotales / 10;

    let bolsasVendidas = 0;
    let kilosVendidosPorPeso = 0;
    let ingresosBolsas = 0;
    let ingresosKilo = 0;
    let ingresosCisco = 0;

    ventas.forEach((v) => {
      if (v.unidad === 'bolsa_10kg' || !v.unidad) {
        bolsasVendidas += Number(v.cantidad) || 0;
        ingresosBolsas += Number(v.total) || 0;
      } else if (v.unidad === 'kilo') {
        kilosVendidosPorPeso += Number(v.cantidad) || 0;
        ingresosKilo += Number(v.total) || 0;
      } else {
        ingresosCisco += Number(v.total) || 0;
      }
    });

    const ingresosTotales = ingresosBolsas + ingresosKilo + ingresosCisco;
    const mermaEstimadaPct = Number(lote.mermaEstimadaPct ?? 8);
    const kilosParaBolsas = Math.max(0, kilosTotales - kilosVendidosPorPeso);
    let mermaPct = mermaEstimadaPct;
    let mermaKilos = kilosParaBolsas * (mermaEstimadaPct / 100);
    let bolsasVendibles = Math.floor((kilosParaBolsas - mermaKilos) / 10);
    let bolsasDisponibles = Math.max(0, bolsasVendibles - bolsasVendidas);

    const costoPorKilo = kilosTotales > 0 ? costoTotalLote / kilosTotales : 0;
    const costoKilosPorPeso = kilosVendidosPorPeso * costoPorKilo;
    const costoRestanteParaBolsas = Math.max(0, costoTotalLote - costoKilosPorPeso - ingresosCisco);
    let costoPorBolsa = bolsasVendibles > 0 ? costoRestanteParaBolsas / bolsasVendibles : 0;

    if (lote.estado === 'cerrado') {
      const kilosVendidosTotal = (bolsasVendidas * 10) + kilosVendidosPorPeso;
      mermaKilos = Math.max(0, kilosTotales - kilosVendidosTotal);
      mermaPct = kilosTotales > 0 ? (mermaKilos / kilosTotales) * 100 : 0;
      bolsasVendibles = bolsasVendidas;
      bolsasDisponibles = 0;
      costoPorBolsa = bolsasVendidas > 0 ? costoRestanteParaBolsas / bolsasVendidas : 0;
    }

    const precioPromedioBolsa = bolsasVendidas > 0 ? ingresosBolsas / bolsasVendidas : 0;
    const margenPorBolsa = bolsasVendidas > 0 ? precioPromedioBolsa - costoPorBolsa : 0;
    const costoVendido = lote.estado === 'cerrado'
      ? costoTotalLote
      : (bolsasVendidas * costoPorBolsa) + costoKilosPorPeso;
    const utilidadBruta = ingresosTotales - costoVendido;
    const avancePct = bolsasVendibles > 0 ? Math.min(100, (bolsasVendidas / bolsasVendibles) * 100) : 0;

    return {
      kilosBueno,
      kilosRegular,
      kilosTotales,
      kilosVendidosPorPeso,
      sacosTotales,
      costoCarbon,
      costoFlete,
      costoExtrasCompra,
      gastosExtraLote,
      costoTotalLote,
      bolsasTeoricas,
      mermaPct,
      mermaKilos,
      bolsasVendibles,
      bolsasVendidas,
      bolsasDisponibles,
      costoPorKilo,
      costoPorBolsa,
      precioPromedioBolsa,
      margenPorBolsa,
      ingresosBolsas,
      ingresosKilo,
      ingresosCisco,
      ingresosTotales,
      costoVendido,
      utilidadBruta,
      avancePct
    };
  }

  function getActiveLote(state) {
    const activos = (state.lotes || []).filter((l) => l.estado === 'activo');
    if (activos.length) return activos[activos.length - 1];
    return (state.lotes || [])[state.lotes.length - 1] || null;
  }

  function calcClientBalance(clienteId, state) {
    const ventasCli = (state.ventas || []).filter((v) => v.clienteId === clienteId);
    const cobrosCli = (state.cobros || []).filter((c) => c.clienteId === clienteId);
    const totalVendido = round2(ventasCli.reduce((s, v) => s + (Number(v.total) || 0), 0));
    const pagadoEnVenta = round2(ventasCli.reduce((s, v) => s + (Number(v.montoPagado) || 0), 0));
    const abonosPosteriores = round2(cobrosCli.reduce((s, c) => s + (Number(c.monto) || 0), 0));
    const deuda = round2(Math.max(0, totalVendido - pagadoEnVenta - abonosPosteriores));
    const bolsasCompradas = ventasCli
      .filter((v) => v.unidad === 'bolsa_10kg' || !v.unidad)
      .reduce((s, v) => s + (Number(v.cantidad) || 0), 0);
    return { totalVendido, pagado: round2(pagadoEnVenta + abonosPosteriores), deuda, bolsasCompradas, numPedidos: ventasCli.length };
  }

  /**
   * Asigna los cobros posteriores (tabla Cobros) cronológicamente (FIFO) a las ventas
   * con saldo pendiente de cada cliente, para que la vista de Ventas muestre el
   * monto realmente pagado (ej. Tuber: 600 + 500 = 1100) y el estado real.
   */
  function calcSalesPaymentMap(state) {
    const map = {};
    const ventas = (state.ventas || []).slice().sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
    const cobros = (state.cobros || []).slice().sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));

    // Inicializar cada venta con lo pagado al momento de la venta
    ventas.forEach((v) => {
      const total = round2(v.total);
      const inicial = round2(Math.min(total, Number(v.montoPagado) || 0));
      map[v.id] = {
        inicial,
        abonos: 0,
        pagadoTotal: inicial,
        saldo: round2(Math.max(0, total - inicial)),
        estadoReal: inicial >= total - 0.01 ? 'pagado' : inicial > 0 ? 'parcial' : 'fiado'
      };
    });

    // Agrupar ventas por cliente en orden cronológico
    const ventasPorCliente = {};
    ventas.forEach((v) => {
      if (!ventasPorCliente[v.clienteId]) ventasPorCliente[v.clienteId] = [];
      ventasPorCliente[v.clienteId].push(v);
    });

    // Distribuir cada cobro en orden FIFO sobre las ventas pendientes del cliente
    cobros.forEach((c) => {
      let restante = round2(c.monto);
      if (restante <= 0) return;

      // Si el cobro tiene ventaId específico, aplicarlo primero ahí
      if (c.ventaId && map[c.ventaId] && map[c.ventaId].saldo > 0) {
        const aplicar = round2(Math.min(restante, map[c.ventaId].saldo));
        map[c.ventaId].abonos = round2(map[c.ventaId].abonos + aplicar);
        map[c.ventaId].pagadoTotal = round2(map[c.ventaId].pagadoTotal + aplicar);
        map[c.ventaId].saldo = round2(map[c.ventaId].saldo - aplicar);
        restante = round2(restante - aplicar);
      }

      const list = ventasPorCliente[c.clienteId] || [];
      for (let i = 0; i < list.length && restante > 0.009; i++) {
        const entry = map[list[i].id];
        if (entry.saldo <= 0.009) continue;
        const aplicar = round2(Math.min(restante, entry.saldo));
        entry.abonos = round2(entry.abonos + aplicar);
        entry.pagadoTotal = round2(entry.pagadoTotal + aplicar);
        entry.saldo = round2(entry.saldo - aplicar);
        restante = round2(restante - aplicar);
      }
    });

    // Recalcular estado real final
    ventas.forEach((v) => {
      const entry = map[v.id];
      const total = round2(v.total);
      entry.estadoReal = entry.saldo <= 0.01 && total > 0 ? 'pagado' : entry.pagadoTotal > 0.01 ? 'parcial' : 'fiado';
    });

    return map;
  }

  function calcTotalReceivables(state) {
    return (state.clientes || []).reduce((acc, cli) => acc + calcClientBalance(cli.id, state).deuda, 0);
  }

  function calcCashBalances(state) {
    const saldos = {
      Efectivo: toNum(state.config?.saldosIniciales?.Efectivo),
      Yape: toNum(state.config?.saldosIniciales?.Yape),
      Plin: toNum(state.config?.saldosIniciales?.Plin),
      Transferencia: toNum(state.config?.saldosIniciales?.Transferencia),
      'Caja Chica': toNum(state.config?.saldosIniciales?.['Caja Chica'])
    };

    const add = (medio, delta) => {
      const key = MEDIOS_PAGO.includes(medio) ? medio : 'Efectivo';
      saldos[key] = round2(saldos[key] + toNum(delta));
    };

    (state.ventas || []).forEach((v) => add(v.medioPago, toNum(v.montoPagado)));
    (state.cobros || []).forEach((c) => add(c.medioPago, toNum(c.monto)));
    (state.gastos || []).forEach((g) => add(g.medioPago, -toNum(g.monto)));
    (state.compras || []).forEach((cmp) => {
      const totalCmp = toNum(cmp.montoCarbon) + toNum(cmp.flete) + toNum(cmp.descarga) + toNum(cmp.bolsasVacias);
      add(cmp.medioPago, -totalCmp);
    });
    (state.cuotasPrestamo || []).forEach((cuo) => add(cuo.medioPago, -toNum(cuo.monto)));
    (state.devolucionesDueno || []).forEach((dev) => add(dev.medioPago, -toNum(dev.monto)));

    saldos.Total = round2(saldos.Efectivo + saldos.Yape + saldos.Plin + saldos.Transferencia + saldos['Caja Chica']);
    return saldos;
  }

  /**
   * Saldo operativo en caja: muestra el dinero real que entró por ventas/cobros
   * menos gastos diarios, cuotas del banco y devoluciones al dueño (sin restar
   * las compras grandes iniciales del lote para no mostrar saldos negativos confusos).
   */
  function calcOperationCashBalances(state) {
    const saldos = {
      Efectivo: toNum(state.config?.saldosIniciales?.Efectivo),
      Yape: toNum(state.config?.saldosIniciales?.Yape),
      Plin: toNum(state.config?.saldosIniciales?.Plin),
      Transferencia: toNum(state.config?.saldosIniciales?.Transferencia),
      'Caja Chica': toNum(state.config?.saldosIniciales?.['Caja Chica'])
    };

    const add = (medio, delta) => {
      const key = MEDIOS_PAGO.includes(medio) ? medio : 'Efectivo';
      saldos[key] = round2(saldos[key] + toNum(delta));
    };

    (state.ventas || []).forEach((v) => add(v.medioPago, toNum(v.montoPagado)));
    (state.cobros || []).forEach((c) => add(c.medioPago, toNum(c.monto)));
    (state.gastos || []).forEach((g) => add(g.medioPago, -toNum(g.monto)));
    (state.cuotasPrestamo || []).forEach((cuo) => add(cuo.medioPago, -toNum(cuo.monto)));
    (state.devolucionesDueno || []).forEach((dev) => add(dev.medioPago, -toNum(dev.monto)));

    saldos.Total = round2(saldos.Efectivo + saldos.Yape + saldos.Plin + saldos.Transferencia + saldos['Caja Chica']);
    return saldos;
  }

  function calcOwnerLoanSummary(state) {
    const p = state.prestamoDueno || {};
    const prestado = toNum(p.montoPrestado);
    const devs = state.devolucionesDueno || [];
    const devuelto = round2(devs.reduce((s, d) => s + toNum(d.monto), 0));
    const pendiente = round2(Math.max(0, prestado - devuelto));
    const avancePct = prestado > 0 ? Math.min(100, (devuelto / prestado) * 100) : 0;
    return {
      prestado,
      devuelto,
      pendiente,
      avancePct,
      notas: p.notas || ''
    };
  }

  function calcLoanSummary(state) {
    const p = state.prestamo || {};
    const cuotas = state.cuotasPrestamo || [];
    const pagadas = cuotas.length;
    const totalCuotas = Number(p.totalCuotas) || 0;
    const pendientes = Math.max(0, totalCuotas - pagadas);
    const totalPagado = cuotas.reduce((s, c) => s + (Number(c.monto) || 0), 0);
    const totalPactado = (Number(p.cuotaMensual) || 0) * totalCuotas;
    const saldoPendiente = Math.max(0, totalPactado - totalPagado);
    const avancePct = totalCuotas > 0 ? Math.min(100, (pagadas / totalCuotas) * 100) : 0;
    return {
      activo: Boolean(p.activo && totalCuotas > 0),
      banco: p.banco || 'Sin configurar',
      cuotaMensual: Number(p.cuotaMensual) || 0,
      totalCuotas,
      pagadas,
      pendientes,
      totalPagado,
      totalPactado,
      saldoPendiente,
      avancePct,
      diaVencimiento: Number(p.diaVencimiento) || 15
    };
  }

  function inRange(fecha, fromDate, toDate) {
    if (!fecha) return false;
    if (fromDate && fecha < fromDate) return false;
    if (toDate && fecha > toDate) return false;
    return true;
  }

  function calcPeriodReport(state, fromDate, toDate, loteFilterId) {
    // Mapa de costo por bolsa y por kilo por lote
    const loteCostMap = {};
    (state.lotes || []).forEach((l) => {
      const ls = calcLoteStats(l, state);
      loteCostMap[l.id] = { bolsa: ls.costoPorBolsa, kilo: ls.costoPorKilo };
    });

    const ventas = (state.ventas || []).filter((v) => {
      if (loteFilterId) return v.loteId === loteFilterId;
      return inRange(v.fecha, fromDate, toDate);
    });
    const cobros = loteFilterId
      ? []
      : (state.cobros || []).filter((c) => inRange(c.fecha, fromDate, toDate));
    const gastos = (state.gastos || []).filter((g) => {
      if (loteFilterId) return g.loteId === loteFilterId;
      return inRange(g.fecha, fromDate, toDate);
    });
    const cuotas = loteFilterId
      ? []
      : (state.cuotasPrestamo || []).filter((c) => inRange(c.fecha, fromDate, toDate));
    const compras = (state.compras || []).filter((c) => {
      if (loteFilterId) return c.loteId === loteFilterId;
      return inRange(c.fecha, fromDate, toDate);
    });

    let ventasFacturadas = 0;
    let cobradoEnVentas = 0;
    let bolsasVendidas = 0;
    let kilosVendidos = 0;
    let costoCarbonVendido = 0;

    ventas.forEach((v) => {
      const total = Number(v.total) || 0;
      ventasFacturadas += total;
      cobradoEnVentas += Number(v.montoPagado) || 0;
      const costs = loteCostMap[v.loteId] || { bolsa: 0, kilo: 0 };
      if (v.unidad === 'bolsa_10kg' || !v.unidad) {
        const cant = Number(v.cantidad) || 0;
        bolsasVendidas += cant;
        costoCarbonVendido += cant * costs.bolsa;
      } else if (v.unidad === 'kilo') {
        const kg = Number(v.cantidad) || 0;
        kilosVendidos += kg;
        costoCarbonVendido += kg * costs.kilo;
      }
    });

    const cobrosAnteriores = cobros.reduce((s, c) => s + (Number(c.monto) || 0), 0);
    const ingresosCobrados = cobradoEnVentas + cobrosAnteriores;
    const porCobrarPeriodo = Math.max(0, ventasFacturadas - cobradoEnVentas);

    // Separar gastos operativos (los que NO están ya absorbidos en el costo del lote)
    let gastosFijos = 0;
    let gastosCajaChica = 0;
    const gastosPorCategoria = {};

    gastos.forEach((g) => {
      const m = Number(g.monto) || 0;
      gastosPorCategoria[g.categoria || 'Otros'] = (gastosPorCategoria[g.categoria || 'Otros'] || 0) + m;
      // Si no está amarrado a un lote, es gasto operativo del periodo
      if (!g.loteId) {
        if (g.tipo === 'fijo' || g.categoria === 'Alquiler' || g.categoria === 'Servicios') {
          gastosFijos += m;
        } else {
          gastosCajaChica += m;
        }
      }
    });

    const gastosOperativos = gastosFijos + gastosCajaChica;
    const utilidadBruta = ventasFacturadas - costoCarbonVendido;
    const utilidadOperativa = utilidadBruta - gastosOperativos;
    const pagosPrestamo = cuotas.reduce((s, c) => s + (Number(c.monto) || 0), 0);
    const gananciaNeta = utilidadOperativa - pagosPrestamo;

    const comprasTotalPeriodo = compras.reduce(
      (s, c) => s + (Number(c.montoCarbon) || 0) + (Number(c.flete) || 0) + (Number(c.descarga) || 0) + (Number(c.bolsasVacias) || 0),
      0
    );
    const totalGastosCaja = gastos.reduce((s, g) => s + (Number(g.monto) || 0), 0);
    const flujoCajaNeto = ingresosCobrados - totalGastosCaja - pagosPrestamo - comprasTotalPeriodo;

    // Punto de equilibrio mensual
    const alquilerRef = Number(state.config?.alquilerMensual) || 0;
    const cuotaRef = state.prestamo?.activo ? (Number(state.prestamo?.cuotaMensual) || 0) : 0;
    const fijosMensuales = alquilerRef + cuotaRef;
    const activeLote = getActiveLote(state);
    const activeStats = activeLote ? calcLoteStats(activeLote, state) : null;
    const precioRef = (activeStats && activeStats.precioPromedioBolsa > 0)
      ? activeStats.precioPromedioBolsa
      : (Number(state.config?.precioSugeridoBolsa) || 28);
    const costoRef = activeStats ? activeStats.costoPorBolsa : 0;
    const margenUnitario = Math.max(0, precioRef - costoRef);
    const bolsasEquilibrio = margenUnitario > 0 ? Math.ceil(fijosMensuales / margenUnitario) : 0;

    return {
      bolsasVendidas,
      ventasFacturadas,
      ingresosCobrados,
      porCobrarPeriodo,
      costoCarbonVendido,
      utilidadBruta,
      gastosFijos,
      gastosCajaChica,
      gastosOperativos,
      utilidadOperativa,
      pagosPrestamo,
      gananciaNeta,
      comprasTotalPeriodo,
      flujoCajaNeto,
      gastosPorCategoria,
      fijosMensuales,
      margenUnitario,
      bolsasEquilibrio,
      numVentas: ventas.length,
      numGastos: gastos.length
    };
  }

  /* ================= SINCRONIZACIÓN GOOGLE APPS SCRIPT ================= */

  async function syncPull(state) {
    const url = (state.config?.scriptUrl || '').trim();
    if (!url) throw new Error('No has configurado la URL de Google Apps Script.');
    const pin = encodeURIComponent(state.config?.apiPin || '');
    const res = await fetch(`${url}?action=getAll&pin=${pin}`);
    if (!res.ok) throw new Error('Error de red al conectar con Google Sheets.');
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Error al leer Google Sheets.');
    const merged = normalizeState(Object.assign({}, state, data.state, {
      isDemo: false,
      prestamoDueno: data.state.prestamoDueno || state.prestamoDueno,
      devolucionesDueno: data.state.devolucionesDueno || state.devolucionesDueno,
      historialEdiciones: data.state.historialEdiciones || state.historialEdiciones,
      config: Object.assign({}, state.config, data.state.config || {}, {
        scriptUrl: url,
        apiPin: state.config.apiPin,
        lastSync: new Date().toISOString()
      })
    }));
    saveState(merged);
    return merged;
  }

  async function syncPush(state) {
    const url = (state.config?.scriptUrl || '').trim();
    if (!url) return state;
    const payload = {
      action: 'saveAll',
      pin: state.config?.apiPin || '',
      state: {
        config: {
          negocio: state.config.negocio,
          alquilerMensual: state.config.alquilerMensual,
          mermaDefaultPct: state.config.mermaDefaultPct,
          precioSugeridoBolsa: state.config.precioSugeridoBolsa,
          saldosIniciales: state.config.saldosIniciales
        },
        lotes: state.lotes,
        compras: state.compras,
        ventas: state.ventas,
        clientes: state.clientes,
        cobros: state.cobros,
        gastos: state.gastos,
        proveedores: state.proveedores,
        prestamo: state.prestamo,
        cuotasPrestamo: state.cuotasPrestamo
      }
    };
    // Usamos text/plain para evitar preflight CORS en Google Apps Script
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('No se pudo guardar en Google Sheets.');
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Error guardando en Google Sheets.');
    state.config.lastSync = new Date().toISOString();
    saveState(state);
    return state;
  }

  const CarbonStore = {
    MEDIOS_PAGO,
    CATEGORIAS_GASTO,
    round2,
    uid,
    todayISO,
    shiftDaysISO,
    formatMoney,
    formatNumber,
    createEmptyState,
    createDemoState,
    loadState,
    saveState,
    normalizeState,
    calcLoteStats,
    getActiveLote,
    calcClientBalance,
    calcSalesPaymentMap,
    calcTotalReceivables,
    calcCashBalances,
    calcOperationCashBalances,
    calcLoanSummary,
    calcOwnerLoanSummary,
    calcPeriodReport,
    syncPull,
    syncPush
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarbonStore;
  } else {
    root.CarbonStore = CarbonStore;
  }
})(typeof window !== 'undefined' ? window : globalThis);
