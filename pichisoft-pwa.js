(function () {
    let ev = null;
    const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
    const disponible = () => !standalone() && (!!ev || ios);

    const st = document.createElement('style');
    st.textContent = `
#pwa-btn{
    display:inline-flex;align-items:center;gap:8px;
    z-index:60;
    background:linear-gradient(135deg,#2b2107,#100c02);
    color:var(--gold2,#f1d98a);
    border:1.5px solid var(--gold,#d4af37);
    border-radius:8px;
    padding:8px 16px;
    font:bold .85rem Georgia,"Times New Roman",serif;
    cursor:pointer;
    box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.08);
    transition:background .2s,color .2s,transform .15s,box-shadow .2s;
}
#pwa-btn:hover{
    background:linear-gradient(135deg,var(--gold2,#f1d98a),var(--gold,#d4af37) 55%,var(--gold,#d4af37));
    color:#1a1405;
    transform:translateY(-1px);
    box-shadow:0 0 16px var(--dark-glow,rgba(241,217,138,.45));
}
#pwa-btn[hidden],body.prem #pwa-btn{display:none!important}
`;
    document.head.appendChild(st);

    async function instalar() {
        if (ev) { ev.prompt(); try { await ev.userChoice; } catch { } ev = null; refrescar(); return; }
        if (ios) alert('Para instalar: tocá el botón Compartir de Safari y elegí "Añadir a pantalla de inicio".');
    }
    function ubicar() {
        const b = document.getElementById('pwa-btn'); if (!b) return;
        // Si ya vive dentro del dock, no forzar posición absoluta:
        if (b.parentNode && b.parentNode.id === 'psc-dock') {
            b.style.position = ''; b.style.top = ''; b.style.right = '';
            return;
        }
        const c = document.getElementById('psc-btn');
        if (!c) { b.style.position = 'fixed'; b.style.top = '140px'; b.style.right = '16px'; return; }
        const r = c.getBoundingClientRect(), fijo = getComputedStyle(c).position === 'fixed';
        b.style.position = fijo ? 'fixed' : 'absolute';
        b.style.top = (r.bottom + (fijo ? 0 : scrollY) + 132) + 'px';
        b.style.right = Math.max(8, document.documentElement.clientWidth - r.right) + 'px';
    }

    function refrescar() {
        let b = document.getElementById('pwa-btn');
        const dock = document.getElementById('psc-dock');
        if (!b && disponible() && document.body) {
            b = document.createElement('button');
            b.id = 'pwa-btn'; b.type = 'button'; b.textContent = 'Instalar PichonApps'; b.onclick = instalar;
            (dock || document.body).appendChild(b);
        } else if (b && dock && b.parentNode !== dock) {
            // Si el dock apareció después del botón, lo reubicamos dentro
            const ref = dock.querySelector('#psc-btn');
            if (ref && ref.nextSibling) dock.insertBefore(b, ref.nextSibling);
            else dock.appendChild(b);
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
