/* =====================================================================
   PICHISOFT LINKS  ·  by Pichisoft
   <script src="pichisoft-links.js?v=09122026"></script>

   - Clic en panel → URL cambia sin recargar
   - URL directa → abre ese panel
   - Cerrar (X / fondo / Escape) → URL a / y NO se reabre
   - Atrás / Adelante sincronizan

   404: el servidor DEBE servir 404.html en rutas desconocidas.
   Ver archivos _redirects / firebase.json en este mismo proyecto.
   ===================================================================== */
(function () {
    'use strict';
    if (window.PichisoftLinks) return;

    const ROUTES = {
        // Pie de página
        '/about-us':             { type: 'panel', key: 'sobre',      title: 'Sobre nosotros' },
        '/faq':                  { type: 'panel', key: 'faq',        title: 'Preguntas frecuentes' },
        '/general-information':  { type: 'panel', key: 'info',       title: 'Información general' },
        '/our-rules':            { type: 'panel', key: 'reglas',     title: 'Nuestras reglas' },
        '/privacy-policy':       { type: 'panel', key: 'privacidad', title: 'Política de Privacidad' },
        '/cookies-policy':       { type: 'panel', key: 'cookies',    title: 'Política de Cookies' },
        '/terms-of-use':         { type: 'panel', key: 'terminos',   title: 'Términos de uso' },
        '/help':                 { type: 'panel', key: 'ayuda',      title: 'Ayuda' },
        '/console':              { type: 'click', sel: '#pf-consola', title: 'Consola' },

        // Extras
        '/the-rai': {
            type: 'fn', title: 'rAI',
            fn: function () {
                if (window.PichisoftAI && PichisoftAI.abrir) { PichisoftAI.abrir(); return true; }
                var b = document.getElementById('pf-ai') || document.querySelector('.pai-btn');
                if (b) { b.click(); return true; }
                return false;
            },
            close: function () {
                if (window.PichisoftAI && PichisoftAI.cerrar) { PichisoftAI.cerrar(); return true; }
                var m = document.getElementById('pai-modal');
                if (m) m.classList.remove('open');
                return !!m;
            }
        },
        '/pichicoins': {
            type: 'fn', title: 'PichiCoins',
            fn: function () {
                if (window.PichiCoins && PichiCoins.abrir) { PichiCoins.abrir(); return true; }
                var b = document.getElementById('psc-btn');
                if (b) { b.click(); return true; }
                return false;
            },
            close: function () {
                var ov = document.querySelector('.psc-ov');
                if (!ov) return false;
                var x = ov.querySelector('.psc-x');
                if (x) x.click(); else ov.remove();
                return true;
            }
        },
        '/our-community': {
            type: 'fn', title: 'Mensajería',
            fn: function () {
                if (window.PichisoftMensajeria && PichisoftMensajeria.abrir) return !!PichisoftMensajeria.abrir('chat');
                var b = document.querySelector('.pcm-fab');
                if (b) { b.click(); return true; }
                return false;
            },
            close: function () {
                var ov = document.querySelector('.pcm-ov');
                if (!ov) return false;
                var x = ov.querySelector('.pcm-x');
                if (x) x.click(); else ov.remove();
                return true;
            }
        },
        '/my-friends': {
            type: 'fn', title: 'Amigos',
            fn: function () {
                if (window.PichisoftMensajeria && PichisoftMensajeria.abrir) return !!PichisoftMensajeria.abrir('amigos');
                return false;
            },
            close: function () {
                var ov = document.querySelector('.pcm-ov');
                if (!ov) return false;
                var x = ov.querySelector('.pcm-x');
                if (x) x.click(); else ov.remove();
                return true;
            }
        },
        '/settings': {
            type: 'fn', title: 'Configuración',
            fn: function () {
                var b = document.getElementById('pGear') || document.querySelector('.p-gear');
                if (b) { b.click(); return true; }
                return false;
            },
            close: function () {
                var o = document.getElementById('pCfg');
                if (!o) return false;
                var back = o.querySelector('#cfgBack, .pm-back');
                if (back) back.click(); else o.remove();
                return true;
            }
        },
        '/to-translate': {
            type: 'fn', title: 'Traducir',
            fn: function () {
                if (window.PichisoftIdiomas && PichisoftIdiomas.abrir) { PichisoftIdiomas.abrir(); return true; }
                var b = document.getElementById('psi-btn');
                if (b) { b.click(); return true; }
                return false;
            },
            close: function () {
                var o = document.getElementById('psi-ov');
                if (o) { o.remove(); return true; }
                return false;
            }
        },
        '/share-pichonapps': {
            type: 'click', sel: '#pf-share-btn', title: 'Compartir',
            close: function () {
                var ov = document.getElementById('pf-share-ov');
                if (ov && ov.classList.contains('open')) { ov.classList.remove('open'); return true; }
                return false;
            }
        },

        // Cuenta
        '/edit-profile': {
            type: 'fn', title: 'Editar perfil',
            fn: function () {
                var botones = document.querySelectorAll('#cuenta .cuenta-accion');
                for (var i = 0; i < botones.length; i++) {
                    if (/editar\s*perfil/i.test((botones[i].textContent || '').trim())) {
                        botones[i].click(); return true;
                    }
                }
                return false;
            },
            close: function () {
                var ov = document.querySelector('.ov');
                if (ov && ov.querySelector('#ep-cancelar, #ep-guardar')) {
                    var c = ov.querySelector('#ep-cancelar');
                    if (c) c.click(); else ov.remove();
                    return true;
                }
                return false;
            }
        },
        '/log-out': {
            type: 'fn', title: 'Cerrar sesión',
            fn: function () {
                var botones = document.querySelectorAll('#cuenta .cuenta-accion');
                for (var i = 0; i < botones.length; i++) {
                    if (/cerrar\s*sesi[oó]n/i.test((botones[i].textContent || '').trim())) {
                        botones[i].click(); return true;
                    }
                }
                return false;
            },
            close: function () {
                var ov = document.querySelector('.ov');
                if (ov && ov.querySelector('#confirmar, .confirmacion-si')) {
                    var no = ov.querySelector('#cancelar, .confirmacion-no');
                    if (no) no.click(); else ov.remove();
                    return true;
                }
                return false;
            }
        },
        '/sign-in': {
            type: 'fn', title: 'Ingresar',
            fn: function () {
                var b = document.querySelector('#cuenta > button.btn, #cuenta .btn');
                if (b && /ingresar/i.test((b.textContent || '').trim())) { b.click(); return true; }
                return false;
            },
            close: function () {
                document.querySelectorAll('.ov').forEach(function (o) { o.remove(); });
                return true;
            }
        },

        // Premium buscador
        '/search-apps': {
            type: 'fn', title: 'Buscar apps',
            fn: function () {
                var input = document.querySelector('.p-search input, #pPremium .p-search input');
                if (!input) return false;
                input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                input.focus();
                return true;
            }
        }
    };

    var ALIASES = {};
    var BASE_TITLE = document.title || 'PichonApps';
    var currentPath = null;
    var silent = false;
    var lock = false;
    /** Evita que el clic de la X "atraviese" al botón del footer y reabra el panel */
    var blockOpenUntil = 0;

    function normalize(path) {
        if (!path) return '/';
        var p = String(path).split('?')[0].split('#')[0];
        p = p.replace(/\/index\.html$/i, '/').replace(/\/+$/, '') || '/';
        return p;
    }
    function resolve(path) {
        path = normalize(path);
        if (ALIASES[path]) path = normalize(ALIASES[path]);
        return ROUTES[path] || null;
    }
    function pathForPanelKey(key) {
        for (var path in ROUTES) {
            if (ROUTES[path].type === 'panel' && ROUTES[path].key === key) return path;
        }
        return null;
    }
    function setTitle(conf) {
        document.title = (conf && conf.title) ? (conf.title + ' · Pichisoft') : BASE_TITLE;
    }
    function withSilent(fn) {
        silent = true;
        try { return fn(); }
        finally { setTimeout(function () { silent = false; }, 80); }
    }

    function openPanelByKey(key) {
        var btn = document.querySelector('.pf-btn[data-pf="' + key + '"]');
        if (!btn) return false;
        return withSilent(function () { btn.click(); return true; });
    }
    function closePfModalQuiet() {
        var modal = document.getElementById('pf-modal');
        if (!modal || !modal.classList.contains('open')) return;
        withSilent(function () {
            modal.classList.remove('open');
            document.documentElement.style.overflow = '';
        });
    }
    function runRoute(conf) {
        if (!conf) return false;
        try {
            if (conf.type === 'panel' && conf.key) return openPanelByKey(conf.key);
            if (conf.type === 'click' && conf.sel) {
                var el = document.querySelector(conf.sel);
                if (!el) return false;
                return withSilent(function () { el.click(); return true; });
            }
            if (conf.type === 'fn' && typeof conf.fn === 'function') {
                return withSilent(function () { return !!conf.fn(); });
            }
        } catch (e) { console.warn('PichisoftLinks runRoute', e); }
        return false;
    }
    function closeRoute(conf) {
        try {
            if (conf && typeof conf.close === 'function') {
                withSilent(function () { conf.close(); });
                return;
            }
            if (!conf || conf.type === 'panel') closePfModalQuiet();
        } catch (e) { console.warn('PichisoftLinks closeRoute', e); }
    }

    /** Cierre manual: URL a / + bloquear re-apertura por click-through */
    function onUserClosedOverlay() {
        if (lock) return;

        var pathNow = normalize(location.pathname);
        if (!currentPath && !resolve(pathNow)) return;

        // Bloquear aperturas por ~500ms (el click de la X no debe reabrir)
        blockOpenUntil = Date.now() + 500;

        lock = true;
        silent = true;
        try {
            currentPath = null;
            history.replaceState({ psl: 1, path: null }, '', '/');
            setTitle(null);
        } finally {
            setTimeout(function () { lock = false; silent = false; }, 100);
        }
    }

    function onUserOpened(path) {
        if (lock || silent) return;
        if (Date.now() < blockOpenUntil) return; // click-through de la X
        path = normalize(path);
        if (!ROUTES[path]) return;
        if (currentPath === path && normalize(location.pathname) === path) return;

        lock = true;
        try {
            history.pushState({ psl: 1, path: path }, '', path);
            currentPath = path;
            setTitle(ROUTES[path]);
        } finally {
            setTimeout(function () { lock = false; }, 60);
        }
    }

    function navigate(path, opts) {
        opts = opts || {};
        path = path ? normalize(path) : '/';
        if (ALIASES[path]) path = normalize(ALIASES[path]);
        var conf = path === '/' ? null : ROUTES[path];
        if (path !== '/' && !conf) return false;

        var replace = !!opts.replace;
        var doOpen = opts.open !== undefined ? !!opts.open : path !== '/';
        var prev = currentPath;
        var prevConf = prev ? ROUTES[prev] : null;

        lock = true;
        try {
            var url = path === '/' ? '/' : path;
            var state = { psl: 1, path: path === '/' ? null : path };
            if (replace || normalize(location.pathname) === path) history.replaceState(state, '', url);
            else history.pushState(state, '', url);

            currentPath = path === '/' ? null : path;
            setTitle(conf);

            if (path === '/') {
                blockOpenUntil = Date.now() + 500;
                closeRoute(prevConf);
            } else if (doOpen) {
                if (prev && prev !== path) closeRoute(prevConf);
                if (!runRoute(conf)) {
                    var n = 0;
                    (function retry() {
                        if (runRoute(conf) || ++n > 15) return;
                        setTimeout(retry, 200);
                    })();
                }
            }
        } finally {
            setTimeout(function () { lock = false; }, 60);
        }
        return true;
    }

    function onPopState() {
        var path = normalize(location.pathname);
        var conf = resolve(path);
        lock = true;
        silent = true;
        try {
            if (conf) {
                if (currentPath && currentPath !== path) closeRoute(ROUTES[currentPath]);
                currentPath = path;
                setTitle(conf);
                runRoute(conf);
            } else {
                var prevConf = currentPath ? ROUTES[currentPath] : null;
                currentPath = null;
                setTitle(null);
                blockOpenUntil = Date.now() + 500;
                closeRoute(prevConf);
            }
        } finally {
            setTimeout(function () { lock = false; silent = false; }, 100);
        }
    }

    /* ---- Cierre del modal footer ---- */
    function wirePfModalClose() {
        var modal = document.getElementById('pf-modal');
        if (!modal || modal._pslWired) return;
        modal._pslWired = true;

        // Interceptar X y fondo ANTES que el index, para marcar bloqueo
        modal.addEventListener('pointerdown', function (e) {
            var esX = e.target.closest && e.target.closest('#pf-close, .pf-close');
            var esFondo = e.target === modal;
            if (esX || esFondo) {
                blockOpenUntil = Date.now() + 600;
            }
        }, true);

        modal.addEventListener('click', function (e) {
            var esX = e.target.closest && e.target.closest('#pf-close, .pf-close');
            var esFondo = e.target === modal;
            if (esX || esFondo) {
                blockOpenUntil = Date.now() + 600;
                // El index cierra el modal; el observer limpia la URL
            }
        }, true);

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            if (!modal.classList.contains('open')) return;
            blockOpenUntil = Date.now() + 600;
        }, true);

        new MutationObserver(function () {
            if (modal.classList.contains('open')) return;
            // Modal cerrado → limpiar URL si correspondía a un panel
            if (currentPath && ROUTES[currentPath] && ROUTES[currentPath].type === 'panel') {
                onUserClosedOverlay();
            } else if (resolve(normalize(location.pathname))) {
                onUserClosedOverlay();
            }
        }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    }

    function wireOtherCloses() {
        if (document.body._pslOther) return;
        document.body._pslOther = true;
        new MutationObserver(function () {
            if (lock || silent || !currentPath) return;
            if (Date.now() < blockOpenUntil) return;
            var p = currentPath;
            if (p === '/share-pichonapps') {
                var ov = document.getElementById('pf-share-ov');
                if (!ov || !ov.classList.contains('open')) onUserClosedOverlay();
            } else if (p === '/the-rai') {
                var m = document.getElementById('pai-modal');
                if (!m || !m.classList.contains('open')) onUserClosedOverlay();
            } else if (p === '/pichicoins' && !document.querySelector('.psc-ov')) {
                onUserClosedOverlay();
            } else if ((p === '/our-community' || p === '/my-friends') && !document.querySelector('.pcm-ov')) {
                onUserClosedOverlay();
            } else if (p === '/settings' && !document.getElementById('pCfg')) {
                onUserClosedOverlay();
            } else if (p === '/to-translate' && !document.getElementById('psi-ov')) {
                onUserClosedOverlay();
            } else if ((p === '/edit-profile' || p === '/log-out' || p === '/sign-in') && !document.querySelector('.ov')) {
                onUserClosedOverlay();
            }
        }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    function onCaptureClick(e) {
        if (lock || silent) return;
        if (Date.now() < blockOpenUntil) {
            // Durante el bloqueo post-cierre: si el clic cae en un botón de panel, cancelarlo
            var blockTarget = e.target.closest && e.target.closest('.pf-btn[data-pf], #pf-share-btn, #psc-btn, #pf-consola');
            if (blockTarget) {
                e.stopPropagation();
                e.preventDefault();
                return;
            }
            return;
        }
        var t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('#pf-close, .pf-close')) return;

        var pfBtn = t.closest('.pf-btn[data-pf]');
        if (pfBtn) {
            var path = pathForPanelKey(pfBtn.dataset.pf);
            if (path) onUserOpened(path);
            return;
        }
        var pfLink = t.closest('[data-pf-link]');
        if (pfLink) {
            var path2 = pathForPanelKey(pfLink.dataset.pfLink);
            if (path2) onUserOpened(path2);
            return;
        }
        if (t.closest('#pf-share-btn')) { onUserOpened('/share-pichonapps'); return; }
        if (t.closest('#pf-consola')) { onUserOpened('/console'); return; }
        if (t.closest('#pf-ai, .pai-btn')) { onUserOpened('/the-rai'); return; }
        if (t.closest('#psc-btn')) { onUserOpened('/pichicoins'); return; }
        if (t.closest('.pcm-fab')) { onUserOpened('/our-community'); return; }
        if (t.closest('#pGear, .p-gear')) { onUserOpened('/settings'); return; }
        if (t.closest('#psi-btn')) { onUserOpened('/to-translate'); return; }

        var acc = t.closest('#cuenta .cuenta-accion, #cuenta > button.btn, #cuenta .btn');
        if (acc) {
            var txt = (acc.textContent || '').trim();
            if (/editar\s*perfil/i.test(txt)) onUserOpened('/edit-profile');
            else if (/cerrar\s*sesi[oó]n/i.test(txt)) onUserOpened('/log-out');
            else if (/ingresar/i.test(txt)) onUserOpened('/sign-in');
        }
    }

    function onAnchorClick(e) {
        if (e.defaultPrevented || lock || silent) return;
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        var url;
        try { url = new URL(a.href, location.href); } catch (err) { return; }
        if (url.origin !== location.origin) return;
        var path = normalize(url.pathname);
        if (!resolve(path)) return;
        e.preventDefault();
        navigate(path);
    }

    function enhanceFooter() {
        document.querySelectorAll('.pf-btn[data-pf]').forEach(function (btn) {
            if (btn._psl) return;
            btn._psl = true;
            var path = pathForPanelKey(btn.dataset.pf);
            if (!path) return;
            btn.setAttribute('role', 'link');
            btn.dataset.href = path;
        });
    }

    function bootFromUrl() {
        var path = normalize(location.pathname);
        var conf = resolve(path);
        if (!conf) { currentPath = null; return; }
        currentPath = path;
        setTitle(conf);
        history.replaceState({ psl: 1, path: path }, '', path);
        var n = 0;
        (function tryOpen() {
            if (runRoute(conf)) return;
            if (++n < 20) setTimeout(tryOpen, 200);
        })();
    }

    window.PichisoftLinks = {
        routes: ROUTES,
        go: function (path, opts) { return navigate(path, opts); },
        home: function () {
            var prevConf = currentPath ? ROUTES[currentPath] : null;
            blockOpenUntil = Date.now() + 500;
            lock = true;
            try {
                history.replaceState({ psl: 1, path: null }, '', '/');
                currentPath = null;
                setTitle(null);
                closeRoute(prevConf);
            } finally {
                setTimeout(function () { lock = false; }, 100);
            }
        },
        current: function () { return currentPath; },
        resolve: resolve,
        openPanel: function (key) {
            var path = pathForPanelKey(key);
            return path ? navigate(path) : false;
        },
        knownPaths: function () { return Object.keys(ROUTES); }
    };

    function init() {
        document.addEventListener('click', onCaptureClick, true);
        document.addEventListener('click', onAnchorClick, false);
        window.addEventListener('popstate', onPopState);
        wirePfModalClose();
        wireOtherCloses();
        enhanceFooter();
        setTimeout(wirePfModalClose, 300);
        setTimeout(enhanceFooter, 800);
        bootFromUrl();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
