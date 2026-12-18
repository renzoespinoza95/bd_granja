window.PatosApp = window.PatosApp || {};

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
      const bandejas = Math.max(1, Math.ceil(aves / 25));
      const bebederosBaby = Math.max(1, Math.ceil(aves / 25));
      const tolvasAdulto = Math.max(1, Math.ceil(aves / 25));
      const campanasAgua = Math.max(1, Math.ceil(aves / 30));
      const criadoras = Math.max(1, Math.ceil(aves / 250));
      const areaM2 = Math.max(4, Math.round(aves / 3.6));

      const diaFinCria = Math.min(21, sim.diasObj);
      const diaInicioEng = Math.min(22, sim.diasObj);
      const diaFinCalor = Math.min(15, sim.diasObj);

      body.innerHTML = `
        <div class="bloque-info">
          <div class="font-mono fw-bold small mb-1" style="color:var(--cp-purple);">
            <i class="bi bi-grid-3x3-gap"></i> EQUIPOS MÍNIMOS PARA ${ns.fmtInt(aves)} PATOS MUSCOVY
          </div>
          <div class="font-mono text-secondary" style="font-size:0.68rem;">
            Densidad cierre (3.5-4 patos/m²): <strong class="text-white">${areaM2} m²</strong> · Inicio: <strong style="color:var(--cp-yellow);">${sim.fechaInicioCorto}</strong>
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
                  <div class="fw-bold text-white">Bandejas Borde Bajo</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Sem 1-3 (D1-${diaFinCria}) · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, diaFinCria)}</span></div>
                </td>
                <td class="text-end fw-bold text-info">${bandejas} und</td>
                <td class="text-end text-secondary">1 / 25-30 patos</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Bebedero 4L Canaleta Ancha</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Sumergir pico (sin niples solos) · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, diaFinCria)}</span></div>
                </td>
                <td class="text-end fw-bold text-info">${bebederosBaby} und</td>
                <td class="text-end text-secondary">1 / 25-30 patos</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Tolvas Colgantes 15 kg</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Desde Día ${diaInicioEng} al pecho · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, diaInicioEng, sim.diasObj)}</span></div>
                </td>
                <td class="text-end fw-bold" style="color:var(--cp-yellow);">${tolvasAdulto} und</td>
                <td class="text-end text-secondary">1 / 25 patos</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Campanas Hondas con Rejilla</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Sobre tarima drenaje (evitar baño) · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, diaInicioEng, sim.diasObj)}</span></div>
                </td>
                <td class="text-end fw-bold" style="color:var(--cp-yellow);">${campanasAgua} und</td>
                <td class="text-end text-secondary">1 / 30-35 patos</td>
              </tr>
              <tr>
                <td>
                  <div class="fw-bold text-white">Campana Criadora a Gas</div>
                  <div class="text-secondary" style="font-size:0.64rem;">Días 1-${diaFinCalor} · <span style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, diaFinCalor)}</span></div>
                </td>
                <td class="text-end fw-bold text-white">${criadoras} und</td>
                <td class="text-end text-secondary">1 / 250 patitos</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="bloque-info mb-0" style="border-color:rgba(200,100,255,0.4);">
          <div class="font-mono fw-bold small mb-1" style="color:var(--cp-cyan);">
            DOSIS POR TOLVA EN TURNO PUNTA (DÍA ${sim.diasObj} · ${sim.fechaFinCorto})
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
          d2: 4,
          titulo: 'Recepción: Complejo B (Niacina) + Electrolitos',
          detalle: 'Fundamental los primeros 4 días para hidratación y desarrollo óseo/patas fuertes (evita cojera o perosis por crecimiento rápido).',
          aguaRef: getAguaDia(2),
          color: 'var(--cp-cyan)'
        },
        {
          d1: 14,
          d2: 21,
          titulo: 'Vacuna Hepatitis Viral / Cólera Aviar (Zonas Endémicas)',
          detalle: 'Muscovy es resistente a Newcastle/Gumboro. Aplicar solo si hay riesgo local (subcutánea o en agua declorada con 2.5 g leche descremada/L).',
          aguaRef: getAguaDia(17),
          color: 'var(--cp-purple)'
        },
        {
          d1: 22,
          d2: 24,
          titulo: 'Vitaminas Anti-Estrés (Cambio a Pato Crecimiento)',
          detalle: 'Complejo B + Vitamina C durante 3 días al pasar de migaja a peletizado para evitar estrés y picaje de plumas.',
          aguaRef: getAguaDia(23),
          color: 'var(--cp-green)'
        },
        {
          d1: 28,
          d2: 28,
          titulo: '1ra Desparasitación Interna (Semana 4)',
          detalle: 'Piperazina o Levamisol aviar en agua de bebida (previa sed controlada de 1.5 horas). Obligatorio en piso de tierra o cama húmeda.',
          aguaRef: getAguaDia(28),
          color: 'var(--cp-magenta)'
        },
        {
          d1: 49,
          d2: 49,
          titulo: 'Refuerzo Desparasitación Interna (Semana 7)',
          detalle: 'Segunda dosis antiparasitaria en agua antes de entrar a la fase final de acabado.',
          aguaRef: getAguaDia(49),
          color: 'var(--cp-magenta)'
        },
        {
          d1: 50,
          d2: 52,
          titulo: 'Vitaminas + Electrolitos (Cambio a Pato Engorde)',
          detalle: '3 días de refuerzo vitamínico. En horas de calor (11 am - 4 pm) añadir Vitamina C o bicarbonato (1-2 g/L).',
          aguaRef: getAguaDia(51),
          color: 'var(--cp-orange)'
        }
      ];

      const cardsHtml = hitos.map(h => {
        const rangoLabel = h.d1 === h.d2 ? `Día ${h.d1}` : `Días ${h.d1}-${h.d2}`;
        const fechaLabel = ns.formatearRangoDiasCorto(f, h.d1, h.d2);
        const aguaTomaL = Math.max(1.5, h.aguaRef * 0.35);

        return `
          <div class="bloque-info mb-2" style="border-left:3px solid ${h.color};">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <span class="font-mono fw-bold" style="font-size:0.74rem; color:${h.color};">${rangoLabel}</span>
              <span class="font-mono fw-bold text-end" style="font-size:0.72rem; color:var(--cp-yellow);">${fechaLabel}</span>
            </div>
            <div class="fw-bold small text-white mb-1">${h.titulo}</div>
            <div class="font-mono text-secondary" style="font-size:0.68rem;">${h.detalle}</div>
            <div class="font-mono mt-1 pt-1" style="border-top:1px dashed rgba(255,255,255,0.12); font-size:0.65rem; color:var(--cp-cyan);">
              Agua día: ${ns.fmtNum(h.aguaRef, 1)} L · Toma medicada (35%): <strong>${ns.fmtNum(aguaTomaL, 1)} L</strong>
            </div>
          </div>
        `;
      }).join('');

      body.innerHTML = `
        <div class="bloque-info mb-2">
          <div class="font-mono text-secondary" style="font-size:0.68rem;">
            Plan sanitario Muscovy calculado desde <strong class="text-white">D01 (${sim.fechaInicioCorto})</strong> para <strong class="text-info">${ns.fmtInt(sim.avesIniciales)} patos</strong>:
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
            <i class="bi bi-clock"></i> HORARIO DIARIO DE ALIMENTO, AGUA Y CAMA
          </div>
          <div class="table-responsive">
            <table class="table table-sm table-cyber">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Actividad Operativa en Galpón</th>
                </tr>
              </thead>
              <tbody class="font-mono">
                <tr>
                  <td style="color:var(--cp-yellow);" class="fw-bold">06:00 a.m.</td>
                  <td>Lavado profundo de bebederos (sacar fango de comida), agua limpia + <strong>50% alimento</strong> (desde D22 · ${ns.formatearFechaDiaCorto(f, 22)}).</td>
                </tr>
                <tr>
                  <td class="text-info fw-bold">08:00 a.m.</td>
                  <td>Retiro con pala de franja húmeda alrededor del agua + capa de viruta seca/cal agrícola (desde D15 · ${ns.formatearFechaDiaCorto(f, 15)}).</td>
                </tr>
                <tr>
                  <td class="text-white fw-bold">09:00 a.m.</td>
                  <td>Cada 2 días (desde D21 · ${ns.formatearFechaDiaCorto(f, 21)}): volteo y rastrillado general de cama para evitar amoníaco.</td>
                </tr>
                <tr>
                  <td class="text-info fw-bold">12:30 p.m.</td>
                  <td><strong>2do lavado</strong> y recambio total de agua fresca (el pato enjuaga pico y fosas nasales).</td>
                </tr>
                <tr>
                  <td style="color:var(--cp-yellow);" class="fw-bold">05:00 p.m.</td>
                  <td><strong>3er recambio</strong> de agua limpia + entrega del <strong>50% restante</strong> de alimento.</td>
                </tr>
                <tr>
                  <td class="text-white fw-bold">09:30 p.m.</td>
                  <td>Apagar luces (Sem 3-10: 6-8 h oscuridad continua hasta 4:30 a.m. para evitar nerviosismo y picaje).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="bloque-info mb-2">
          <div class="font-mono fw-bold small mb-2" style="color:var(--cp-yellow);">
            <i class="bi bi-wind"></i> CORTINAS, TEMPERATURA Y LUZ POR ETAPA
          </div>
          <div class="table-responsive">
            <table class="table table-sm table-cyber">
              <thead>
                <tr>
                  <th>Etapa / Fechas</th>
                  <th class="text-end">Meta / Cortinas</th>
                  <th class="text-end">Luz</th>
                </tr>
              </thead>
              <tbody class="font-mono">
                <tr>
                  <td>
                    <div class="fw-bold text-white">Semanas 1-2 (D1-D14)</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 1, 14)}</div>
                  </td>
                  <td class="text-end text-info">29-32 °C · Rendija 20cm (11am-3pm)</td>
                  <td class="text-end text-white">22-23h luz</td>
                </tr>
                <tr>
                  <td>
                    <div class="fw-bold text-white">Semana 3 (D15-D21)</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 15, 21)}</div>
                  </td>
                  <td class="text-end text-info">24-26 °C · Mitad (8:30am-4:30pm)</td>
                  <td class="text-end text-white">16-18h luz</td>
                </tr>
                <tr>
                  <td>
                    <div class="fw-bold text-white">Semanas 4-10 (D22-${sim.diasObj})</div>
                    <div style="font-size:0.65rem; color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, 22, sim.diasObj)}</div>
                  </td>
                  <td class="text-end text-info">18-23 °C · Abierto 40-50% noche</td>
                  <td class="text-end text-white">16-18h luz</td>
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
            Saca programada: <strong class="text-white">D${String(sim.diasObj).padStart(2, '0')} (${sim.fechaFinCorto})</strong>.<br>
            • <strong>Día +1 (${ns.formatearFechaDiaCorto(f, sim.diasObj + 1)}):</strong> Retiro total de cama/estiércol en sacos.<br>
            • <strong>Día +2 (${ns.formatearFechaDiaCorto(f, sim.diasObj + 2)}):</strong> Lavado detergente agrícola (jabón neutro en mallas).<br>
            • <strong>Día +3 (${ns.formatearFechaDiaCorto(f, sim.diasObj + 3)}):</strong> Desinfección piso lejía 4-5% + amonio cuaternario.<br>
            • <strong>Reposo:</strong> Secado al sol, encalado y cama nueva 8-10 cm hasta <strong style="color:var(--cp-yellow);">${ns.formatearRangoDiasCorto(f, sim.diasObj + 4, sim.diasObj + 12)}</strong>.
          </div>
        </div>
      `;

      this.abrirModal('modalHorarios');
    }
  };
})(window.PatosApp);
