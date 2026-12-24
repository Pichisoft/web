/* =====================================================================
   PICHISOFT FIESTAS
   Para una fiesta nueva: copiá un bloque de FIESTAS y cambiá los datos.
   Fechas: 'AAAA-MM-DDTHH:MM' (hora del dispositivo de quien visita).
   Para probar: pichisoft.cc/?fiesta=2026-12-25T10:00
   ===================================================================== */
(function () {
    'use strict';

    const FIESTAS = [
        {
            nombre: 'Navidad',
            desde: '2026-12-01T00:00',    // aparece la cinta
            objetivo: '2026-12-25T00:00', // fin de la cuenta regresiva
            hasta: '2026-12-26T00:00',    // desaparece para siempre
            textoCuenta: 'Faltan {tiempo} para Navidad',
            textoFiesta: '¡¡Feliz Navidad!!', // se ve desde "objetivo" hasta "hasta"
            tipo: 'arco',                 // 'arco' o 'recta'
            adorno: 'arbol',              // 'arbol' o 'ninguno'
            borde: '#e8c260',
            fondo: '#a3162a',
            texto: '#fff6dc'
        }
    ];

    /* ---------- De acá para abajo no hace falta tocar nada ---------- */
    const AJUSTE = { anchoMax: 520, arriba: 0 }; // px; "arriba" positivo la baja
    const FORMAS = {
        arco: { d: 'M42 262C140 40 460 40 558 262', x: [12.3, 87.7], y: 66.8 },
        recta: { d: 'M10 165L590 165', x: [9, 91], y: 49 }
    };

    const prueba = new URLSearchParams(location.search).get('fiesta');
    const salto = prueba && !isNaN(new Date(prueba)) ? new Date(prueba) - Date.now() : 0;
    const ahora = () => Date.now() + salto;
    const ms = f => new Date(f).getTime();

    const F = FIESTAS.find(f => ahora() >= ms(f.desde) && ahora() < ms(f.hasta));
    if (!F) return; // fuera de fecha: no se crea nada

    const forma = FORMAS[F.tipo] || FORMAS.arco;

    const css = document.createElement('style');
    css.textContent = `
@font-face { font-family: 'PsFiesta'; src: url('berkshire-swash.woff2') format('woff2'); font-display: swap; }
#ps-fiesta { position: absolute; z-index: 1; pointer-events: none; container-type: inline-size;
    user-select: none; -webkit-user-select: none; }
#ps-fiesta.en-linea { position: relative; z-index: 1; width: 100%; max-width: 520px; margin: 4px auto 10px; }
#ps-fiesta svg { display: block; width: 100%; height: auto; overflow: visible;
    filter: drop-shadow(0 8px 10px rgba(0,0,0,.45)); }
#ps-fiesta path { fill: none; }
#ps-fiesta text { font-family: 'PsFiesta', Georgia, serif; font-size: 30px; font-variant-numeric: tabular-nums; }
.psf-arbol { position: absolute; width: 8cqw; height: 11cqw; transform: translate(-50%, -50%);
    filter: drop-shadow(0 2px 3px rgba(0,0,0,.55)); }
.psf-arbol::before { content: ""; position: absolute; inset: 10% 0 14%;
    clip-path: polygon(50% 0, 76% 34%, 64% 34%, 88% 66%, 74% 66%, 100% 100%, 0 100%, 26% 66%, 12% 66%, 36% 34%, 24% 34%);
    background:
        radial-gradient(circle at 46% 32%, #ffd84d 0 7%, transparent 8%),
        radial-gradient(circle at 62% 56%, #ff4d5e 0 7%, transparent 8%),
        radial-gradient(circle at 34% 68%, #6fc3ff 0 7%, transparent 8%),
        radial-gradient(circle at 70% 85%, #ffd84d 0 7%, transparent 8%),
        radial-gradient(circle at 26% 88%, #ff8fa3 0 7%, transparent 8%),
        linear-gradient(#2fbf6b, #0f6b38); }
.psf-arbol::after { content: ""; position: absolute; left: 50%; top: -2%; width: 34%; aspect-ratio: 1;
    transform: translateX(-50%); background: #ffe27a;
    clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.psf-arbol i { position: absolute; left: 42%; bottom: 0; width: 16%; height: 15%; background: #6b4423; }
`;
    document.head.appendChild(css);

    const caja = document.createElement('div');
    caja.id = 'ps-fiesta';
    caja.setAttribute('role', 'img');
    caja.innerHTML = `
<svg viewBox="0 40 600 ${F.tipo === 'recta' ? 250 : 250}" aria-hidden="true">
  <path d="${forma.d}" stroke="${F.borde}" stroke-width="76"/>
  <path d="${forma.d}" stroke="${F.fondo}" stroke-width="64"/>
  <path d="${forma.d}" stroke="${F.borde}" stroke-width="52" opacity=".55"/>
  <path id="psf-guia" d="${forma.d}" stroke="${F.fondo}" stroke-width="49"/>
  <text text-anchor="middle" fill="${F.texto}" dy=".34em"><textPath href="#psf-guia" startOffset="50%"></textPath></text>
</svg>` + (F.adorno === 'arbol'
            ? forma.x.map(x => `<span class="psf-arbol" style="left:${x}%;top:${forma.y}%"><i></i></span>`).join('')
            : '');
    document.body.appendChild(caja);

    const texto = caja.querySelector('text');
    const linea = caja.querySelector('textPath');

    function mensaje() {
        const falta = Math.floor((ms(F.objetivo) - ahora()) / 1000);
        if (falta <= 0) return F.textoFiesta;
        const d = Math.floor(falta / 86400);
        const dos = n => String(n).padStart(2, '0');
        const reloj = dos(Math.floor(falta / 3600) % 24) + 'h ' + dos(Math.floor(falta / 60) % 60) + 'm ' + dos(falta % 60) + 's';
        return F.textoCuenta.replace('{tiempo}', (d ? d + (d === 1 ? ' día ' : ' días ') : '') + reloj);
    }

    const visibles = sel => [...document.querySelectorAll(sel)]
        .map(e => e.getBoundingClientRect()).filter(r => r.width && r.height);

    /* Lo que la cinta no debe tapar, en coordenadas de la página (lo fijo se toma sin scroll) */
    function obstaculos() {
        const lista = [];
        new Set([...document.body.children,
        ...document.querySelectorAll('#cuenta, #psc-btn, #pf-share-btn, #pichisoft-topbar, h1.titulo > *')]).forEach(e => {
            if (e === caja) return;
            const pos = getComputedStyle(e).position;
            const conocido = e.matches('#pichisoft-topbar, h1.titulo > *');
            if (!conocido && pos !== 'fixed' && pos !== 'absolute') return;
            const r = e.getBoundingClientRect();
            const y = pos === 'fixed' ? 0 : scrollY;
            if (!r.width || !r.height || (!conocido && r.width >= 400) || r.top + y > 450) return;
            lista.push({ left: r.left, right: r.right, top: r.top + y, bottom: r.bottom + y });
        });
        return lista.sort((a, b) => a.top - b.top);
    }

    /* A la derecha del contenido, en tamaño grande; si algo estorba, baja. En celular va bajo el título */
    function ubicar() {
        const titulo = document.querySelector('h1.titulo');
        if (!titulo) return;
        const prem = visibles('#pPremium')[0];
        const contenido = prem ? prem.right
            : Math.max(0, ...visibles('#dirClasico li > *').map(r => r.right));
        const min = contenido + 14;
        const libre = document.documentElement.clientWidth - min - 8;
        const enLinea = libre < 340;
        caja.classList.toggle('en-linea', enLinea);
        if (enLinea) {
            if (titulo.nextElementSibling !== caja) titulo.after(caja);
            caja.style.cssText = '';
            return;
        }
        if (caja.parentNode !== document.body) document.body.appendChild(caja);
        const ancho = Math.min(libre, AJUSTE.anchoMax);
        const izq = min + (libre - ancho) / 2;
        const alto = ancho * 250 / 600;
        let arriba = titulo.getBoundingClientRect().top + scrollY - 10;
        obstaculos().forEach(r => {
            const choca = r.right > izq && r.left < izq + ancho && r.bottom > arriba && r.top < arriba + alto;
            if (choca) arriba = r.bottom + 6;
        });
        caja.style.width = ancho + 'px';
        caja.style.left = (izq + scrollX) + 'px';
        caja.style.top = (arriba + AJUSTE.arriba) + 'px';
    }

    let reloj;
    function actualizar() {
        if (ahora() >= ms(F.hasta)) { // se terminó con la página abierta
            clearInterval(reloj);
            removeEventListener('resize', ubicar);
            caja.remove();
            return;
        }
        const m = mensaje();
        linea.textContent = m;
        caja.setAttribute('aria-label', m);
        /* Achica la letra si no entra entre los dos árboles */
        texto.style.fontSize = ms(F.objetivo) <= ahora() ? '42px' : '30px';
        const largo = texto.getComputedTextLength();
        if (largo > 430) texto.style.fontSize = (parseFloat(texto.style.fontSize) * 430 / largo) + 'px';
        ubicar();
    }

    actualizar();
    reloj = setInterval(actualizar, 1000);
    addEventListener('resize', ubicar);
    if (document.fonts) document.fonts.load('30px PsFiesta').then(actualizar).catch(() => { });
})();
