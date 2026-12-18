window.GranjaApp = window.GranjaApp || {};

(function (ns) {
  'use strict';

  new Vue({
    el: '#app',
    data: ns.state,
    computed: {
      diaTranscurrido() {
        const inicio = ns.parseFechaISO(this.lote.fecha_inicio);
        const hoy = ns.parseFechaISO(ns.obtenerFechaHoyISO());
        const diffMs = hoy.getTime() - inicio.getTime();
        return Math.floor(diffMs / 86400000) + 1;
      },

      diaTranscurridoValido() {
        const d = this.diaTranscurrido;
        return d >= 1 && d <= 42;
      },

      textoConteoCiclo() {
        const d = this.diaTranscurrido;
        if (d < 1) {
          const faltan = 1 - d;
          return faltan === 1 ? 'Inicia mañana' : `Inicia en ${faltan} días`;
        }
        if (d <= 42) {
          return `Hoy: D${String(d).padStart(2, '0')} (${ns.formatearFechaDiaCorto(this.lote.fecha_inicio, d)})`;
        }
        return `Ciclo cerrado (+${d - 42}d)`;
      },

      fechaCosechaEstimada() {
        return ns.formatearFechaDiaCorto(this.lote.fecha_inicio, this.lote.dias);
      },

      etapaActivaTexto() {
        const d = Math.min(42, Math.max(1, parseInt(this.lote.dias, 10) || 1));
        if (d <= 7) {
          return 'ETAPA 1: PREINICIADOR';
        }
        if (d <= 21) {
          return 'ETAPA 2: INICIO';
        }
        if (d <= 28) {
          return 'ETAPA 3: ENGORDE';
        }
        return 'ETAPA 4: PIGMENTO';
      },

      precioMO() {
        const mo = this.insumosData.find(x => x.cod === 'GRA-MO');
        return mo ? (Number(mo.precio) || 43) : 43;
      },

      factorMO() {
        const mo = this.insumosData.find(x => x.cod === 'GRA-MO');
        if (!mo) {
          return 1;
        }
        const f = Number(mo.factor);
        return f > 0 ? f : 1;
      }
    },
    watch: {
      'lote.manoObra'(activo) {
        const mo = this.insumosData.find(x => x.cod === 'GRA-MO');
        if (mo) {
          if (activo && (!mo.factor || Number(mo.factor) <= 0)) {
            mo.factor = 1;
          } else if (!activo) {
            mo.factor = 0;
          }
        }
      }
    },
    methods: {
      ...ns.uiHelpers,
      ...ns.calculo,
      ...ns.modalResumen,
      ...ns.modalInsumos,
      ...ns.modalRacion,
      ...ns.modalGuia,
      ...ns.apiBd
    },
    mounted() {
      if (!this.hidratadoServidor) {
        this.cargarDatosIniciales();
      }
    }
  });
})(window.GranjaApp);
