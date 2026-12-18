window.GranjaApp = window.GranjaApp || {};

(function (ns) {
  'use strict';

  ns.GRA_CURVA_DEFAULT = {
    M: [
      { dia: 1,  consumo_g: 12,  peso_g: 62   },
      { dia: 2,  consumo_g: 15,  peso_g: 87   },
      { dia: 3,  consumo_g: 19,  peso_g: 112  },
      { dia: 4,  consumo_g: 23,  peso_g: 136  },
      { dia: 5,  consumo_g: 27,  peso_g: 161  },
      { dia: 6,  consumo_g: 32,  peso_g: 186  },
      { dia: 7,  consumo_g: 36,  peso_g: 211  },
      { dia: 8,  consumo_g: 40,  peso_g: 257  },
      { dia: 9,  consumo_g: 45,  peso_g: 304  },
      { dia: 10, consumo_g: 50,  peso_g: 350  },
      { dia: 11, consumo_g: 55,  peso_g: 396  },
      { dia: 12, consumo_g: 60,  peso_g: 442  },
      { dia: 13, consumo_g: 66,  peso_g: 489  },
      { dia: 14, consumo_g: 71,  peso_g: 535  },
      { dia: 15, consumo_g: 77,  peso_g: 606  },
      { dia: 16, consumo_g: 83,  peso_g: 678  },
      { dia: 17, consumo_g: 89,  peso_g: 749  },
      { dia: 18, consumo_g: 95,  peso_g: 821  },
      { dia: 19, consumo_g: 101, peso_g: 892  },
      { dia: 20, consumo_g: 108, peso_g: 964  },
      { dia: 21, consumo_g: 114, peso_g: 1035 },
      { dia: 22, consumo_g: 121, peso_g: 1127 },
      { dia: 23, consumo_g: 127, peso_g: 1220 },
      { dia: 24, consumo_g: 134, peso_g: 1312 },
      { dia: 25, consumo_g: 140, peso_g: 1404 },
      { dia: 26, consumo_g: 147, peso_g: 1496 },
      { dia: 27, consumo_g: 153, peso_g: 1589 },
      { dia: 28, consumo_g: 159, peso_g: 1681 },
      { dia: 29, consumo_g: 166, peso_g: 1787 },
      { dia: 30, consumo_g: 172, peso_g: 1892 },
      { dia: 31, consumo_g: 178, peso_g: 1998 },
      { dia: 32, consumo_g: 184, peso_g: 2104 },
      { dia: 33, consumo_g: 189, peso_g: 2210 },
      { dia: 34, consumo_g: 195, peso_g: 2315 },
      { dia: 35, consumo_g: 200, peso_g: 2421 },
      { dia: 36, consumo_g: 206, peso_g: 2532 },
      { dia: 37, consumo_g: 211, peso_g: 2643 },
      { dia: 38, consumo_g: 216, peso_g: 2754 },
      { dia: 39, consumo_g: 220, peso_g: 2864 },
      { dia: 40, consumo_g: 225, peso_g: 2975 },
      { dia: 41, consumo_g: 229, peso_g: 3086 },
      { dia: 42, consumo_g: 233, peso_g: 3197 }
    ],
    H: [
      { dia: 1,  consumo_g: 14,  peso_g: 62   },
      { dia: 2,  consumo_g: 17,  peso_g: 87   },
      { dia: 3,  consumo_g: 21,  peso_g: 112  },
      { dia: 4,  consumo_g: 25,  peso_g: 136  },
      { dia: 5,  consumo_g: 29,  peso_g: 161  },
      { dia: 6,  consumo_g: 34,  peso_g: 186  },
      { dia: 7,  consumo_g: 38,  peso_g: 211  },
      { dia: 8,  consumo_g: 41,  peso_g: 256  },
      { dia: 9,  consumo_g: 45,  peso_g: 300  },
      { dia: 10, consumo_g: 49,  peso_g: 345  },
      { dia: 11, consumo_g: 53,  peso_g: 389  },
      { dia: 12, consumo_g: 58,  peso_g: 434  },
      { dia: 13, consumo_g: 63,  peso_g: 478  },
      { dia: 14, consumo_g: 68,  peso_g: 523  },
      { dia: 15, consumo_g: 73,  peso_g: 588  },
      { dia: 16, consumo_g: 78,  peso_g: 654  },
      { dia: 17, consumo_g: 83,  peso_g: 719  },
      { dia: 18, consumo_g: 89,  peso_g: 784  },
      { dia: 19, consumo_g: 94,  peso_g: 849  },
      { dia: 20, consumo_g: 100, peso_g: 915  },
      { dia: 21, consumo_g: 105, peso_g: 980  },
      { dia: 22, consumo_g: 111, peso_g: 1061 },
      { dia: 23, consumo_g: 116, peso_g: 1142 },
      { dia: 24, consumo_g: 122, peso_g: 1223 },
      { dia: 25, consumo_g: 127, peso_g: 1305 },
      { dia: 26, consumo_g: 133, peso_g: 1386 },
      { dia: 27, consumo_g: 138, peso_g: 1467 },
      { dia: 28, consumo_g: 144, peso_g: 1548 },
      { dia: 29, consumo_g: 149, peso_g: 1638 },
      { dia: 30, consumo_g: 154, peso_g: 1727 },
      { dia: 31, consumo_g: 159, peso_g: 1817 },
      { dia: 32, consumo_g: 164, peso_g: 1907 },
      { dia: 33, consumo_g: 168, peso_g: 1997 },
      { dia: 34, consumo_g: 173, peso_g: 2086 },
      { dia: 35, consumo_g: 177, peso_g: 2176 },
      { dia: 36, consumo_g: 181, peso_g: 2267 },
      { dia: 37, consumo_g: 185, peso_g: 2358 },
      { dia: 38, consumo_g: 189, peso_g: 2449 },
      { dia: 39, consumo_g: 193, peso_g: 2541 },
      { dia: 40, consumo_g: 196, peso_g: 2632 },
      { dia: 41, consumo_g: 199, peso_g: 2723 },
      { dia: 42, consumo_g: 202, peso_g: 2814 }
    ]
  };

  ns.INSUMOS_DEFAULT = [
    { cod: 'GRA-PRE',  nombre: 'Pollito preiniciador saco 40kg',    tipo: 'INSUMO_GRANJA', precio: 115.00, regla: 'ALIMENTO', d1: 1,  d2: 7,  factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'GRA-INI',  nombre: 'Super pollito inicio saco 40kg',    tipo: 'INSUMO_GRANJA', precio: 110.00, regla: 'ALIMENTO', d1: 8,  d2: 21, factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'GRA-ENG',  nombre: 'Pollo engorde saco 40kg',           tipo: 'INSUMO_GRANJA', precio: 105.00, regla: 'ALIMENTO', d1: 22, d2: 28, factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'GRA-PIG',  nombre: 'Engorde con pigmento saco 40kg',    tipo: 'INSUMO_GRANJA', precio: 106.00, regla: 'ALIMENTO', d1: 29, d2: 42, factor: 1,     contenido: 40, unidad: 'kg'    },
    { cod: 'GRA-AGUA', nombre: 'Agua de bebida (litro)',            tipo: 'INSUMO_GRANJA', precio: 0.0100, regla: 'AGUA',     d1: 1,  d2: 42, factor: 2,     contenido: 1,  unidad: 'L'     },
    { cod: 'GRA-BB',   nombre: 'Pollo BB vacunado en planta',       tipo: 'INSUMO_GRANJA', precio: 2.20,   regla: 'POR_AVE',  d1: 1,  d2: 42, factor: 1,     contenido: 1,  unidad: 'und'   },
    { cod: 'GRA-SAN',  nombre: 'Vacunas, vitaminas y bioseguridad', tipo: 'INSUMO_GRANJA', precio: 0.30,   regla: 'POR_AVE',  d1: 1,  d2: 42, factor: 1,     contenido: 1,  unidad: 'und'   },
    { cod: 'GRA-VIR',  nombre: 'Cama de viruta (saco 5-8 cm)',      tipo: 'INSUMO_GRANJA', precio: 8.00,   regla: 'POR_AVE',  d1: 1,  d2: 42, factor: 0.04,  contenido: 1,  unidad: 'saco'  },
    { cod: 'GRA-GAS',  nombre: 'Gas para criadora (balon)',         tipo: 'INSUMO_GRANJA', precio: 45.00,  regla: 'POR_AVE',  d1: 1,  d2: 15, factor: 0.005, contenido: 1,  unidad: 'balon' },
    { cod: 'GRA-LUZ',  nombre: 'Energia electrica por dia',         tipo: 'INSUMO_GRANJA', precio: 0.50,   regla: 'POR_DIA',  d1: 1,  d2: 42, factor: 1,     contenido: 1,  unidad: 'dia'   },
    { cod: 'GRA-DES',  nombre: 'Desinfeccion, lejia y cal por lote',tipo: 'INSUMO_GRANJA', precio: 15.00,  regla: 'FIJO',     d1: 1,  d2: 42, factor: 1,     contenido: 1,  unidad: 'lote'  },
    { cod: 'GRA-FLE',  nombre: 'Fletes y transporte por lote',      tipo: 'INSUMO_GRANJA', precio: 20.00,  regla: 'FIJO',     d1: 1,  d2: 42, factor: 1,     contenido: 1,  unidad: 'lote'  },
    { cod: 'GRA-DEP',  nombre: 'Depreciacion / reposicion equipos', tipo: 'INSUMO_GRANJA', precio: 25.00,  regla: 'FIJO',     d1: 1,  d2: 42, factor: 1,     contenido: 1,  unidad: 'lote'  },
    { cod: 'GRA-MO',   nombre: 'Mano de obra contratada por dia',   tipo: 'INSUMO_GRANJA', precio: 43.00,  regla: 'POR_DIA',  d1: 1,  d2: 42, factor: 0,     contenido: 1,  unidad: 'dia'   },
    { cod: 'GRA-VIVO', nombre: 'Pollo vivo en pie (kg)',            tipo: 'ANIMAL_PIE',    precio: 7.40,   regla: null,       d1: null, d2: null, factor: null, contenido: 1,  unidad: 'kg'    },
    { cod: 'GRA-GALL', nombre: 'Venta gallinaza usada (saco)',      tipo: 'RECUPERO',      precio: 10.00,  regla: null,       d1: null, d2: null, factor: null, contenido: 1,  unidad: 'saco'  }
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
      aves: 300,
      sexo: 'M',
      dias: 35,
      mort: 4.0,
      ganancia: 20,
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
      estado:          varhost ? `${varhost}/api/granja/estado` : 'control.php?action=estado',
      guardar_lote:    varhost ? `${varhost}/api/granja/lote` : 'control.php?action=guardar_lote',
      nuevo_lote:      varhost ? `${varhost}/api/granja/nuevo_lote` : 'control.php?action=nuevo_lote',
      guardar_insumos: varhost ? `${varhost}/api/granja/insumos` : 'control.php?action=guardar_insumos'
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
    curvaData: JSON.parse(JSON.stringify(ns.GRA_CURVA_DEFAULT)),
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
      ns.state.lote.aves         = dbLote.aves || 300;
      ns.state.lote.sexo         = dbLote.sexo || 'M';
      ns.state.lote.dias         = dbLote.dias || 35;
      ns.state.lote.mort         = dbLote.mort !== undefined ? dbLote.mort : 4.0;
      ns.state.lote.ganancia     = dbLote.ganancia !== undefined ? dbLote.ganancia : 20;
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

      const mo = ns.state.insumosData.find(x => x.cod === 'GRA-MO');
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

  // Hidratar inmediatamente desde el JSON inyectado por Mustache (#page-data)
  const elPageData = document.getElementById('page-data');
  if (elPageData && elPageData.textContent.trim() !== '') {
    try {
      const parsed = JSON.parse(elPageData.textContent);
      ns.aplicarDatosServidor(parsed);
    } catch (e) {
      console.warn('No se pudo leer #page-data inicial:', e);
    }
  }
})(window.GranjaApp);
