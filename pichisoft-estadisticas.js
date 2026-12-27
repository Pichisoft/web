/* pichisoft-estadisticas.js — incluir en TODAS las apps:
   <script src="pichisoft-estadisticas.js?v=27122026" defer></script> */
(async () => {
    const SDK = 'https://www.gstatic.com/firebasejs/12.3.0/firebase-';
    const CFG = { apiKey: 'AIzaSyCf_P8qp9nBUnsVe3qsTAtZJjZHOktKf-8', authDomain: 'pichisoft.firebaseapp.com', projectId: 'pichisoft', storageBucket: 'pichisoft.firebasestorage.app', messagingSenderId: '690032082295', appId: '1:690032082295:web:b7f0e8cb8fcceb26e9b572', measurementId: 'G-K7HRKR8BJ1' };
    const ADMINS = ['XIY1FfjUDodaSBSGema6NgixKRs1', 'n0XOUeFku1SxKWbrPWsA0V86kfc2'];

    const APP = ((location.pathname.split('/').pop() || '').replace(/\.html$/, '').toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'index').replace(/^index$/, 'pichonapps').slice(0, 30);
    const limpio = s => String(s).replace(/[^a-z0-9_-]/gi, '');
    const nombre = k => k === 'pichman' ? 'PichMan' : k === 'pichonapps' ? 'PichonApps' : limpio(k).replace(/^pichon(.)/, (_, c) => 'Pichon' + c.toUpperCase());
    const num = n => Math.round(n || 0).toLocaleString('es-AR');
    const dur = s => `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min ${Math.floor(s % 60)} s`;
    const hoy = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' });
    const suma = o => Object.values(o || {}).reduce((a, b) => a + b, 0);

    /* ---------- Firebase ---------- */
    let A, F, Au, auth, db, user = null, nube = null, pais = '';
    try {
        [A, Au, F] = await Promise.all([import(SDK + 'app.js'), import(SDK + 'auth.js'), import(SDK + 'firestore.js')]);
        for (let i = 0; i < 40 && !window.PichisoftFirebase && document.getElementById('ps-titulo-tema'); i++) await new Promise(r => setTimeout(r, 100));
        const app = window.PichisoftFirebase?.app || (A.getApps().length ? A.getApp() : A.initializeApp(CFG));
        auth = Au.getAuth(app); db = F.getFirestore(app);
    } catch (e) { console.warn('estadísticas:', e); return; }

    /* ---------- Registro de uso ---------- */
    let seg = 0, visita = 1;
    const permitido = () => { try { return JSON.parse(localStorage.getItem('ps_cookie_consent'))?.tipo === 'todas'; } catch { return false; } };
    const local = (() => { try { return JSON.parse(localStorage.getItem('pse_local')) || { v: {}, s: {} }; } catch { return { v: {}, s: {} }; } })();
    function guardarLocal(v, s) {
        try {
            const d = JSON.parse(localStorage.getItem('pse_local')) || { v: {}, s: {} };
            d.v[APP] = (d.v[APP] || 0) + v; d.s[APP] = (d.s[APP] || 0) + s;
            Object.assign(local, d);
            localStorage.setItem('pse_local', JSON.stringify(d));
        } catch { }
    }

    async function latido() {
        if (!user || !permitido()) return;
        try {
            // Código al azar: solo el dueño sabe cuál es el suyo (queda en stats_user)
            const mio = F.doc(db, 'stats_user', user.uid);
            let id = (await F.getDoc(mio)).data()?.id;
            if (!id) { id = crypto.randomUUID(); await F.setDoc(mio, { id }, { merge: true }); }
            await F.setDoc(F.doc(db, 'stats_vivo', id), { t: F.serverTimestamp(), p: pais });
        } catch (e) { console.warn(e); }
    }
    function enviar() {
        const s = Math.min(seg, 60), v = visita;
        if (!permitido() || (!s && !v)) return;
        seg -= s; visita = 0;
        guardarLocal(v, s);
        const d = hoy(), inc = F.increment;
        F.setDoc(F.doc(db, 'stats_uso', d + '_' + APP), { d, a: APP, v: inc(v), s: inc(s) }, { merge: true }).catch(console.warn);
        if (user) F.setDoc(F.doc(db, 'stats_user', user.uid), { v: { [APP]: inc(v) }, s: { [APP]: inc(s) } }, { merge: true }).catch(console.warn);
    }

    let parar;
    await new Promise(listo => Au.onAuthStateChanged(auth, u => {
        user = u && u.emailVerified ? u : null;
        parar?.(); parar = null; nube = null;
        if (user) {
            parar = F.onSnapshot(F.doc(db, 'stats_user', user.uid), x => nube = x.data() || {}, console.warn);
            latido();
        }
        listo();
    }));
    // País: solo funciona si el dominio pasa por Cloudflare
    fetch('/cdn-cgi/trace').then(r => r.ok ? r.text() : '').then(t => { pais = (t.match(/^loc=([A-Z]{2})$/m) || [])[1] || ''; latido(); }).catch(() => { });
    enviar();
    addEventListener('ps:cookie-consent', () => { enviar(); latido(); });
    setInterval(() => {
        if (document.visibilityState !== 'visible' || !permitido()) return;
        if (++seg >= 60) { enviar(); latido(); }
    }, 1000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) enviar(); });

    /* El botón y los paneles solo van en PichonApps */
    const ancla = document.getElementById('ps-stats');
    if (!ancla) return;

    const css = document.createElement('style');
    css.textContent = `
#pse-btn,.pse-b{background:linear-gradient(135deg,#2b2107,#100c02);color:#f1d98a;border:1.5px solid #d4af37;border-radius:8px;padding:10px 18px;font:bold 1rem "Times New Roman",serif;cursor:pointer}
#pse-btn:hover,.pse-b:hover{background:#d4af37;color:#111}
#pse-ov{position:fixed;inset:0;z-index:1000002;background:#000d;display:flex;align-items:center;justify-content:center;padding:12px}
#pse-box{width:min(640px,100%);max-height:90vh;overflow:auto;box-sizing:border-box;padding:22px;background:#0d0d0d;color:#f5f5f5;border:2px solid #d4af37;border-radius:16px;font:.82rem Verdana,sans-serif}
#pse-box h2{margin:0 0 16px;font:bold 1.7rem "Times New Roman",serif;color:#f1d98a}
#pse-box h3{margin:22px 0 6px;font:bold 1.2rem "Times New Roman",serif;color:#f1d98a}
.pse-f{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid #d4af3733}
.pse-f b{text-align:right;color:#f1d98a;font-variant-numeric:tabular-nums}
#pse-box summary{cursor:pointer;padding:9px 0;color:#f1d98a}
#pse-box svg{width:100%;height:auto;display:block;background:linear-gradient(#191509,#090909);border:1px solid #d4af3766;border-radius:12px}
.pse-acc{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
body:has(#pse-ov) #pichisoft-topbar{visibility:hidden}
html.tema-claro #pse-box{background:#fff;color:#111}
html.tema-claro #pse-box :is(h2,h3,b,summary){color:#593a00}`;
    document.head.appendChild(css);

    const btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'pse-btn'; btn.textContent = 'Estadísticas';
    ancla.before(btn);

    const fila = (t, v) => `<div class="pse-f"><span>${t}</span><b>${v}</b></div>`;
    let reloj, turno = 0;
    const cerrar = () => { clearInterval(reloj); turno++; document.getElementById('pse-ov')?.remove(); };
    addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });

    function panel(titulo, html, volver) {
        clearInterval(reloj); turno++;
        let o = document.getElementById('pse-ov');
        if (!o) {
            o = document.createElement('div'); o.id = 'pse-ov';
            o.onclick = e => { if (e.target === o) cerrar(); };
            document.body.appendChild(o);
        }
        o.innerHTML = `<div id="pse-box" role="dialog" aria-modal="true"><h2>${titulo}</h2>${html}<div class="pse-acc">${volver ? '<button class="pse-b" id="pse-v">Volver</button>' : ''}<button class="pse-b" id="pse-x">Cerrar</button></div></div>`;
        o.querySelector('#pse-x').onclick = cerrar;
        if (volver) o.querySelector('#pse-v').onclick = menu;
        return o;
    }
    function menu() {
        const o = panel('Estadísticas', '<div class="pse-acc"><button class="pse-b" id="pse-m">Mis estadísticas</button><button class="pse-b" id="pse-p">Estadísticas de Pichisoft</button></div>');
        o.querySelector('#pse-m').onclick = mias;
        o.querySelector('#pse-p').onclick = globales;
    }
    btn.onclick = menu;

    /* ---------- Mis estadísticas ---------- */
    async function mias() {
        const o = panel('Mis estadísticas', `
<details><summary>Tiempo usando PichonApps</summary><div id="pse-t"></div>
<details><summary>Tiempo usando cada app</summary><div id="pse-apps"></div></details></details>
<div id="pse-n"></div><div id="pse-msg">${fila('Mensajes enviados', user ? 'Calculando…' : 'Iniciá sesión')}</div>
${fila('PichiCoins gastados', 'Próximamente')}<h3>Visitas</h3><div id="pse-vis"></div>`, true);
        const poner = (id, h) => { const e = o.querySelector(id); if (e && e.innerHTML !== h) e.innerHTML = h; };
        const pintar = () => {
            const d = user ? (nube || {}) : local;
            const s = { ...d.s }, v = d.v || {};
            s[APP] = (s[APP] || 0) + seg;
            poner('#pse-t', fila('PichonApps', dur(s.pichonapps || 0)) + fila('Pichisoft en general', dur(suma(s))));
            poner('#pse-apps', Object.keys(s).filter(k => k !== 'pichonapps').sort((a, b) => s[b] - s[a]).map(k => fila(nombre(k), dur(s[k]))).join('') || 'Todavía no usaste ninguna app.');
            poner('#pse-vis', fila('En Pichisoft', num(suma(v))) + Object.keys(v).sort((a, b) => v[b] - v[a]).map(k => fila('En ' + nombre(k), num(v[k]))).join(''));
        };
        pintar(); reloj = setInterval(pintar, 1000);
        if (!user) return;
        try {
            const [a, b] = await Promise.all([['community_messages', 'uid'], ['private_messages', 'from']].map(([c, campo]) =>
                F.getCountFromServer(F.query(F.collection(db, c), F.where(campo, '==', user.uid)))));
            poner('#pse-msg', fila('Mensajes enviados', num(a.data().count + b.data().count)));
        } catch (e) { console.warn(e); poner('#pse-msg', fila('Mensajes enviados', 'No disponible')); }
    }

    /* ---------- Estadísticas de Pichisoft ---------- */
    async function historial() { // solo un admin puede leer las fechas de registro
        if (!user || !ADMINS.includes(user.uid)) return;
        const m = {};
        (await F.getDocs(F.collection(db, 'users'))).forEach(x => {
            const f = x.data().createdAt;
            if (typeof f === 'string') { const k = f.slice(0, 7); m[k] = (m[k] || 0) + 1; }
        });
        await F.setDoc(F.doc(db, 'stats_publico', 'crecimiento'), { m, al: hoy() });
    }

    function grafico(m) {
        const claves = Object.keys(m).filter(k => /^\d{4}-\d{2}$/.test(k)).sort();
        if (!claves.length) return 'Se completa cuando un administrador abre este panel.';
        const meses = [];
        for (let [a, n] = claves[0].split('-').map(Number); ; n === 12 ? (a++, n = 1) : n++) {
            const k = a + '-' + String(n).padStart(2, '0');
            meses.push(k);
            if (k >= claves.at(-1)) break;
        }
        let total = 0;
        const datos = meses.map(k => total += Number(m[k]) || 0), max = Math.max(total, 1);
        const X = i => meses.length === 1 ? 320 : 60 + i * 550 / (meses.length - 1), Y = v => 250 - v / max * 210;
        const linea = datos.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v)}`).join('');
        const paso = Math.ceil(meses.length / 8);
        return `<svg viewBox="0 0 640 290" role="img" aria-label="Crecimiento de usuarios: ${total} en total">
<defs><linearGradient id="pse-g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d4af37" stop-opacity=".45"/><stop offset="1" stop-color="#d4af37" stop-opacity="0"/></linearGradient></defs>
${[0, .25, .5, .75, 1].map(p => `<path d="M60 ${250 - p * 210}H610" stroke="#d4af37" stroke-opacity=".15" stroke-dasharray="3 5"/><text x="50" y="${254 - p * 210}" fill="#999" font-size="12" text-anchor="end">${num(max * p)}</text>`).join('')}
<path d="${linea}L${X(meses.length - 1)} 250L${X(0)} 250Z" fill="url(#pse-g)"/>
<path d="${linea}" fill="none" stroke="#f1d98a" stroke-width="3" stroke-linejoin="round"/>
${datos.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#111" stroke="#f1d98a" stroke-width="2.5"><title>${meses[i]}: ${num(v)}</title></circle>${i % paso ? '' : `<text x="${X(i)}" y="274" fill="#bbb" font-size="12" text-anchor="middle">${new Date(meses[i] + '-15').toLocaleDateString('es-AR', { month: 'short', year: '2-digit' })}</text>`}`).join('')}</svg>`;
    }

    let cache;
    async function datosGlobales() {
        if (cache && Date.now() - cache.t < 300000) return cache;
        const todos = c => F.getDocs(F.collection(db, c)).then(q => q.docs.map(d => d.data()));
        const cuenta = c => F.getCountFromServer(F.collection(db, c)).then(q => q.data().count);
        const nada = p => p.catch(e => (console.warn(e), null));
        await nada(historial());
        const [uso, vivos, usuarios, novedades, crec] = await Promise.all([
            nada(todos('stats_uso')), nada(todos('stats_vivo')), nada(cuenta('user_count')), nada(cuenta('novedades')),
            nada(F.getDoc(F.doc(db, 'stats_publico', 'crecimiento')).then(d => d.data() || {}))]);
        return cache = { t: Date.now(), uso, vivos, usuarios, novedades, crec };
    }

    async function globales() {
        panel('Estadísticas de Pichisoft', 'Cargando…', true);
        const mio = turno;
        const d = await datosGlobales();
        if (mio !== turno) return;
        const uso = d.uso || [], m = d.crec?.m || {}, mes = hoy().slice(0, 7);
        const agrupar = (lista, campo) => lista.reduce((r, x) => (r[x[campo]] = (r[x[campo]] || 0) + (x.s || 0), r), {});
        const top = o => Object.entries(o).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1])[0];
        const app = l => { const t = top(agrupar(l.filter(x => x.a !== 'pichonapps'), 'a')); return t ? nombre(t[0]) : 'Sin datos'; };
        const dia = top(agrupar(uso, 'd'));
        const desde = min => (d.vivos || []).filter(x => x.t && Date.now() - x.t.toMillis() < min * 60000).length;
        const apps = new Map();
        document.querySelectorAll('#dirClasico li, body > ul > li').forEach(li => {
            const a = li.querySelector('a');
            if (a) apps.set(a.textContent.trim(), li.classList.contains('proximo'));
        });
        const enDesarrollo = [...apps.values()].filter(Boolean).length;
        const paises = {};
        (d.vivos || []).forEach(x => { if (/^[A-Z]{2}$/.test(x.p)) paises[x.p] = (paises[x.p] || 0) + 1; });
        const region = new Intl.DisplayNames(['es'], { type: 'region' });
        const listaPaises = Object.entries(paises).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const si = (ok, v) => ok ? v : 'No disponible';
        panel('Estadísticas de Pichisoft',
            fila('Usuarios registrados', si(d.usuarios !== null, num(d.usuarios))) +
            fila('Usuarios con cuenta en línea', si(d.vivos, num(desde(2)))) +
            fila('Usuarios activos (30 días)', si(d.vivos, num(desde(43200)))) +
            fila('Nuevos usuarios este mes', d.crec?.al ? `${num(m[mes])} (al ${limpio(d.crec.al)})` : 'Sin datos') +
            fila('Visitas totales', si(d.uso, num(uso.reduce((a, x) => a + (x.v || 0), 0)))) +
            fila('Total de horas de uso', si(d.uso, num(uso.reduce((a, x) => a + (x.s || 0), 0) / 3600) + ' h')) +
            fila('Aplicaciones', apps.size - enDesarrollo) +
            fila('Aplicaciones en desarrollo', enDesarrollo) +
            fila('Gratuito', '100%') +
            fila('Aplicación más utilizada', app(uso)) +
            fila('Aplicación más utilizada este mes', app(uso.filter(x => String(x.d).startsWith(mes)))) +
            fila('Día con mayor actividad', dia ? limpio(dia[0]).split('-').reverse().join('/') : 'Sin datos') +
            fila('Novedades publicadas', si(d.novedades !== null, num(d.novedades))) +
            '<h3>Crecimiento de usuarios</h3>' + grafico(m) +
            (listaPaises.length ? '<h3>Países con más usuarios registrados</h3>' + listaPaises.map(([p, n]) => fila(region.of(p), num(n))).join('') : ''), true);
    }
})();
