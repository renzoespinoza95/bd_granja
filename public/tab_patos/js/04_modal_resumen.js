window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  ns.modalResumen = {
    abrirModalResumen() {
      const sim = this.calcularSimulacion();
      const body = document.getElementById('bodyResumen');
      if (!body) {
        return;
      }

      const positivo = sim.gananciaMercado >= 0;
      const colorUtil = positivo ? 'var(--cp-green)' : 'var(--cp-magenta)';
      const labelSexo = sim.sexo === 'M' ? 'Machos (M)' : (sim.sexo === 'H' ? 'Hembras (H)' : 'Mixto 50/50 (X)');

      body.innerHTML = `
        <div class="bloque-info mb-2">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-1 font-mono" style="font-size:0.72rem;">
            <span><strong class="text-info">D01:</strong> ${sim.fechaInicioCorto}</span>
            <span><strong class="text-warning">D${String(sim.diasObj).padStart(2, '0')} SACA:</strong> ${sim.fechaFinCorto}</span>
          </div>
          <div class="font-mono text-secondary mt-1" style="font-size:0.68rem;">
            ${labelSexo}: ${ns.fmtInt(sim.avesIniciales)} BB → <strong class="text-white">${ns.fmtInt(sim.avesVivas)} vivos</strong> (-${ns.fmtInt(sim.avesMuertas)} mort) · Peso prom: <strong class="text-white">${ns.fmtNum(sim.pesoFinalKg, 2)} kg</strong>
          </div>
        </div>

        <div class="row g-2 mb-2">
          <div class="col-6">
            <div class="kpi-box magenta">
              <div class="kpi-title">Inversión Total Bruta</div>
              <div class="kpi-val" style="color:var(--cp-magenta);">${ns.fmtMoney(sim.costoTotal)}</div>
              <div class="font-mono text-secondary" style="font-size:0.65rem;">Alim: ${ns.fmtMoney(sim.costoAlimento)}</div>
            </div>
          </div>
          <div class="col-6">
            <div class="kpi-box green">
              <div class="kpi-title">Utilidad Neta Est.</div>
              <div class="kpi-val" style="color:${colorUtil};">${ns.fmtMoney(sim.gananciaMercado)}</div>
              <div class="font-mono text-secondary" style="font-size:0.65rem;">ROI: ${ns.fmtNum(sim.roiMercado, 1)}% · Vivo S/ ${ns.fmtNum(sim.precioVivoKg, 2)}/kg</div>
            </div>
          </div>
          <div class="col-6">
            <div class="kpi-box yellow">
              <div class="kpi-title">Punto Equilibrio / kg</div>
              <div class="kpi-val" style="color:var(--cp-yellow);">${ns.fmtMoney(sim.precioEquilibrioKg)}</div>
              <div class="font-mono text-secondary" style="font-size:0.65rem;">Ideal (+${ns.fmtNum(sim.gananciaPct, 0)}%): ${ns.fmtMoney(sim.precioIdealKg)}/kg</div>
            </div>
          </div>
          <div class="col-6">
            <div class="kpi-box">
              <div class="kpi-title">Carne en Pie Total</div>
              <div class="kpi-val" style="color:var(--cp-cyan);">${ns.fmtNum(sim.kgTotalesVenta, 1)} kg</div>
              <div class="font-mono text-secondary" style="font-size:0.65rem;">Conv. Alim: ${ns.fmtNum(sim.conversionAlimenticia, 2)}</div>
            </div>
          </div>
        </div>

        <div class="bloque-info mb-2" style="border-color: rgba(0, 255, 157, 0.4);">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="font-mono fw-bold small" style="color:var(--cp-green);">
              <i class="bi bi-recycle"></i> RECUPERO POR ABONO / CAMA USADA
            </span>
            <span class="font-mono fw-bold text-white">${ns.fmtMoney(sim.ingresoGallinaza)}</span>
          </div>
          <div class="font-mono text-secondary" style="font-size:0.7rem;">
            ${ns.fmtInt(sim.sacosGallinaza)} sacos est. × ${ns.fmtMoney(sim.precioGallinaza)}/saco →
            Costo neto real: <strong class="text-white">${ns.fmtMoney(sim.costoNeto)}</strong> (${ns.fmtMoney(sim.costoPorAve)}/pato)
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-sm table-cyber">
            <thead>
              <tr>
                <th>Concepto</th>
                <th class="text-end">Monto</th>
              </tr>
            </thead>
            <tbody class="font-mono">
              <tr>
                <td>Alimento Migaja/Pelet (${ns.fmtNum(sim.totalAlimentoKg, 1)} kg / ${ns.fmtNum(sim.totalSacosExactos, 2)} sac)</td>
                <td class="text-end text-white">${ns.fmtMoney(sim.costoAlimento)}</td>
              </tr>
              <tr>
                <td>Patito BB, Complejo B, Viruta, Agua y Servicios</td>
                <td class="text-end text-white">${ns.fmtMoney(sim.costoOtrosInsumos)}</td>
              </tr>
              <tr>
                <td style="color:var(--cp-green);">(-) Venta Abono Usado (${sim.sacosGallinaza} sacos)</td>
                <td class="text-end" style="color:var(--cp-green);">- ${ns.fmtMoney(sim.ingresoGallinaza)}</td>
              </tr>
              <tr class="row-cierre-sem">
                <td class="fw-bold text-white">COSTO NETO DE CAMPAÑA</td>
                <td class="text-end fw-bold" style="color:var(--cp-yellow);">${ns.fmtMoney(sim.costoNeto)}</td>
              </tr>
              <tr>
                <td>Ingreso Venta Pato Vivo (${ns.fmtNum(sim.kgTotalesVenta, 1)} kg × S/ ${ns.fmtNum(sim.precioVivoKg, 2)})</td>
                <td class="text-end text-info fw-bold">${ns.fmtMoney(sim.ingresoMercado)}</td>
              </tr>
              <tr>
                <td class="fw-bold" style="color:${colorUtil};">UTILIDAD PROYECTADA</td>
                <td class="text-end fw-bold" style="color:${colorUtil};">${ns.fmtMoney(sim.gananciaMercado)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

      this.abrirModal('modalResumen');
    }
  };
})(window.PatosApp);
