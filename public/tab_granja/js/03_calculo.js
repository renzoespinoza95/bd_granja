window.GranjaApp = window.GranjaApp || {};

(function (ns) {
  'use strict';

  const ETAPA_META = {
    'GRA-PRE': { sigla: 'PRE', nombre: 'Preiniciador', color: 'var(--cp-cyan)' },
    'GRA-INI': { sigla: 'INI', nombre: 'Inicio',       color: 'var(--cp-green)' },
    'GRA-ENG': { sigla: 'ENG', nombre: 'Engorde',      color: 'var(--cp-yellow)' },
    'GRA-PIG': { sigla: 'PIG', nombre: 'Pigmento',     color: 'var(--cp-orange)' }
  };

  ns.calculo = {
    obtenerInsumo(cod) {
      return this.insumosData.find(x => x.cod === cod) || null;
    },

    calcularSimulacion() {
      const lote = this.lote;
      const avesIniciales = Math.max(1, parseInt(lote.aves, 10) || 300);
      const diasObj = Math.min(42, Math.max(1, parseInt(lote.dias, 10) || 35));
      const sexo = lote.sexo === 'H' ? 'H' : 'M';
      const mortPct = Math.min(99.9, Math.max(0, Number(lote.mort) || 0));
      const gananciaPct = Math.max(0, Number(lote.ganancia) || 0);
      const factorClima = lote.climaFrio ? 0.85 : 1.0;
      const fechaInicio = lote.fecha_inicio || ns.obtenerFechaHoyISO();

      const curvaSexo = (this.curvaData && Array.isArray(this.curvaData[sexo]) && this.curvaData[sexo].length > 0)
        ? this.curvaData[sexo]
        : ns.GRA_CURVA_DEFAULT[sexo];

      const alimentos = this.insumosData
        .filter(x => x.regla === 'ALIMENTO')
        .sort((a, b) => (a.d1 || 1) - (b.d1 || 1));

      const insAgua = this.obtenerInsumo('GRA-AGUA');
      const factorAgua = insAgua && Number(insAgua.factor) > 0 ? Number(insAgua.factor) : 2.0;

      const etapasMap = {};
      alimentos.forEach(al => {
        const meta = ETAPA_META[al.cod] || { sigla: al.cod, nombre: al.nombre, color: 'var(--cp-cyan)' };
        etapasMap[al.cod] = {
          cod: al.cod,
          sigla: meta.sigla,
          nombre: meta.nombre,
          color: meta.color,
          d1: al.d1 || 1,
          d2: al.d2 || 42,
          rangoFechas: ns.formatearRangoDiasCorto(fechaInicio, al.d1 || 1, al.d2 || 42),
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
        const punto = curvaSexo.find(p => Number(p.dia) === d) || curvaSexo[curvaSexo.length - 1];
        const consumoAveG = (Number(punto.consumo_g) || 0) * factorClima;
        const pesoAveG = Number(punto.peso_g) || 0;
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

        let etapaActual = alimentos.find(al => d >= (al.d1 || 1) && d <= (al.d2 || 42)) || alimentos[alimentos.length - 1];
        if (etapaActual && etapasMap[etapaActual.cod]) {
          etapasMap[etapaActual.cod].kgTotal += kgDia;
        }
        const meta = etapaActual
          ? (ETAPA_META[etapaActual.cod] || { sigla: 'ALI', color: 'var(--cp-cyan)' })
          : { sigla: 'ALI', color: 'var(--cp-cyan)' };

        const esCierreSem = (d % 7 === 0);
        let badgeEspecial = '';
        let esTransicion = false;

        if (d === 9 || d === 18) {
          badgeEspecial = 'CTRL';
          esTransicion = true;
        } else if (d === 7 || d === 14) {
          esTransicion = true;
        } else if (d === 8 || d === 22 || d === 29) {
          badgeEspecial = 'CAMBIO';
          esTransicion = true;
        }

        const fechaCorto = ns.formatearFechaDiaCorto(fechaInicio, d);
        const partesFecha = fechaCorto.split(' - ');

        diasDetalle.push({
          dia: d,
          diaCode: 'D' + String(d).padStart(2, '0'),
          fechaCorto: fechaCorto,
          fechaDDMM: partesFecha[0] || '',
          diaSemana: partesFecha[1] || '',
          etapaSigla: meta.sigla,
          etapaColor: meta.color,
          consumoAveG: consumoAveG,
          pesoAveG: pesoAveG,
          kgDia: kgDia,
          tomas: d <= 7 ? 8 : 2,
          kgPorTurno: d <= 7 ? (kgDia / 8) : (kgDia / 2),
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
          if (item.cod === 'GRA-VIR') {
            sacosViruta = Math.ceil(cantidad);
          }
        } else if (item.regla === 'POR_DIA') {
          if (item.cod === 'GRA-MO') {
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

      const insVivo = this.obtenerInsumo('GRA-VIVO');
      const precioVivoKg = insVivo ? (Number(insVivo.precio) || 7.40) : 7.40;

      const insGall = this.obtenerInsumo('GRA-GALL');
      const precioGallinaza = insGall ? (Number(insGall.precio) || 10.00) : 10.00;
      const sacosGallinaza = Math.max(1, Math.round((sacosViruta > 0 ? sacosViruta : avesIniciales * 0.04) * 1.35));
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
})(window.GranjaApp);
