window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  const ETAPA_META = {
    'PAT-INI': { sigla: 'INI', nombre: 'Pre-inicio / Inicio (Migaja)',    color: 'var(--cp-cyan)' },
    'PAT-CRE': { sigla: 'CRE', nombre: 'Crecimiento (Peletizado)',       color: 'var(--cp-green)' },
    'PAT-ENG': { sigla: 'ENG', nombre: 'Engorde / Acabado (Peletizado)', color: 'var(--cp-orange)' }
  };

  ns.calculo = {
    obtenerInsumo(cod) {
      return this.insumosData.find(x => x.cod === cod) || null;
    },

    obtenerPuntoCurva(dia, sexo) {
      const curvaM = (this.curvaData && Array.isArray(this.curvaData.M) && this.curvaData.M.length > 0)
        ? this.curvaData.M
        : ns.PAT_CURVA_DEFAULT.M;
      const curvaH = (this.curvaData && Array.isArray(this.curvaData.H) && this.curvaData.H.length > 0)
        ? this.curvaData.H
        : ns.PAT_CURVA_DEFAULT.H;

      const pM = curvaM.find(p => Number(p.dia) === dia) || curvaM[curvaM.length - 1];
      const pH = curvaH.find(p => Number(p.dia) === dia) || curvaH[curvaH.length - 1];

      if (sexo === 'M') {
        return { consumo_g: Number(pM.consumo_g) || 0, peso_g: Number(pM.peso_g) || 0 };
      }
      if (sexo === 'H') {
        return { consumo_g: Number(pH.consumo_g) || 0, peso_g: Number(pH.peso_g) || 0 };
      }
      return {
        consumo_g: ((Number(pM.consumo_g) || 0) + (Number(pH.consumo_g) || 0)) / 2,
        peso_g: Math.round(((Number(pM.peso_g) || 0) + (Number(pH.peso_g) || 0)) / 2)
      };
    },

    calcularSimulacion() {
      const lote = this.lote;
      const avesIniciales = Math.max(1, parseInt(lote.aves, 10) || 20);
      const diasObj = Math.min(70, Math.max(1, parseInt(lote.dias, 10) || 70));
      const sexo = ['M', 'H', 'X'].includes(lote.sexo) ? lote.sexo : 'X';
      const mortPct = Math.min(99.9, Math.max(0, Number(lote.mort) || 0));
      const gananciaPct = Math.max(0, Number(lote.ganancia) || 0);
      // En pato Muscovy nunca se restringe 15%; en clima frio se mantiene 100% o max -5%
      const factorClima = lote.climaFrio ? 0.95 : 1.0;
      const fechaInicio = lote.fecha_inicio || ns.obtenerFechaHoyISO();

      const alimentos = this.insumosData
        .filter(x => x.regla === 'ALIMENTO')
        .sort((a, b) => (a.d1 || 1) - (b.d1 || 1));

      const insAgua = this.obtenerInsumo('PAT-AGUA');
      const factorAgua = insAgua && Number(insAgua.factor) > 0 ? Number(insAgua.factor) : 3.0;

      const etapasMap = {};
      alimentos.forEach(al => {
        const meta = ETAPA_META[al.cod] || { sigla: al.cod, nombre: al.nombre, color: 'var(--cp-cyan)' };
        etapasMap[al.cod] = {
          cod: al.cod,
          sigla: meta.sigla,
          nombre: meta.nombre,
          color: meta.color,
          d1: al.d1 || 1,
          d2: al.d2 || 70,
          rangoFechas: ns.formatearRangoDiasCorto(fechaInicio, al.d1 || 1, al.d2 || 70),
          precioSaco: Number(al.precio) || 0,
          contenidoKg: Number(al.contenido) > 0 ? Number(al.contenido) : 40,
          kgTotal: 0,
          sacosExactos: 0,
          sacosComprar: 0,
          costoExacto: 0,
          costoSacos: 0
        };
      });

      const diasDetalle = [];
      const semanas = [];
      let totalAlimentoKg = 0;
      let totalAguaBebidaL = 0;
      let totalAguaLavadoL = 0;
      let pesoFinalG = 0;

      let semAlimKg = 0;
      let semAguaBebL = 0;
      let semAguaLavL = 0;

      for (let d = 1; d <= diasObj; d++) {
        const punto = this.obtenerPuntoCurva(d, sexo);
        const consumoAveG = punto.consumo_g * factorClima;
        const pesoAveG = punto.peso_g;
        pesoFinalG = pesoAveG;

        const kgDia = (avesIniciales * consumoAveG) / 1000;
        const aguaBebidaL = kgDia * factorAgua;
        const aguaConLavadoL = aguaBebidaL * 1.25;

        totalAlimentoKg += kgDia;
        totalAguaBebidaL += aguaBebidaL;
        totalAguaLavadoL += aguaConLavadoL;

        semAlimKg += kgDia;
        semAguaBebL += aguaBebidaL;
        semAguaLavL += aguaConLavadoL;

        let etapaActual = alimentos.find(al => d >= (al.d1 || 1) && d <= (al.d2 || 70)) || alimentos[alimentos.length - 1];
        if (etapaActual && etapasMap[etapaActual.cod]) {
          etapasMap[etapaActual.cod].kgTotal += kgDia;
        }
        const meta = etapaActual
          ? (ETAPA_META[etapaActual.cod] || { sigla: 'ALI', color: 'var(--cp-cyan)' })
          : { sigla: 'ALI', color: 'var(--cp-cyan)' };

        const esCierreSem = (d % 7 === 0);
        let badgeEspecial = '';
        let esTransicion = false;

        if (d === 21 || d === 49) {
          badgeEspecial = d === 49 ? 'FASE+DESP' : 'FASE';
          esTransicion = true;
        } else if (d === 22 || d === 50) {
          badgeEspecial = 'CAMBIO';
          esTransicion = true;
        } else if (d === 28) {
          badgeEspecial = 'DESPAR';
          esTransicion = true;
        }

        const tomas = d <= 14 ? 4 : (d <= 21 ? 3 : 2);
        const fechaCorto = ns.formatearFechaDiaCorto(fechaInicio, d);

        diasDetalle.push({
          dia: d,
          diaCode: 'D' + String(d).padStart(2, '0'),
          fechaCorto: fechaCorto,
          etapaSigla: meta.sigla,
          etapaColor: meta.color,
          consumoAveG: consumoAveG,
          pesoAveG: pesoAveG,
          kgDia: kgDia,
          tomas: tomas,
          kgPorTurno: kgDia / tomas,
          aguaBebidaL: aguaBebidaL,
          aguaConLavadoL: aguaConLavadoL,
          esCierreSem: esCierreSem,
          semanaNum: Math.ceil(d / 7),
          badgeEspecial: badgeEspecial,
          esTransicion: esTransicion
        });

        if (esCierreSem || d === diasObj) {
          const semIdx = Math.ceil(d / 7);
          const diaInicioSem = (semIdx - 1) * 7 + 1;
          semanas.push({
            semana: semIdx,
            d1: diaInicioSem,
            d2: d,
            rangoFechas: ns.formatearRangoDiasCorto(fechaInicio, diaInicioSem, d),
            kgSemana: semAlimKg,
            kgAcumulado: totalAlimentoKg,
            aguaBebSemana: semAguaBebL,
            aguaLavSemana: semAguaLavL,
            pesoEsperadoG: pesoAveG
          });
          semAlimKg = 0;
          semAguaBebL = 0;
          semAguaLavL = 0;
        }
      }

      const etapas = Object.values(etapasMap).map(et => {
        et.sacosExactos = et.contenidoKg > 0 ? (et.kgTotal / et.contenidoKg) : 0;
        et.sacosComprar = et.kgTotal > 0 ? Math.ceil(et.sacosExactos) : 0;
        et.costoExacto = et.sacosExactos * et.precioSaco;
        et.costoSacos = et.sacosComprar * et.precioSaco;
        return et;
      });

      const costoAlimento = etapas.reduce((acc, e) => acc + e.costoExacto, 0);
      const totalSacosExactos = etapas.reduce((acc, e) => acc + e.sacosExactos, 0);
      const totalSacosComprar = etapas.reduce((acc, e) => acc + e.sacosComprar, 0);

      const desgloseInsumos = [];
      let costoOtrosInsumos = 0;
      let sacosViruta = 0;

      this.insumosData.forEach(item => {
        if (item.tipo === 'ANIMAL_PIE' || item.tipo === 'RECUPERO' || item.regla === 'ALIMENTO') {
          return;
        }

        const precio = Number(item.precio) || 0;
        const factor = item.factor !== null && item.factor !== undefined ? Number(item.factor) : 1;
        const contenido = Number(item.contenido) > 0 ? Number(item.contenido) : 1;
        const d1 = item.d1 || 1;
        const d2 = Math.min(diasObj, item.d2 || diasObj);

        let cantidad = 0;
        let subtotal = 0;

        if (item.regla === 'AGUA') {
          cantidad = totalAguaLavadoL / contenido;
          subtotal = cantidad * precio;
        } else if (item.regla === 'POR_AVE') {
          cantidad = (avesIniciales * factor) / contenido;
          subtotal = cantidad * precio;
          if (item.cod === 'PAT-VIR') {
            sacosViruta = Math.ceil(cantidad);
          }
        } else if (item.regla === 'POR_DIA') {
          if (item.cod === 'PAT-MO') {
            const facMO = lote.manoObra ? (factor > 0 ? factor : 1) : 0;
            cantidad = diasObj * facMO;
          } else {
            cantidad = diasObj * factor;
          }
          subtotal = cantidad * precio;
        } else if (item.regla === 'FIJO') {
          cantidad = factor;
          subtotal = cantidad * precio;
        }

        costoOtrosInsumos += subtotal;

        desgloseInsumos.push({
          cod: item.cod,
          nombre: item.nombre,
          regla: item.regla || 'FIJO',
          d1: d1,
          d2: Math.max(d1, d2),
          rangoFechas: ns.formatearRangoDiasCorto(fechaInicio, d1, Math.max(d1, d2)),
          cantidad: cantidad,
          unidad: item.unidad || 'und',
          precio: precio,
          subtotal: subtotal
        });
      });

      const insVivo = this.obtenerInsumo('PAT-VIVO');
      const precioVivoKg = insVivo ? (Number(insVivo.precio) || 13.50) : 13.50;

      const insGall = this.obtenerInsumo('PAT-GALL');
      const precioGallinaza = insGall ? (Number(insGall.precio) || 10.00) : 10.00;
      const sacosGallinaza = Math.max(1, Math.round((sacosViruta > 0 ? sacosViruta : avesIniciales * 0.055) * 1.40));
      const ingresoGallinaza = sacosGallinaza * precioGallinaza;

      const costoTotal = costoAlimento + costoOtrosInsumos;
      const costoNeto = Math.max(0, costoTotal - ingresoGallinaza);

      const avesVivas = Math.max(1, Math.round(avesIniciales * (1 - mortPct / 100)));
      const avesMuertas = Math.max(0, avesIniciales - avesVivas);
      const pesoFinalKg = pesoFinalG / 1000;
      const kgTotalesVenta = avesVivas * pesoFinalKg;
      const conversionAlimenticia = kgTotalesVenta > 0 ? (totalAlimentoKg / kgTotalesVenta) : 0;

      const costoPorAve = costoNeto / avesVivas;
      const precioEquilibrioKg = kgTotalesVenta > 0 ? (costoNeto / kgTotalesVenta) : 0;
      const precioIdealKg = precioEquilibrioKg * (1 + gananciaPct / 100);

      const ingresoMercado = kgTotalesVenta * precioVivoKg;
      const gananciaMercado = ingresoMercado - costoNeto;
      const roiMercado = costoNeto > 0 ? (gananciaMercado / costoNeto) * 100 : 0;

      return {
        fechaInicio,
        fechaInicioCorto: ns.formatearFechaDiaCorto(fechaInicio, 1),
        fechaFinCorto: ns.formatearFechaDiaCorto(fechaInicio, diasObj),
        avesIniciales,
        avesVivas,
        avesMuertas,
        diasObj,
        sexo,
        mortPct,
        gananciaPct,
        pesoFinalG,
        pesoFinalKg,
        kgTotalesVenta,
        totalAlimentoKg,
        totalSacosExactos,
        totalSacosComprar,
        conversionAlimenticia,
        totalAguaBebidaL,
        totalAguaLavadoL,
        costoAlimento,
        costoOtrosInsumos,
        costoTotal,
        sacosGallinaza,
        precioGallinaza,
        ingresoGallinaza,
        costoNeto,
        costoPorAve,
        precioVivoKg,
        precioEquilibrioKg,
        precioIdealKg,
        ingresoMercado,
        gananciaMercado,
        roiMercado,
        etapas,
        desgloseInsumos,
        diasDetalle,
        semanas
      };
    }
  };
})(window.PatosApp);
