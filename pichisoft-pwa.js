(function () {
    let ev = null;
    const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
    const disponible = () => !standalone() && (!!ev || ios);

    const st = document.createElement('style');
    st.textContent = '#pwa-btn{z-index:60;background:#1c1c1c;color:#f1d98a;border:1px solid rgba(212,175,55,.5);border-radius:8px;padding:7px 14px;font:bold .85rem "Times New Roman",serif;cursor:pointer}#pwa-btn:hover{background:#d4af37;color:#111}#pwa-btn[hidden],body.prem #pwa-btn{display:none!important}';
    document.head.appendChild(st);

    async function instalar() {
        if (ev) { ev.prompt(); try { await ev.userChoice; } catch { } ev = null; refrescar(); return; }
        if (ios) alert('Para instalar: tocá el botón Compartir de Safari y elegí "Añadir a pantalla de inicio".');
    }

    function ubicar() {
        const b = document.getElementById('pwa-btn'); if (!b) return;
        const c = document.getElementById('psc-btn');
        if (!c) { b.style.position = 'fixed'; b.style.top = '140px'; b.style.right = '16px'; return; }
        const r = c.getBoundingClientRect(), fijo = getComputedStyle(c).position === 'fixed';
        b.style.position = fijo ? 'fixed' : 'absolute';
        b.style.top = (r.bottom + (fijo ? 0 : scrollY) + 132) + 'px';
        b.style.right = Math.max(8, document.documentElement.clientWidth - r.right) + 'px';
    }

    function refrescar() {
        let b = document.getElementById('pwa-btn');
        if (!b && disponible() && document.body) {
            b = document.createElement('button');
            b.id = 'pwa-btn'; b.type = 'button'; b.textContent = 'Instalar PichonApps'; b.onclick = instalar;
            document.body.appendChild(b);
        }
        if (b) { b.hidden = !disponible(); ubicar(); }
        const c = document.getElementById('cfgInstall'); if (c) c.hidden = !disponible();
    }

    window.PichonInstall = { disponible, instalar };
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; refrescar(); });
    addEventListener('appinstalled', () => { ev = null; refrescar(); });
    addEventListener('resize', ubicar);
    addEventListener('DOMContentLoaded', () => {
        refrescar();
        let n = 0; const t = setInterval(() => { refrescar(); if (++n > 20) clearInterval(t); }, 500);
    });
})();
