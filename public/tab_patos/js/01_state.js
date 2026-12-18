window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  ns.PAT_CURVA_DEFAULT = {
    M: [
      { dia: 1, consumo_g: 22, peso_g: 65 }, { dia: 2, consumo_g: 22, peso_g: 82 }, { dia: 3, consumo_g: 22, peso_g: 98 }, { dia: 4, consumo_g: 22, peso_g: 115 }, { dia: 5, consumo_g: 22, peso_g: 132 }, { dia: 6, consumo_g: 22, peso_g: 148 }, { dia: 7, consumo_g: 22, peso_g: 165 },
      { dia: 8, consumo_g: 55, peso_g: 200 }, { dia: 9, consumo_g: 55, peso_g: 235 }, { dia: 10, consumo_g: 55, peso_g: 270 }, { dia: 11, consumo_g: 55, peso_g: 305 }, { dia: 12, consumo_g: 55, peso_g: 340 }, { dia: 13, consumo_g: 55, peso_g: 375 }, { dia: 14, consumo_g: 55, peso_g: 410 },
      { dia: 15, consumo_g: 95, peso_g: 469 }, { dia: 16, consumo_g: 95, peso_g: 527 }, { dia: 17, consumo_g: 95, peso_g: 586 }, { dia: 18, consumo_g: 95, peso_g: 644 }, { dia: 19, consumo_g: 95, peso_g: 703 }, { dia: 20, consumo_g: 95, peso_g: 761 }, { dia: 21, consumo_g: 95, peso_g: 820 },
      { dia: 22, consumo_g: 135, peso_g: 896 }, { dia: 23, consumo_g: 135, peso_g: 971 }, { dia: 24, consumo_g: 135, peso_g: 1047 }, { dia: 25, consumo_g: 135, peso_g: 1123 }, { dia: 26, consumo_g: 135, peso_g: 1199 }, { dia: 27, consumo_g: 135, peso_g: 1274 }, { dia: 28, consumo_g: 135, peso_g: 1350 },
      { dia: 29, consumo_g: 165, peso_g: 1436 }, { dia: 30, consumo_g: 165, peso_g: 1521 }, { dia: 31, consumo_g: 165, peso_g: 1607 }, { dia: 32, consumo_g: 165, peso_g: 1693 }, { dia: 33, consumo_g: 165, peso_g: 1779 }, { dia: 34, consumo_g: 165, peso_g: 1864 }, { dia: 35, consumo_g: 165, peso_g: 1950 },
      { dia: 36, consumo_g: 185, peso_g: 2036 }, { dia: 37, consumo_g: 185, peso_g: 2121 }, { dia: 38, consumo_g: 185, peso_g: 2207 }, { dia: 39, consumo_g: 185, peso_g: 2293 }, { dia: 40, consumo_g: 185, peso_g: 2379 }, { dia: 41, consumo_g: 185, peso_g: 2464 }, { dia: 42, consumo_g: 185, peso_g: 2550 },
      { dia: 43, consumo_g: 200, peso_g: 2629 }, { dia: 44, consumo_g: 200, peso_g: 2707 }, { dia: 45, consumo_g: 200, peso_g: 2786 }, { dia: 46, consumo_g: 200, peso_g: 2864 }, { dia: 47, consumo_g: 200, peso_g: 2943 }, { dia: 48, consumo_g: 200, peso_g: 3021 }, { dia: 49, consumo_g: 200, peso_g: 3100 },
      { dia: 50, consumo_g: 210, peso_g: 3164 }, { dia: 51, consumo_g: 210, peso_g: 3229 }, { dia: 52, consumo_g: 210, peso_g: 3293 }, { dia: 53, consumo_g: 210, peso_g: 3357 }, { dia: 54, consumo_g: 210, peso_g: 3421 }, { dia: 55, consumo_g: 210, peso_g: 3486 }, { dia: 56, consumo_g: 210, peso_g: 3550 },
      { dia: 57, consumo_g: 215, peso_g: 3603 }, { dia: 58, consumo_g: 215, peso_g: 3656 }, { dia: 59, consumo_g: 215, peso_g: 3709 }, { dia: 60, consumo_g: 215, peso_g: 3761 }, { dia: 61, consumo_g: 215, peso_g: 3814 }, { dia: 62, consumo_g: 215, peso_g: 3867 }, { dia: 63, consumo_g: 215, peso_g: 3920 },
      { dia: 64, consumo_g: 220, peso_g: 3960 }, { dia: 65, consumo_g: 220, peso_g: 4000 }, { dia: 66, consumo_g: 220, peso_g: 4040 }, { dia: 67, consumo_g: 220, peso_g: 4080 }, { dia: 68, consumo_g: 220, peso_g: 4120 }, { dia: 69, consumo_g: 220, peso_g: 4160 }, { dia: 70, consumo_g: 220, peso_g: 4200 }
    ],
    H: [
      { dia: 1, consumo_g: 20, peso_g: 60 }, { dia: 2, consumo_g: 20, peso_g: 75 }, { dia: 3, consumo_g: 20, peso_g: 90 }, { dia: 4, consumo_g: 20, peso_g: 105 }, { dia: 5, consumo_g: 20, peso_g: 120 }, { dia: 6, consumo_g: 20, peso_g: 135 }, { dia: 7, consumo_g: 20, peso_g: 150 },
      { dia: 8, consumo_g: 48, peso_g: 180 }, { dia: 9, consumo_g: 48, peso_g: 210 }, { dia: 10, consumo_g: 48, peso_g: 240 }, { dia: 11, consumo_g: 48, peso_g: 270 }, { dia: 12, consumo_g: 48, peso_g: 300 }, { dia: 13, consumo_g: 48, peso_g: 330 }, { dia: 14, consumo_g: 48, peso_g: 360 },
      { dia: 15, consumo_g: 80, peso_g: 407 }, { dia: 16, consumo_g: 80, peso_g: 454 }, { dia: 17, consumo_g: 80, peso_g: 501 }, { dia: 18, consumo_g: 80, peso_g: 549 }, { dia: 19, consumo_g: 80, peso_g: 596 }, { dia: 20, consumo_g: 80, peso_g: 643 }, { dia: 21, consumo_g: 80, peso_g: 690 },
      { dia: 22, consumo_g: 105, peso_g: 746 }, { dia: 23, consumo_g: 105, peso_g: 801 }, { dia: 24, consumo_g: 105, peso_g: 857 }, { dia: 25, consumo_g: 105, peso_g: 913 }, { dia: 26, consumo_g: 105, peso_g: 969 }, { dia: 27, consumo_g: 105, peso_g: 1024 }, { dia: 28, consumo_g: 105, peso_g: 1080 },
      { dia: 29, consumo_g: 120, peso_g: 1133 }, { dia: 30, consumo_g: 120, peso_g: 1186 }, { dia: 31, consumo_g: 120, peso_g: 1239 }, { dia: 32, consumo_g: 120, peso_g: 1291 }, { dia: 33, consumo_g: 120, peso_g: 1344 }, { dia: 34, consumo_g: 120, peso_g: 1397 }, { dia: 35, consumo_g: 120, peso_g: 1450 },
      { dia: 36, consumo_g: 130, peso_g: 1497 }, { dia: 37, consumo_g: 130, peso_g: 1544 }, { dia: 38, consumo_g: 130, peso_g: 1591 }, { dia: 39, consumo_g: 130, peso_g: 1639 }, { dia: 40, consumo_g: 130, peso_g: 1686 }, { dia: 41, consumo_g: 130, peso_g: 1733 }, { dia: 42, consumo_g: 130, peso_g: 1780 },
      { dia: 43, consumo_g: 135, peso_g: 1819 }, { dia: 44, consumo_g: 135, peso_g: 1857 }, { dia: 45, consumo_g: 135, peso_g: 1896 }, { dia: 46, consumo_g: 135, peso_g: 1934 }, { dia: 47, consumo_g: 135, peso_g: 1973 }, { dia: 48, consumo_g: 135, peso_g: 2011 }, { dia: 49, consumo_g: 135, peso_g: 2050 },
      { dia: 50, consumo_g: 140, peso_g: 2079 }, { dia: 51, consumo_g: 140, peso_g: 2107 }, { dia: 52, consumo_g: 140, peso_g: 2136 }, { dia: 53, consumo_g: 140, peso_g: 2164 }, { dia: 54, consumo_g: 140, peso_g: 2193 }, { dia: 55, consumo_g: 140, peso_g: 2221 }, { dia: 56, consumo_g: 140, peso_g: 2250 },
      { dia: 57, consumo_g: 140, peso_g: 2269 }, { dia: 58, consumo_g: 140, peso_g: 2287 }, { dia: 59, consumo_g: 140, peso_g: 2306 }, { dia: 60, consumo_g: 140, peso_g: 2324 }, { dia: 61, consumo_g: 140, peso_g: 2343 }, { dia: 62, consumo_g: 140, peso_g: 2361 }, { dia: 63, consumo_g: 140, peso_g: 2380 },
      { dia: 64, consumo_g: 140, peso_g: 2394 }, { dia: 65, consumo_g: 140, peso_g: 2409 }, { dia: 66, consumo_g: 140, peso_g: 2423 }, { dia: 67, consumo_g: 140, peso_g: 2437 }, { dia: 68, consumo_g: 140, peso_g: 2451 }, { dia: 69, consumo_g: 140, peso_g: 2466 }, { dia: 70, consumo_g: 140, peso_g: 2480 }
    ]
  };

  ns.INSUMOS_DEFAULT = [
    { cod: 'PAT-INI',  nombre: 'Pato Pre-inicio/Inicio migaja 40kg',                   tipo: 'INSUMO_GRANJA', precio: 116.00, regla: 'ALIMENTO', d1: 1,  d2: 21, factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'PAT-CRE',  nombre: 'Pato Crecimiento peletizado 40kg',                     tipo: 'INSUMO_GRANJA', precio: 108.00, regla: 'ALIMENTO', d1: 22, d2: 49, factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'PAT-ENG',  nombre: 'Pato Engorde/Acabado peletizado 40kg',                 tipo: 'INSUMO_GRANJA', precio: 104.00, regla: 'ALIMENTO', d1: 50, d2: 70, factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'PAT-AGUA', nombre: 'Agua bebida y enjuague pico (litro)',                  tipo: 'INSUMO_GRANJA', precio: 0.0100, regla: 'AGUA',     d1: 1,  d2: 70, factor: 3.0,   contenido: 1,  unidad: 'L'     },
    { cod: 'PAT-BB',   nombre: 'Patito BB Muscovy',                                    tipo: 'INSUMO_GRANJA', precio: 6.00,   regla: 'POR_AVE',  d1: 1,  d2: 70, factor: 1,     contenido: 1,  unidad: 'und'   },
    { cod: 'PAT-SAN',  nombre: 'Vitaminas Complejo B, electrolitos y antiparasitario', tipo: 'INSUMO_GRANJA', precio: 0.45,   regla: 'POR_AVE',  d1: 1,  d2: 70, factor: 1,     contenido: 1,  unidad: 'und'   },
    { cod: 'PAT-VIR',  nombre: 'Cama gruesa viruta/cascarilla (saco 8-10 cm)',         tipo: 'INSUMO_GRANJA', precio: 8.00,   regla: 'POR_AVE',  d1: 1,  d2: 70, factor: 0.055, contenido: 1,  unidad: 'saco'  },
    { cod: 'PAT-GAS',  nombre: 'Gas para criadora D1-D15 (balon)',                     tipo: 'INSUMO_GRANJA', precio: 45.00,  regla: 'POR_AVE',  d1: 1,  d2: 15, factor: 0.006, contenido: 1,  unidad: 'balon' },
    { cod: 'PAT-LUZ',  nombre: 'Energia electrica por dia',                            tipo: 'INSUMO_GRANJA', precio: 0.50,   regla: 'POR_DIA',  d1: 1,  d2: 70, factor: 1,     contenido: 1,  unidad: 'dia'   },
    { cod: 'PAT-DES',  nombre: 'Desinfeccion, lejia 4-5%, jabon neutro y cal viva',    tipo: 'INSUMO_GRANJA', precio: 18.00,  regla: 'FIJO',     d1: 1,  d2: 70, factor: 1,     contenido: 1,  unidad: 'lote'  },
    { cod: 'PAT-FLE',  nombre: 'Fletes y transporte por lote',                         tipo: 'INSUMO_GRANJA', precio: 25.00,  regla: 'FIJO',     d1: 1,  d2: 70, factor: 1,     contenido: 1,  unidad: 'lote'  },
    { cod: 'PAT-DEP',  nombre: 'Depreciacion equipos y mallas por lote',               tipo: 'INSUMO_GRANJA', precio: 30.00,  regla: 'FIJO',     d1: 1,  d2: 70, factor: 1,     contenido: 1,  unidad: 'lote'  },
    { cod: 'PAT-MO',   nombre: 'Mano de obra contratada por dia',                      tipo: 'INSUMO_GRANJA', precio: 43.00,  regla: 'POR_DIA',  d1: 1,  d2: 70, factor: 0,     contenido: 1,  unidad: 'dia'   },
    { cod: 'PAT-VIVO', nombre: 'Pato Muscovy vivo en pie (kg)',                        tipo: 'ANIMAL_PIE',    precio: 13.50,  regla: null,       d1: null, d2: null, factor: null, contenido: 1,  unidad: 'kg'    },
    { cod: 'PAT-GALL', nombre: 'Venta abono / gallinaza de pato usada (saco)',         tipo: 'RECUPERO',      precio: 10.00,  regla: null,       d1: null, d2: null, factor: null, contenido: 1,  unidad: 'saco'  }
  ];

  ns.fechaHoyISO = function () {
    const hoy = new Date();
    const y = hoy.getFullYear();
    const m = String(hoy.getMonth() + 1).padStart(2, '0');
    const d = String(hoy.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  ns.crearLoteDefault = function () {
    return {
      id: 0,
      codigo: '',
      fecha_inicio: ns.fechaHoyISO(),
      aves: 20,
      sexo: 'X',
      dias: 70,
      mort: 2.5,
      ganancia: 25,
      manoObra: false,
      climaFrio: false
    };
  };

  const ds = document.body ? document.body.dataset : {};
  const varhost = (ds.varhost && ds.varhost.indexOf('{{') === -1) ? ds.varhost.replace(/\/+$/, '') : '';
  const negIdInicial = Number(ds.negId) || 1;

  ns.config = {
    varhost: varhost,
    apiBase: {
      estado:          varhost ? `${varhost}/api/patos/estado` : 'control.php?action=estado',
      guardar_lote:    varhost ? `${varhost}/api/patos/lote` : 'control.php?action=guardar_lote',
      nuevo_lote:      varhost ? `${varhost}/api/patos/nuevo_lote` : 'control.php?action=nuevo_lote',
      guardar_insumos: varhost ? `${varhost}/api/patos/insumos` : 'control.php?action=guardar_insumos'
    },
    buildUrl(endpoint, negId) {
      const base = this.apiBase[endpoint];
      const sep = base.indexOf('?') === -1 ? '?' : '&';
      return `${base}${sep}neg_id=${encodeURIComponent(negId)}`;
    }
  };

  ns.state = {
    negId: negIdInicial,
    negocios: [],
    bdConectada: false,
    hidratadoServidor: false,
    cargandoBD: false,
    guardandoLote: false,
    guardandoInsumos: false,
    toastTimer: null,
    toast: {
      visible: false,
      mensaje: '',
      error: false
    },
    lote: ns.crearLoteDefault(),
    curvaData: JSON.parse(JSON.stringify(ns.PAT_CURVA_DEFAULT)),
    insumosData: JSON.parse(JSON.stringify(ns.INSUMOS_DEFAULT)),
    insumosEditables: []
  };

  ns.aplicarDatosServidor = function (payload) {
    if (!payload || !payload.ok) {
      return false;
    }

    ns.state.bdConectada = true;
    ns.state.hidratadoServidor = true;

    if (Array.isArray(payload.negocios)) {
      ns.state.negocios = payload.negocios;
    }

    if (payload.neg_id && Number(payload.neg_id) > 0) {
      ns.state.negId = Number(payload.neg_id);
    }

    if (payload.lote) {
      const dbLote = payload.lote;
      ns.state.lote.id           = dbLote.id || 0;
      ns.state.lote.codigo       = dbLote.codigo || '';
      ns.state.lote.fecha_inicio = dbLote.fecha_inicio || ns.fechaHoyISO();
      ns.state.lote.aves         = dbLote.aves || 20;
      ns.state.lote.sexo         = ['M', 'H', 'X'].includes(dbLote.sexo) ? dbLote.sexo : 'X';
      ns.state.lote.dias         = dbLote.dias || 70;
      ns.state.lote.mort         = dbLote.mort !== undefined ? dbLote.mort : 2.5;
      ns.state.lote.ganancia     = dbLote.ganancia !== undefined ? dbLote.ganancia : 25;
      ns.state.lote.manoObra     = Boolean(dbLote.manoObra);
      ns.state.lote.climaFrio    = Boolean(dbLote.climaFrio);
    } else {
      Object.assign(ns.state.lote, ns.crearLoteDefault());
    }

    if (Array.isArray(payload.insumos) && payload.insumos.length > 0) {
      const mapaBD = {};
      payload.insumos.forEach(item => { mapaBD[item.cod] = item; });

      ns.state.insumosData = ns.INSUMOS_DEFAULT.map(def => {
        if (mapaBD[def.cod]) {
          return {
            ...def,
            ...mapaBD[def.cod],
            regla: mapaBD[def.cod].regla !== null ? mapaBD[def.cod].regla : def.regla,
            d1: mapaBD[def.cod].d1 !== null ? mapaBD[def.cod].d1 : def.d1,
            d2: mapaBD[def.cod].d2 !== null ? mapaBD[def.cod].d2 : def.d2,
            factor: mapaBD[def.cod].factor !== null ? mapaBD[def.cod].factor : def.factor
          };
        }
        return { ...def };
      });

      const mo = ns.state.insumosData.find(x => x.cod === 'PAT-MO');
      if (mo && mo.factor > 0) {
        ns.state.lote.manoObra = true;
      }
    } else {
      ns.state.insumosData = JSON.parse(JSON.stringify(ns.INSUMOS_DEFAULT));
    }

    if (payload.curva && payload.curva.M && payload.curva.H) {
      ns.state.curvaData = payload.curva;
    }

    return true;
  };

  const elPageData = document.getElementById('page-data');
  if (elPageData && elPageData.textContent.trim() !== '') {
    try {
      const parsed = JSON.parse(elPageData.textContent);
      ns.aplicarDatosServidor(parsed);
    } catch (e) {
      console.warn('No se pudo leer #page-data inicial:', e);
    }
  }
})(window.PatosApp);
