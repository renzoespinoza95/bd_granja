window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  const DIAS_SEMANA_ES = [
    'domingo',
    'lunes',
    'martes',
    'miércoles',
    'jueves',
    'viernes',
    'sábado'
  ];

  ns.obtenerFechaHoyISO = function () {
    if (typeof ns.fechaHoyISO === 'function') {
      return ns.fechaHoyISO();
    }
    const hoy = new Date();
    const y = hoy.getFullYear();
    const m = String(hoy.getMonth() + 1).padStart(2, '0');
    const d = String(hoy.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  ns.parseFechaISO = function (fechaStr) {
    if (typeof fechaStr === 'string' && /^\d{4}-\d{2}-\d{2}/.test(fechaStr)) {
      const partes = fechaStr.slice(0, 10).split('-').map(Number);
      const dt = new Date(partes[0], partes[1] - 1, partes[2]);
      if (!isNaN(dt.getTime())) {
        return dt;
      }
    }
    const hoy = new Date();
    return new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  };

  ns.calcularFechaDia = function (fechaInicioStr, diaNum) {
    const base = ns.parseFechaISO(fechaInicioStr);
    const offset = (Math.max(1, parseInt(diaNum, 10) || 1)) - 1;
    return new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
  };

  ns.formatearFechaDiaCorto = function (fechaInicioStr, diaNum) {
    const dt = ns.calcularFechaDia(fechaInicioStr, diaNum);
    const dd = String(dt.getDate()).padStart(2, '0');
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const diaSemana = DIAS_SEMANA_ES[dt.getDay()] || '';
    return `${dd}/${mm} - ${diaSemana}`;
  };

  ns.formatearRangoDiasCorto = function (fechaInicioStr, diaInicio, diaFin) {
    const d1 = Math.max(1, parseInt(diaInicio, 10) || 1);
    const d2 = Math.max(d1, parseInt(diaFin, 10) || d1);
    const inicioTxt = ns.formatearFechaDiaCorto(fechaInicioStr, d1);
    if (d1 === d2) {
      return inicioTxt;
    }
    const finTxt = ns.formatearFechaDiaCorto(fechaInicioStr, d2);
    return `${inicioTxt} al ${finTxt}`;
  };

  ns.fmtMoney = function (val) {
    const n = Number(val) || 0;
    return 'S/ ' + n.toLocaleString('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  ns.fmtNum = function (val, dec = 2) {
    const n = Number(val) || 0;
    return n.toLocaleString('es-PE', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  };

  ns.fmtInt = function (val) {
    const n = Math.round(Number(val) || 0);
    return n.toLocaleString('es-PE');
  };

  ns.uiHelpers = {
    mostrarToast(mensaje, esError = false) {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }
      this.toast.mensaje = mensaje;
      this.toast.error = Boolean(esError);
      this.toast.visible = true;
      this.toastTimer = setTimeout(() => {
        this.toast.visible = false;
      }, 3200);
    },

    prepararInsumosEditables() {
      this.insumosEditables = JSON.parse(JSON.stringify(this.insumosData));
    },

    abrirModalEditar() {
      this.prepararInsumosEditables();
      this.abrirModal('modalEditar');
    },

    abrirModal(idModal) {
      if (idModal === 'modalEditar' && (!Array.isArray(this.insumosEditables) || this.insumosEditables.length === 0)) {
        this.prepararInsumosEditables();
      }
      const el = document.getElementById(idModal);
      if (!el || typeof bootstrap === 'undefined') {
        return;
      }
      const instance = bootstrap.Modal.getOrCreateInstance(el);
      instance.show();
    },

    cambiarAModal(idActual, idDestino) {
      if (idDestino === 'modalEditar') {
        this.prepararInsumosEditables();
      }
      const elActual = document.getElementById(idActual);
      if (elActual && typeof bootstrap !== 'undefined') {
        const instActual = bootstrap.Modal.getInstance(elActual);
        if (instActual) {
          instActual.hide();
        }
      }
      setTimeout(() => {
        this.abrirModal(idDestino);
      }, 220);
    },

    normalizarParametros() {
      const aves = parseInt(this.lote.aves, 10);
      this.lote.aves = isNaN(aves) ? 20 : Math.min(20000, Math.max(1, aves));

      const dias = parseInt(this.lote.dias, 10);
      this.lote.dias = isNaN(dias) ? 70 : Math.min(70, Math.max(1, dias));

      const mort = parseFloat(this.lote.mort);
      this.lote.mort = isNaN(mort) ? 2.5 : Math.min(99, Math.max(0, mort));

      const gan = parseFloat(this.lote.ganancia);
      this.lote.ganancia = isNaN(gan) ? 25 : Math.min(500, Math.max(0, gan));

      if (!this.lote.fecha_inicio || !/^\d{4}-\d{2}-\d{2}$/.test(this.lote.fecha_inicio)) {
        this.lote.fecha_inicio = ns.obtenerFechaHoyISO();
      }
    },

    ajustarAves(delta) {
      const actual = parseInt(this.lote.aves, 10) || 0;
      this.lote.aves = Math.min(20000, Math.max(1, actual + delta));
    },

    setAves(cantidad) {
      this.lote.aves = Math.min(20000, Math.max(1, parseInt(cantidad, 10) || 20));
    },

    setSexo(sexo) {
      this.lote.sexo = ['M', 'H', 'X'].includes(sexo) ? sexo : 'X';
    },

    setDias(dias) {
      this.lote.dias = Math.min(70, Math.max(1, parseInt(dias, 10) || 70));
    },

    sincronizarDiaHoy() {
      if (!this.diaTranscurridoValido) {
        return;
      }
      this.lote.dias = this.diaTranscurrido;
      this.normalizarParametros();
      this.mostrarToast(
        `Ciclo al Día ${this.lote.dias} (${ns.formatearFechaDiaCorto(this.lote.fecha_inicio, this.lote.dias)})`
      );
    }
  };
})(window.PatosApp);
