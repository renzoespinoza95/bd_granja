window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  ns.apiBd = {
    async cargarDatosIniciales() {
      this.cargandoBD = true;
      try {
        const res = await axios.get(ns.config.buildUrl('estado', this.negId));
        if (res.data && res.data.ok) {
          ns.aplicarDatosServidor(res.data);
        }
      } catch (err) {
        this.bdConectada = false;
        console.warn('Trabajando en modo local:', err);
      } finally {
        this.cargandoBD = false;
      }
    },

    async cambiarNegocio() {
      this.cargandoBD = true;
      try {
        const res = await axios.get(ns.config.buildUrl('estado', this.negId));
        if (res.data && res.data.ok) {
          ns.aplicarDatosServidor(res.data);
          const negActual = this.negocios.find(n => Number(n.neg_id) === Number(this.negId));
          const etiqueta = negActual ? `${negActual.nombre} (#${negActual.neg_id})` : `Negocio #${this.negId}`;
          this.mostrarToast(`Trabajando con: ${etiqueta}`);
        } else {
          this.mostrarToast((res.data && res.data.mensaje) || 'Error al cargar negocio', true);
        }
      } catch (err) {
        this.bdConectada = false;
        this.mostrarToast('No se pudo conectar al servidor para cambiar negocio', true);
      } finally {
        this.cargandoBD = false;
      }
    },

    async guardarLoteBD() {
      this.normalizarParametros();
      this.guardandoLote = true;
      const sim = this.calcularSimulacion();

      try {
        const payload = {
          id: this.lote.id,
          neg_id: this.negId,
          fecha_inicio: this.lote.fecha_inicio,
          aves: this.lote.aves,
          sexo: this.lote.sexo,
          dias: this.lote.dias,
          mort: this.lote.mort,
          ganancia: this.lote.ganancia,
          manoObra: this.lote.manoObra ? 1 : 0,
          climaFrio: this.lote.climaFrio ? 1 : 0,
          resumen: {
            costoTotal: sim.costoTotal,
            ingresoMercado: sim.ingresoMercado,
            gananciaMercado: sim.gananciaMercado
          }
        };

        const res = await axios.post(ns.config.buildUrl('guardar_lote', this.negId), payload);
        if (res.data && res.data.ok) {
          this.bdConectada = true;
          if (res.data.id) {
            this.lote.id = res.data.id;
          }
          if (res.data.codigo) {
            this.lote.codigo = res.data.codigo;
          } else if (!this.lote.codigo && res.data.id) {
            this.lote.codigo = `PATO-${res.data.id}`;
          }
          this.mostrarToast(res.data.mensaje || 'Lote de patos guardado en BD');
        } else {
          this.mostrarToast((res.data && res.data.mensaje) || 'Error al guardar lote', true);
        }
      } catch (err) {
        this.bdConectada = false;
        this.mostrarToast('No se pudo conectar con el servidor al guardar lote', true);
      } finally {
        this.guardandoLote = false;
      }
    },

    async iniciarNuevoCicloBD() {
      this.guardandoLote = true;
      this.lote.id = 0;
      this.lote.codigo = '';
      this.lote.fecha_inicio = ns.obtenerFechaHoyISO();
      const sim = this.calcularSimulacion();

      try {
        const payload = {
          id: 0,
          neg_id: this.negId,
          fecha_inicio: this.lote.fecha_inicio,
          aves: this.lote.aves,
          sexo: this.lote.sexo,
          dias: this.lote.dias,
          mort: this.lote.mort,
          ganancia: this.lote.ganancia,
          manoObra: this.lote.manoObra ? 1 : 0,
          climaFrio: this.lote.climaFrio ? 1 : 0,
          resumen: {
            costoTotal: sim.costoTotal,
            ingresoMercado: sim.ingresoMercado,
            gananciaMercado: sim.gananciaMercado
          }
        };

        const res = await axios.post(ns.config.buildUrl('nuevo_lote', this.negId), payload);
        if (res.data && res.data.ok) {
          this.bdConectada = true;
          this.lote.id = res.data.id || 0;
          this.lote.codigo = res.data.codigo || (res.data.id ? `PATO-${res.data.id}` : 'NUEVO LOTE');
          this.mostrarToast(`Nuevo ciclo de patos iniciado (Negocio #${this.negId})`);
        }
      } catch (err) {
        this.mostrarToast('Nuevo ciclo preparado localmente', true);
      } finally {
        this.guardandoLote = false;
      }
    },

    async guardarYVerResumen() {
      this.guardandoInsumos = true;

      this.insumosEditables.forEach((editItem, idx) => {
        const precio = Math.max(0, parseFloat(editItem.precio) || 0);
        this.insumosData[idx].precio = precio;
        if (editItem.factor !== null && editItem.factor !== undefined) {
          this.insumosData[idx].factor = Math.max(0, parseFloat(editItem.factor) || 0);
        }
      });

      const mo = this.insumosData.find(x => x.cod === 'PAT-MO');
      if (mo) {
        this.lote.manoObra = mo.factor > 0;
      }

      try {
        const res = await axios.post(ns.config.buildUrl('guardar_insumos', this.negId), {
          neg_id: this.negId,
          insumos: this.insumosData
        });
        if (res.data && res.data.ok) {
          this.bdConectada = true;
          this.mostrarToast(res.data.mensaje || 'Precios actualizados en BD');
        } else {
          this.mostrarToast((res.data && res.data.mensaje) || 'Error al guardar precios en BD', true);
        }
      } catch (err) {
        this.bdConectada = false;
        this.mostrarToast('Cambios aplicados localmente (sin conexión BD)', true);
      } finally {
        this.guardandoInsumos = false;
        this.cambiarAModal('modalEditar', 'modalResumen');
      }
    },

    async restaurarValores() {
      this.guardandoInsumos = true;
      this.insumosData = JSON.parse(JSON.stringify(ns.INSUMOS_DEFAULT));
      this.insumosEditables = JSON.parse(JSON.stringify(ns.INSUMOS_DEFAULT));
      this.lote.manoObra = false;

      try {
        const res = await axios.post(ns.config.buildUrl('guardar_insumos', this.negId), {
          neg_id: this.negId,
          insumos: this.insumosData
        });
        if (res.data && res.data.ok) {
          this.bdConectada = true;
          this.mostrarToast(`Valores por defecto restaurados (Negocio #${this.negId})`);
        }
      } catch (err) {
        this.mostrarToast('Valores restaurados localmente', true);
      } finally {
        this.guardandoInsumos = false;
      }
    }
  };
})(window.PatosApp);
