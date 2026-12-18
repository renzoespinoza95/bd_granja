window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  ns.modalInsumos = {
    abrirModalInsumos() {
      const sim = this.calcularSimulacion();
      const body = document.getElementById('bodyInsumos');
      if (!body) {
        return;
      }

      const filasEtapas = sim.etapas.map(et => `
        <tr>
          <td>
            <div class="fw-bold" style="color:${et.color};">${et.sigla} · ${et.nombre}</div>
            <div class="font-mono text-secondary" style="font-size:0.65rem;">
              Días ${et.d1}-${et.d2} · <span style="color:var(--cp-yellow);">${et.rangoFechas}</span>
            </div>
          </td>
          <td class="text-end font-mono">
            <div class="text-white fw-bold">${ns.fmtNum(et.kgTotal, 1)} kg</div>
            <div class="text-secondary" style="font-size:0.65rem;">${ns.fmtNum(et.sacosExactos, 2)} sac (${et.sacosComprar} ent.)</div>
          </td>
          <td class="text-end font-mono fw-bold text-white">${ns.fmtMoney(et.costoExacto)}</td>
        </tr>
      `).join('');

      const filasOtros = sim.desgloseInsumos.map(ins => `
        <tr>
          <td>
            <div class="fw-bold text-white">${ins.nombre}</div>
            <div class="font-mono text-secondary" style="font-size:0.64rem;">
              <span class="tag-regla">${ins.regla}</span> D${ins.d1}-D${ins.d2} · <span style="color:var(--cp-yellow);">${ins.rangoFechas}</span>
            </div>
          </td>
          <td class="text-end font-mono">
            <div class="text-info">${ns.fmtNum(ins.cantidad, ins.unidad === 'L' ? 0 : 2)} ${ins.unidad}</div>
            <div class="text-secondary" style="font-size:0.64rem;">${ns.fmtMoney(ins.precio)}</div>
          </td>
          <td class="text-end font-mono fw-bold text-white">${ns.fmtMoney(ins.subtotal)}</td>
        </tr>
      `).join('');

      body.innerHTML = `
        <div class="bloque-info mb-2" style="border-left:3px solid var(--cp-magenta);">
          <div class="font-mono" style="font-size:0.68rem; color:var(--cp-text);">
            <strong style="color:var(--cp-magenta);">REGLA FÍSICA CRÍTICA:</strong> Nunca dar harina fina seca (se empasta en el pico y ahoga al pato). Usar <strong>migaja</strong> en Sem 1-3 y <strong>peletizado</strong> en Sem 4-10.
          </div>
        </div>

        <div class="bloque-info mb-2">
          <div class="d-flex justify-content-between align-items-center font-mono" style="font-size:0.72rem;">
            <span style="color:var(--cp-yellow);"><i class="bi bi-bag-check"></i> ALIMENTO POR FASE (Sacos 40 kg)</span>
            <span class="fw-bold text-white">${ns.fmtNum(sim.totalAlimentoKg, 1)} kg</span>
          </div>
          <div class="font-mono text-secondary mt-1" style="font-size:0.66rem;">
            Ciclo: ${sim.fechaInicioCorto} al ${sim.fechaFinCorto}
          </div>
        </div>

        <div class="table-responsive mb-3">
          <table class="table table-sm table-cyber">
            <thead>
              <tr>
                <th>Fase / Fechas</th>
                <th class="text-end">Consumo / Sacos</th>
                <th class="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>${filasEtapas}</tbody>
          </table>
        </div>

        <div class="bloque-info mb-2" style="border-color:rgba(0,243,255,0.4);">
          <div class="d-flex justify-content-between align-items-center font-mono" style="font-size:0.72rem;">
            <span style="color:var(--cp-cyan);"><i class="bi bi-droplet-fill"></i> AGUA (3.0 L/kg) + LAVADO (+25%)</span>
            <span class="fw-bold text-white">${ns.fmtNum(sim.totalAguaLavadoL, 0)} L</span>
          </div>
          <div class="font-mono text-secondary mt-1" style="font-size:0.66rem;">
            Bebida + enjuague pico: <strong class="text-info">${ns.fmtNum(sim.totalAguaBebidaL, 0)} L</strong> · 3 lavados diarios bebedero: <strong class="text-white">${ns.fmtNum(sim.totalAguaLavadoL - sim.totalAguaBebidaL, 0)} L</strong>
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-sm table-cyber">
            <thead>
              <tr>
                <th>Insumo / Vigencia</th>
                <th class="text-end">Cant. / Unit.</th>
                <th class="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>${filasOtros}</tbody>
          </table>
        </div>
      `;

      this.abrirModal('modalInsumos');
    }
  };
})(window.PatosApp);
