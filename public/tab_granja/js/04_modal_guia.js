window.GranjaApp = window.GranjaApp || {};

(function (ns) {
  'use strict';

  ns.modalGuia = {
    abrirModalEquipos() {
      const sim = this.calcularSimulacion();
      const body = document.getElementById('bodyEquipos');
      if (!body) {
        return;
      }

      const aves = sim.avesIniciales;
      const f = sim.fechaInicio;
      const bandejas = Math.max(1, Math.ceil(aves / 50));
      const bebederosBaby = Math.max(1, Math.ceil(aves / 50));
      const tolvasAdulto = Math.max(1, Math.ceil(aves / 35));
      const bebederosAdulto = Math.max(1, Math.ceil(aves / 50));
      const campanas = Math.max(1, Math.ceil(aves / 500));
      const areaM2 = Math.max(4, Math.ceil(aves / 10));

      const diaInicioAdulto = Math.min(8, sim.diasObj);
      const diaFinCriadora = Math.min(14, sim.diasObj);

      body.innerHTML = `
        <div class="bloque-info">
          <div class="font-mono fw-bold small mb-1" style="color:var(--cp-purple);">
            <i class="bi bi-grid-3x3-gap"></i> DIMENSIONAMIENTO PARA ${ns.fmtInt(aves)} AVES
          </div>
          <div class="font-mono text-secondary" style="font-size:0.68rem;">
            Área recomendada galpón (10 aves/m²): <strong class="text-white">${areaM2} m²</strong> · Inicio ciclo: <strong style="color:var(--cp-yellow);">${sim.fechaInicioCorto}</strong>
          </div>
        </div>

        <div class="table-responsive mb-3">
          <table class="table table-sm table-cyber">
            <thead>
              <tr>
                <th>Equipo / Etapa</th>
                <th class="text-end">Cantidad</th>
                <th class="text-end">Ratio</th>
              </tr>
            </thead>
            <tbody class="font-mono">
              <tr>
                <td>
                  <div class="fw-bold text-white">Bandejas de Recepción</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Días 1-7 · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, Math.min(7, sim.diasObj))}</span></div>
                </td>
                <td class="text-end fw-bold text-info">${bandejas} und</td>
                <td class="text-end text-secondary">1 / 50 aves</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Bebederos Vitrinero / 4L</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Días 1-7 · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, Math.min(7, sim.diasObj))}</span></div>
                </td>
                <td class="text-end fw-bold text-info">${bebederosBaby} und</td>
                <td class="text-end text-secondary">1 / 50 aves</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Comederos Tolva 12 kg</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Desde Día ${diaInicioAdulto} · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, diaInicioAdulto, sim.diasObj)}</span></div>
                </td>
                <td class="text-end fw-bold" style="color:var(--cp-yellow);">${tolvasAdulto} und</td>
                <td class="text-end text-secondary">1 / 35 aves</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Bebederos Campana Automáticos</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Desde Día ${diaInicioAdulto} · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, diaInicioAdulto, sim.diasObj)}</span></div>
                </td>
                <td class="text-end fw-bold" style="color:var(--cp-yellow);">${bebederosAdulto} und</td>
                <td class="text-end text-secondary">1 / 50 aves</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Campana Criadora a Gas</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Días 1-${diaFinCriadora} · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, diaFinCriadora)}</span></div>
                </td>
                <td class="text-end fw-bold text-white">${campanas} und</td>
                <td class="text-end text-secondary">1 / 500 aves</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="bloque-info mb-0" style="border-color:rgba(200,100,255,0.4);">
          <div class="font-mono fw-bold small mb-1" style="color:var(--cp-cyan);">
            DOSIS POR COMEDERO EN TURNO PUNTA (DÍA ${sim.diasObj} · ${sim.fechaFinCorto})
          </div>
          <div class="font-mono text-secondary" style="font-size:0.7rem;">
            Ración turno (50%): <strong class="text-white">${ns.fmtNum((sim.diasDetalle[sim.diasDetalle.length - 1]?.kgPorTurno || 0), 2)} kg</strong> ÷ ${tolvasAdulto} tolvas =
            <strong style="color:var(--cp-yellow);">${ns.fmtNum(((sim.diasDetalle[sim.diasDetalle.length - 1]?.kgPorTurno || 0) / tolvasAdulto), 2)} kg / tolva</strong>
          </div>
        </div>
      `;

      this.abrirModal('modalEquipos');
    },

    abrirModalSanidad() {
      const sim = this.calcularSimulacion();
      const body = document.getElementById('bodySanidad');
      if (!body) {
        return;
      }

      const f = sim.fechaInicio;
      const getAguaDia = (diaNum) => {
        const idx = Math.min(sim.diasDetalle.length - 1, Math.max(0, diaNum - 1));
        return sim.diasDetalle[idx] ? sim.diasDetalle[idx].aguaBebidaL : 0;
      };

      const hitos = [
        {
          d1: 1,
          d2: 3,
          titulo: 'Recepción: Electrolitos + Vitaminas AD3E',
          detalle: '1 g/L en agua fresca (sin cloro) durante las primeras 72 horas para reducir estrés de transporte.',
          aguaRef: getAguaDia(2),
          color: 'var(--cp-cyan)'
        },
        {
          d1: 7,
          d2: 7,
          titulo: '1ra Vacuna: Newcastle (Cepa LaSota) + Bronquitis',
          detalle: 'Vía ocular (1 gota/ave) o agua de bebida. Cortar agua 2 horas antes; declorar con 2.5 g leche descremada por litro.',
          aguaRef: getAguaDia(7),
          color: 'var(--cp-magenta)'
        },
        {
          d1: 8,
          d2: 10,
          titulo: 'Refuerzo Vitamínico Post-Vacuna',
          detalle: 'Complejo B + Aminoácidos (1 ml/L) en turno de la mañana tras el cambio a alimento Inicio.',
          aguaRef: getAguaDia(9),
          color: 'var(--cp-green)'
        },
        {
          d1: 14,
          d2: 14,
          titulo: 'Vacuna Gumboro (Cepas Intermedias)',
          detalle: 'Aplicar en agua declorada (100% consumo en máximo 90 min). Usar leche descremada 2.5 g/L como estabilizador.',
          aguaRef: getAguaDia(14),
          color: 'var(--cp-magenta)'
        },
        {
          d1: 18,
          d2: 18,
          titulo: 'Refuerzo 2da Dosis Newcastle',
          detalle: 'Repetición vía agua de bebida en zonas de alta densidad avícola (Lima Norte / Carabayllo).',
          aguaRef: getAguaDia(18),
          color: 'var(--cp-orange)'
        },
        {
          d1: 22,
          d2: 24,
          titulo: 'Hepatoprotector + Vitamina C (Cambio a Engorde)',
          detalle: '1 ml/L en agua de la mañana durante 3 días para proteger hígado y evitar estrés calórico.',
          aguaRef: getAguaDia(23),
          color: 'var(--cp-yellow)'
        }
      ];

      const cardsHtml = hitos.map(h => {
        const rangoLabel = h.d1 === h.d2 ? `Día ${h.d1}` : `Días ${h.d1}-${h.d2}`;
        const fechaLabel = ns.formatearRangoDiasCorto(f, h.d1, h.d2);
        const aguaVacunaL = Math.max(2, h.aguaRef * 0.30);
        const lecheG = aguaVacunaL * 2.5;

        return `
          <div class="bloque-info mb-2" style="border-left:3px solid ${h.color};">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <span class="font-mono fw-bold" style="font-size:0.74rem; color:${h.color};">${rangoLabel}</span>
              <span class="font-mono fw-bold text-end" style="font-size:0.72rem; color:var(--cp-yellow);">${fechaLabel}</span>
            </div>
            <div class="fw-bold small text-white mb-1">${h.titulo}</div>
            <div class="font-mono text-secondary" style="font-size:0.68rem;">${h.detalle}</div>
            <div class="font-mono mt-1 pt-1" style="border-top:1px dashed rgba(255,255,255,0.12); font-size:0.65rem; color:var(--cp-cyan);">
              Agua ref/día: ${ns.fmtNum(h.aguaRef, 1)} L · Toma vacuna (30%): <strong>${ns.fmtNum(aguaVacunaL, 1)} L</strong> (${ns.fmtNum(lecheG, 0)} g leche desc.)
            </div>
          </div>
        `;
      }).join('');

      body.innerHTML = `
        <div class="bloque-info mb-2">
          <div class="font-mono text-secondary" style="font-size:0.68rem;">
            Calendario sanitario calculado desde <strong class="text-white">D01 (${sim.fechaInicioCorto})</strong> para <strong class="text-info">${ns.fmtInt(sim.avesIniciales)} aves</strong>:
          </div>
        </div>
        ${cardsHtml}
      `;

      this.abrirModal('modalSanidad');
    },

    abrirModalHorarios() {
      const sim = this.calcularSimulacion();
      const body = document.getElementById('bodyHorarios');
      if (!body) {
        return;
      }

      const f = sim.fechaInicio;

      body.innerHTML = `
        <div class="bloque-info mb-2" style="border-left:3px solid var(--cp-blue);">
          <div class="font-mono fw-bold small mb-1" style="color:var(--cp-blue);">
            <i class="bi bi-clock"></i> RUTINA DIARIA EN GALPÓN
          </div>
          <div class="table-responsive">
            <table class="table table-sm table-cyber">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Actividad Operativa</th>
                </tr>
              </thead>
              <tbody class="font-mono">
                <tr>
                  <td class="text-info fw-bold">05:30 a.m.</td>
                  <td>Lavado y desinfección de bebederos + llenado con agua fresca declorada.</td>
                </tr>
                <tr>
                  <td style="color:var(--cp-yellow);" class="fw-bold">06:00 a.m.</td>
                  <td>1er turno de alimento (50% ración diaria desde D08 · ${ns.formatearFechaDiaCorto(f, 8)}).</td>
                </tr>
                <tr>
                  <td class="text-white fw-bold">09:30 a.m.</td>
                  <td>Apertura gradual de cortinas laterales según temperatura (objetivo 24-28 °C).</td>
                </tr>
                <tr>
                  <td class="text-white fw-bold">02:00 p.m.</td>
                  <td>Remoción de cama húmeda bajo bebederos + revisión de ventilación y mortalidad.</td>
                </tr>
                <tr>
                  <td style="color:var(--cp-yellow);" class="fw-bold">05:00 p.m.</td>
                  <td>2do turno de alimento (50% restante) + cierre parcial de cortinas al caer la tarde.</td>
                </tr>
                <tr>
                  <td class="text-info fw-bold">08:00 p.m.</td>
                  <td>Ronda nocturna: verificar distribución uniforme de aves y encendido de luz guía.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="bloque-info mb-2">
          <div class="font-mono fw-bold small mb-2" style="color:var(--cp-yellow);">
            <i class="bi bi-thermometer-half"></i> TEMPERATURA, CORTINAS Y LUZ POR ETAPA
          </div>
          <div class="table-responsive">
            <table class="table table-sm table-cyber">
              <thead>
                <tr>
                  <th>Etapa / Fechas</th>
                  <th class="text-end">Temp.</th>
                  <th class="text-end">Luz</th>
                </tr>
              </thead>
              <tbody class="font-mono">
                <tr>
                  <td>
                    <div class="fw-bold text-white">Semana 1 (Días 1-7)</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, 7)}</div>
                  </td>
                  <td class="text-end text-info">32 - 30 °C</td>
                  <td class="text-end text-white">23h luz / 1h osc</td>
                </tr>
                <tr>
                  <td>
                    <div class="fw-bold text-white">Semana 2 (Días 8-14)</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 8, 14)}</div>
                  </td>
                  <td class="text-end text-info">29 - 27 °C</td>
                  <td class="text-end text-white">20h luz / 4h osc</td>
                </tr>
                <tr>
                  <td>
                    <div class="fw-bold text-white">Semana 3 (Días 15-21)</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 15, 21)}</div>
                  </td>
                  <td class="text-end text-info">26 - 24 °C</td>
                  <td class="text-end text-white">18h luz / 6h osc</td>
                </tr>
                <tr>
                  <td>
                    <div class="fw-bold text-white">Engorde (Días 22-${sim.diasObj})</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 22, sim.diasObj)}</div>
                  </td>
                  <td class="text-end text-info">23 - 20 °C</td>
                  <td class="text-end text-white">18h luz / 6h osc</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="bloque-info mb-0" style="border-left:3px solid var(--cp-magenta);">
          <div class="font-mono fw-bold small mb-1" style="color:var(--cp-magenta);">
            <i class="bi bi-shield-exclamation"></i> POST-COSECHA Y VACÍO SANITARIO (10-14 DÍAS)
          </div>
          <div class="font-mono text-secondary" style="font-size:0.68rem;">
            Saca programada: <strong class="text-white">D${String(sim.diasObj).padStart(2, '0')} (${sim.fechaFinCorto})</strong>.
            Retirar gallinaza → lavado a presión con detergente → flameado de piso/mallas → desinfección con amonio cuaternario/cal → descanso mínimo hasta <strong style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, sim.diasObj + 1, sim.diasObj + 12)}</strong>.
          </div>
        </div>
      `;

      this.abrirModal('modalHorarios');
    }
  };
})(window.GranjaApp);
