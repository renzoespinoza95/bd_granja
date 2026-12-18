/* =========================================================
   05_anotar.js
   Herramientas de anotación con botón flotante (lado izquierdo)
   Tres botones siempre visibles, de arriba hacia abajo:
     1) X         -> borra todo, quita la zona y apaga las herramientas
                     (la página vuelve a la normalidad)
     2) Lápiz     -> dibujar sobre la página
     3) Cuadrado  -> marcar una zona: queda resaltada con el resto oscurecido
                     y una X en su esquina para quitarla
   Todo (CSS + HTML + lógica) vive en este archivo.
   Atajos: Alt+D lápiz | Alt+C borrar | Alt+S guardar dibujo PNG | Esc cancelar
   Solo para desarrollo: quitar antes de subir a producción.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Configuración ---------- */
  const GROSOR = 17.5;               // 5 px originales x 3.5
  const COLOR = '#e60000';
  const OSCURIDAD = 0.7;             // opacidad del overlay fuera de la zona (antes 0.35)

  /* ---------- Estilos inyectados ---------- */
  const css = `
    .nep-anot-fab {
      position: fixed;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);   /* centrado vertical */
      z-index: 100000;
      display: flex;
      flex-direction: column;           /* el primero del HTML queda arriba */
      align-items: center;
      gap: 10px;
      font-family: system-ui, sans-serif;
    }
    .nep-anot-btn {
      position: relative;
      width: 48px;
      height: 48px;
      border: 0;
      border-radius: 50%;
      background: #2d2f3e;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 0, 0, .3);
      transition: transform .2s, background .2s, opacity .2s;
      padding: 0;
    }
    .nep-anot-btn:hover { transform: scale(1.08); }
    .nep-anot-btn svg { width: 22px; height: 22px; fill: currentColor; pointer-events: none; }

    .nep-anot-sub { width: 46px; height: 46px; }
    .nep-anot-sub.is-active { background: #f4b63d; color: #2d2f3e; }
    .nep-anot-cancel { background: #8a1c1c; }

    /* Etiquetas al pasar el mouse */
    .nep-anot-btn[data-tip]::after {
      content: attr(data-tip);
      position: absolute;
      left: 110%;
      white-space: nowrap;
      background: #2d2f3e;
      color: #fff;
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 4px;
      opacity: 0;
      pointer-events: none;
      transition: opacity .15s;
    }
    .nep-anot-btn[data-tip]:hover::after { opacity: 1; }

    /* Capa que recibe el arrastre para marcar la zona */
    .nep-anot-select {
      position: fixed;
      inset: 0;
      z-index: 99999;
      cursor: crosshair;
      touch-action: none;
      background: rgba(0, 0, 0, ${OSCURIDAD * 0.35});
    }
    /* Zona marcada: el box-shadow gigante oscurece todo lo que queda fuera */
    .nep-anot-rect {
      position: fixed;
      z-index: 99999;
      border: 2px dashed #e60000;
      background: rgba(255, 255, 255, .06);
      box-shadow: 0 0 0 9999px rgba(0, 0, 0, ${OSCURIDAD});
      pointer-events: none;     /* la página sigue usable debajo */
      display: none;
    }
    .nep-anot-rect-x {
      position: absolute;
      top: -13px;
      right: -13px;
      width: 26px;
      height: 26px;
      border: 2px solid #fff;
      border-radius: 50%;
      background: #e60000;
      color: #fff;
      padding: 0;
      display: none;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      pointer-events: auto;
      box-shadow: 0 2px 8px rgba(0, 0, 0, .45);
    }
    .nep-anot-rect-x:hover { background: #b80000; }
    .nep-anot-rect-x svg { width: 14px; height: 14px; fill: currentColor; pointer-events: none; }
    .nep-anot-rect.is-final .nep-anot-rect-x { display: flex; }
    /* Si la zona toca el borde de la pantalla, la X pasa al interior */
    .nep-anot-rect.is-inside .nep-anot-rect-x { top: 4px; right: 4px; }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Íconos SVG ---------- */
  const ICON_LAPIZ = '<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
  const ICON_CUADRADO = '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4zm2 2v12h12V6H6z"/></svg>';
  const ICON_X = '<svg viewBox="0 0 24 24"><path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z"/></svg>';

  /* ---------- HTML de los botones ---------- */
  // Orden de arriba hacia abajo: X, lápiz, cuadrado
  const fab = document.createElement('div');
  fab.className = 'nep-anot-fab';
  fab.innerHTML = `
    <button type="button" class="nep-anot-btn nep-anot-sub nep-anot-cancel" data-tip="Borrar y salir" aria-label="Borrar y salir">${ICON_X}</button>
    <button type="button" class="nep-anot-btn nep-anot-sub nep-anot-pen" data-tip="Dibujar" aria-label="Dibujar">${ICON_LAPIZ}</button>
    <button type="button" class="nep-anot-btn nep-anot-sub nep-anot-square" data-tip="Marcar zona" aria-label="Marcar zona">${ICON_CUADRADO}</button>
  `;
  document.body.appendChild(fab);

  const btnPen = fab.querySelector('.nep-anot-pen');
  const btnSquare = fab.querySelector('.nep-anot-square');
  const btnCancel = fab.querySelector('.nep-anot-cancel');

  /* ---------- Canvas de dibujo ---------- */
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  let activo = false;
  let dibujando = false;

  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    zIndex: '99998',
    pointerEvents: 'none',      // deja pasar los clics cuando está apagado
    cursor: 'crosshair'
  });
  document.body.appendChild(canvas);

  function ajustar() {
    // Conserva lo dibujado al redimensionar
    let copia = null;
    if (canvas.width && canvas.height) {
      copia = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    if (copia) ctx.putImageData(copia, 0, 0);
    ctx.lineWidth = GROSOR;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = COLOR;
  }
  ajustar();
  window.addEventListener('resize', ajustar);

  function pos(e) {
    const t = e.touches ? e.touches[0] : e;
    return { x: t.clientX, y: t.clientY };
  }
  function inicio(e) {
    if (!activo) return;
    dibujando = true;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 0.01, p.y + 0.01);   // permite dibujar un punto con un clic
    ctx.stroke();
    e.preventDefault();
  }
  function mover(e) {
    if (!activo || !dibujando) return;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    e.preventDefault();
  }
  function fin() { dibujando = false; }

  canvas.addEventListener('mousedown', inicio);
  canvas.addEventListener('mousemove', mover);
  window.addEventListener('mouseup', fin);
  canvas.addEventListener('touchstart', inicio, { passive: false });
  canvas.addEventListener('touchmove', mover, { passive: false });
  canvas.addEventListener('touchend', fin);

  /* ---------- Acciones de dibujo ---------- */
  function setDibujo(valor) {
    if (valor) setSeleccion(false);   // lápiz y marcado de zona son excluyentes
    activo = valor;
    canvas.style.pointerEvents = activo ? 'auto' : 'none';
    btnPen.classList.toggle('is-active', activo);
    if (!activo) dibujando = false;
  }
  function borrar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  function guardar() {
    const a = document.createElement('a');
    a.download = 'anotaciones.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  }
  // X: borrar todo + apagar herramientas + quitar zona -> la página vuelve a la normalidad
  function cancelarTodo() {
    borrar();
    setDibujo(false);
    setSeleccion(false);
    quitarZona();
  }

  /* ---------- Marcado de zona (cuadrado) ---------- */
  let capaSel = null;       // capa que recibe el arrastre
  let rectSel = null;       // rectángulo punteado
  let seleccionando = false;
  let zonaFinal = false;    // true cuando la zona ya quedó marcada

  function quitarZona() {
    if (rectSel) rectSel.remove();
    rectSel = null;
    zonaFinal = false;
  }

  function setSeleccion(valor) {
    if (valor === seleccionando) return;
    seleccionando = valor;
    btnSquare.classList.toggle('is-active', valor);

    if (!valor) {
      if (capaSel) capaSel.remove();
      capaSel = null;
      // Si se cancela a mitad de arrastre, no queda nada a medias
      if (!zonaFinal) quitarZona();
      return;
    }

    setDibujo(false);
    quitarZona();     // una nueva selección reemplaza a la anterior

    capaSel = document.createElement('div');
    capaSel.className = 'nep-anot-select';
    rectSel = document.createElement('div');
    rectSel.className = 'nep-anot-rect';
    rectSel.innerHTML = `<button type="button" class="nep-anot-rect-x" aria-label="Quitar selección">${ICON_X}</button>`;
    rectSel.querySelector('.nep-anot-rect-x').addEventListener('click', quitarZona);
    document.body.appendChild(capaSel);
    document.body.appendChild(rectSel);

    let x0 = 0, y0 = 0, arrastrando = false;

    function caja(x1, y1) {
      return {
        left: Math.min(x0, x1),
        top: Math.min(y0, y1),
        width: Math.abs(x1 - x0),
        height: Math.abs(y1 - y0)
      };
    }
    capaSel.addEventListener('pointerdown', (e) => {
      arrastrando = true;
      x0 = e.clientX;
      y0 = e.clientY;
      capaSel.setPointerCapture(e.pointerId);
      Object.assign(rectSel.style, { display: 'block', left: x0 + 'px', top: y0 + 'px', width: '0px', height: '0px' });
      e.preventDefault();
    });
    capaSel.addEventListener('pointermove', (e) => {
      if (!arrastrando) return;
      const b = caja(e.clientX, e.clientY);
      Object.assign(rectSel.style, {
        left: b.left + 'px', top: b.top + 'px',
        width: b.width + 'px', height: b.height + 'px'
      });
    });
    capaSel.addEventListener('pointerup', (e) => {
      if (!arrastrando) return;
      arrastrando = false;
      const b = caja(e.clientX, e.clientY);
      if (b.width < 10 || b.height < 10) {   // selección demasiado pequeña: se descarta
        setSeleccion(false);
        return;
      }
      // Dejar la zona marcada, con su X, y cerrar la capa de arrastre
      zonaFinal = true;
      rectSel.classList.add('is-final');
      rectSel.classList.toggle('is-inside',
        b.top < 16 || b.left + b.width > window.innerWidth - 16);
      setSeleccion(false);
    });
  }

  /* ---------- Eventos de botones ---------- */
  btnPen.addEventListener('click', () => setDibujo(!activo));
  btnSquare.addEventListener('click', () => setSeleccion(!seleccionando));
  btnCancel.addEventListener('click', cancelarTodo);

  /* ---------- Atajos de teclado ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (seleccionando) setSeleccion(false);
      else quitarZona();
      return;
    }
    if (!e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'd') {
      setDibujo(!activo);
    }
    if (k === 'c') borrar();
    if (k === 's') guardar();
  });
})();
