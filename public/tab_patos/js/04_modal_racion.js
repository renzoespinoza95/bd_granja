window.PatosApp = window.PatosApp || {};

(function (ns) {
  'use strict';

  ns.modalRacion = {
    abrirModalRacion() {
      const sim = this.calcularSimulacion();
      const body = document.getElementById('bodyRacion');
      if (!body) {
        return;
      }

      const filas = sim.diasDetalle.map(d => {
        let rowClass = '';
        if (d.esCierreSem) {
          rowClass = 'row-cierre-sem';
        } else if (d.esTransicion) {
          rowClass = 'row-transicion';
        }

        let badgeHtml = '';
        if (d.esCierreSem) {
          badgeHtml = `<span class="badge font-mono ms-1" style="background:var(--cp-yellow); color:#000; font-size:0.62rem;">SEM ${d.semanaNum}</span>`;
        }
        if (d.badgeEspecial) {
          badgeHtml += `<span class="badge font-mono ms-1" style="background:var(--cp-purple); color:#fff; font-size:0.62rem;">${d.badgeEspecial}</span>`;
        }

        const turnoTexto = d.dia <= 21
          ? `${d.tomas}× ${ns.fmtNum(d.kgPorTurno, 2)} kg`
          : `2× ${ns.fmtNum(d.kgPorTurno, 2)} kg`;

        return `
          <tr class="${rowClass}">
            <td class="font-mono">
              <div>
                <strong class="text-white">${d.diaCode}</strong>
                <strong style="color:${d.etapaColor};">${d.etapaSigla}</strong>
                ${badgeHtml}
              </div>
              <div style="font-size:0.68rem; color:var(--cp-yellow);">${d.fechaCorto}</div>
              <div class="text-secondary" style="font-size:0.63rem;">${ns.fmtNum(d.consumoAveG, 1)}g/pato · ${ns.fmtInt(d.pesoAveG)}g</div>
            </td>
            <td class="text-end font-mono">
              <div class="fw-bold text-white">${ns.fmtNum(d.kgDia, 2)} kg</div>
              <div style="font-size:0.66rem; color:var(--cp-yellow);">${turnoTexto}</div>
            </td>
            <td class="text-end font-mono">
              <div class="fw-bold" style="color:var(--cp-cyan);">${ns.fmtNum(d.aguaBebidaL, 1)} L</div>
              <div class="text-secondary" style="font-size:0.64rem;">(${ns.fmtNum(d.aguaConLavadoL, 1)}L c/lav)</div>
            </td>
          </tr>
        `;
      }).join('');

      const filasSemanas = sim.semanas.map(s => `
        <tr>
          <td class="font-mono">
            <div class="fw-bold" style="color:var(--cp-yellow);">SEMANA ${s.semana} (D${String(s.d1).padStart(2, '0')}-D${String(s.d2).padStart(2, '0')})</div>
            <div class="text-secondary" style="font-size:0.64rem;">${s.rangoFechas}</div>
          </td>
          <td class="text-end font-mono">
            <div class="text-white fw-bold">${ns.fmtNum(s.kgSemana, 1)} kg</div>
            <div class="text-secondary" style="font-size:0.64rem;">Acum: ${ns.fmtNum(s.kgAcumulado, 1)} kg</div>
          </td>
          <td class="text-end font-mono">
            <div class="text-info fw-bold">${ns.fmtInt(s.pesoEsperadoG)} g</div>
            <div class="text-secondary" style="font-size:0.64rem;">${ns.fmtNum(s.aguaLavSemana, 0)} L agua</div>
          </td>
        </tr>
      `).join('');

      body.innerHTML = `
        <div class="d-flex gap-2 mb-2 font-mono" style="font-size:0.66rem;">
          <div class="flex-fill p-2" style="background:rgba(252,238,9,0.12); border-left:3px solid var(--cp-yellow);">
            <strong style="color:var(--cp-yellow);">AMARILLO:</strong> Cierre semana (pesaje)
          </div>
          <div class="flex-fill p-2" style="background:rgba(200,100,255,0.14); border-left:3px solid var(--cp-purple);">
            <strong style="color:var(--cp-purple);">MORADO:</strong> Cambio fase / Desparasit.
          </div>
        </div>

        <div class="bloque-info mb-2" style="border-left:3px solid var(--cp-green);">
          <div class="font-mono" style="font-size:0.7rem; color:var(--cp-text);">
            <i class="bi bi-info-circle-fill text-success"></i>
            <strong>Sem 1-3:</strong> 3-4 tomas/día en bandejas.
            <strong>Desde Día 22 (${ns.formatearFechaDiaCorto(sim.fechaInicio, 22)}):</strong> 50% (6:00 a.m.) / 50% (5:00 p.m.) en tolvas.
          </div>
        </div>

        <div class="table-responsive mb-3">
          <table class="table table-sm table-cyber align-middle">
            <thead>
              <tr>
                <th>DÍA / FECHA / FASE</th>
                <th class="text-end">ALIMENTO / TURNO</th>
                <th class="text-end">AGUA (3L/KG)</th>
              </tr>
            </thead>
            <tbody>${filas}</tbody>
          </table>
        </div>

        <div class="bloque-info mb-1">
          <div class="font-mono fw-bold small mb-2" style="color:var(--cp-yellow);">
            <i class="bi bi-calendar-check"></i> CIERRES SEMANALES Y PESO META (10 SEMANAS)
          </div>
          <div class="table-responsive">
            <table class="table table-sm table-cyber">
              <thead>
                <tr>
                  <th>Semana / Rango Fechas</th>
                  <th class="text-end">Alimento</th>
                  <th class="text-end">Peso / Agua</th>
                </tr>
              </thead>
              <tbody>${filasSemanas}</tbody>
            </table>
          </div>
        </div>
      `;

      this.abrirModal('modalRacion');
    }
  };
})(window.PatosApp);
