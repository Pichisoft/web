/* PICHISOFT PANELES · ESC + botón "atrás" del celular (v2) */
(function () {
    'use strict';

    const SEL = [
        '.ov',                    // index: login, registro, perfil, calificar, recorte, bienvenida
        '.pml-ov',                // contacto
        '.psi-ov',                // traducir
        '.pcm-ov', '.pcm-dov',    // mensajería y sus diálogos
        '.psc-ov',                // PichiCoins
        '.psc-pv-ov',             // vista previa / editor / título / eliminar tema
        '.psc-reset-ov',          // reset de PichiCoins
        '#psc-preview-bar',       // barra de vista previa de la tienda
        '.pcr-ov:not(.off)',      // anuncios (solo se cierran cuando termina el tiempo)
        '.pm-ov.on',              // configuración
        '.pcf-ov.on',             // confirmar restablecer orden
        '.pf-modal.open',         // paneles del pie + rAI
        '#pf-share-ov.open'       // compartir
    ].join(',');

    const CLICK_FONDO = '.pcm-dov, .psc-pv-ov, .psc-reset-ov, .pml-ov';

    const CLOSE_BTNS = [
        '#pcfNo', '#rCancel', '#ep-cancelar', '#cancelar', '#cfgBack',
        '#pf-close', '#pf-share-close', '.pf-close', '#psi-close',
        '#psc-preview-exit', '.pcr-x',
        '[aria-label="Cerrar"]', '[aria-label="Cerrar ventana"]',
        '#no', '#sin'
    ];

    const visible = el => {
        const s = getComputedStyle(el);
        return s.display !== 'none' && s.visibility !== 'hidden';
    };

    function paneles() {
        return [...document.querySelectorAll(SEL)]
            .filter(visible)
            .map((el, i) => ({ el, i, z: parseInt(getComputedStyle(el).zIndex, 10) || 0 }))
            .sort((a, b) => a.z - b.z || a.i - b.i)
            .map(x => x.el);
    }

    function cerrar(el) {
        // Mensajería: primero salir de la selección, luego del chat privado, y recién después cerrar
        if (el.matches('.pcm-ov')) {
            const bar = el.querySelector('#pcmSelBar');
            if (bar && !bar.hidden) { const c = bar.querySelector('.cancel'); if (c) { c.click(); return; } }
            const back = el.querySelector('#pcmDmBack');
            if (back && back.style.display !== 'none') { back.click(); return; }
        }
        if (el.matches(CLICK_FONDO)) { el.click(); return; }
        for (const s of CLOSE_BTNS) {
            const b = el.querySelector(s) || (el.matches(s) ? el : null);
            if (b) { b.click(); return; }
        }
        if (typeof el.close === 'function') { el.close(); return; }
        el.click();
    }

    /* ---------------------------- ESC ---------------------------- */
    window.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        const lista = paneles();
        if (!lista.length) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        cerrar(lista[lista.length - 1]);
    }, true);

    /* ------------------- BOTÓN "ATRÁS" DEL CELULAR ------------------- */
    let depth = 0, ignorarPop = false;

    function sync() {
        const n = paneles().length;
        while (depth < n) history.pushState({ psPanel: ++depth }, '');
        if (depth > n) {
            const d = depth - n;
            depth = n;
            ignorarPop = true;
            history.go(-d);
        }
    }

    window.addEventListener('popstate', () => {
        if (ignorarPop) { ignorarPop = false; return; }
        const lista = paneles();
        if (!lista.length) { depth = 0; return; }
        depth = Math.max(0, depth - 1);
        cerrar(lista[lista.length - 1]);
        // Si el panel no se cerró (anuncio bloqueado, DM→chat, etc.), se vuelve a "trabar" el atrás
        setTimeout(sync, 150);
    });

    let pend = false;
    const programar = () => {
        if (pend) return;
        pend = true;
        requestAnimationFrame(() => { pend = false; sync(); });
    };

    new MutationObserver(programar).observe(document.body, {
        childList: true, subtree: true,
        attributes: true, attributeFilter: ['class', 'style', 'hidden']
    });
    programar();
})();
