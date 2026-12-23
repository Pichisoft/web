/* PichonApps · Novedades · by Pichisoft */
(function () {
    'use strict';
    const ADMINS = ['XIY1FfjUDodaSBSGema6NgixKRs1', 'n0XOUeFku1SxKWbrPWsA0V86kfc2'];
    const DESC = 'Acá encontrarás las novedades de todo el ecosistema de Pichisoft. Las dividimos según más nuevas y también puedes poner los filtros “Hace 3 días”, “Hace una semana”, “Hace un mes”, “Hace 3 meses”, “Hace 6 meses”, “Hace 1 año” y “Hace más de un año”.';
    /* [texto, hasta cuántos días]. Cada filtro excluye a los anteriores */
    const TIEMPOS = [['Hace 3 días', 3], ['Hace una semana', 7], ['Hace un mes', 30], ['Hace 3 meses', 90], ['Hace 6 meses', 182], ['Hace 1 año', 365], ['Hace más de un año', Infinity]];
    const TIPOS = [['Todas', [0, 1, 2, 3, 4, 5, 6]], ['Nuevas', [0, 1, 2]], ['Hace un tiempo', [3]], ['Viejas', [4, 5]], ['Muy viejas', [6]]];
    const EMOJIS = '😀 😂 😍 😎 🤔 😮 😢 🥳 👍 👎 👏 🙌 🙏 💪 👀 ❤️ 💛 💚 💙 🔥 ✨ ⭐ 🎉 🎁 🎄 🚀 🆕 ✅ ❌ ⚠️ 📢 📌 📅 🛠️ 🐞 🔒 💡 📱 💻 🎮 ♟️ 🐍 🪙 🏆 🐣'.split(' ');

    const css = `
#nv-link{display:block;margin:0 auto 26px;background:none;border:0;padding:4px 2px;cursor:pointer;font:bold 1.35rem "Times New Roman",serif;letter-spacing:.06em;color:var(--gold,#d4af37);text-decoration:underline transparent;text-underline-offset:6px;transition:color .2s,text-decoration-color .2s}
#nv-link:hover,#nv-link:focus-visible{color:var(--gold2,#f1d98a);text-decoration-color:currentColor}
html.tema-claro #nv-link:hover,body.psc-claro #nv-link:hover{color:var(--gold2,#593a00)}
.nv{--nbg:var(--cbg,#181818);--ntx:var(--ctxt,#f5f5f5);--card:color-mix(in srgb,var(--ntx) 6%,var(--nbg));--ln:color-mix(in srgb,var(--gold,#d4af37) 40%,transparent);position:fixed;inset:0;z-index:1000000;overflow:auto;background:var(--nbg);color:var(--ntx);padding:22px max(16px,4vw) 60px;box-sizing:border-box;font:16px/1.6 Arial,sans-serif}
html.tema-claro .nv,body.psc-claro:not(.psc-own-tema_custom) .nv{--nbg:#d5d9e0;--ntx:#111827}
body:has(.nv) #pichisoft-topbar{visibility:hidden}
.nv h1{font:bold clamp(1.7rem,5vw,2.8rem)/1.2 Verdana,sans-serif;color:var(--gold2,#f1d98a);margin:14px 0 8px}
.nv h2{font:bold 1.25rem Verdana,sans-serif;color:var(--gold2,#f1d98a);margin:30px 0 12px}
.nv h3{font:bold 1.1rem/1.35 Verdana,sans-serif;margin:8px 0;overflow-wrap:anywhere}
.nv-desc{font-size:.92rem;max-width:75ch;opacity:.85}
.nv button,.nv input,.nv select{font:inherit;color:inherit}
.nv-b{background:var(--card);border:1px solid var(--ln);border-radius:8px;padding:6px 12px;cursor:pointer;font-size:.85rem!important}
.nv-b:hover,.nv-b.on{background:var(--gold,#d4af37);color:var(--on-gold,#111)!important}
.nv-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}
.nv-grid{display:flex;flex-wrap:wrap;gap:16px}
.nv-card{flex:1 1 290px;max-width:390px;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--ln);border-top:3px solid var(--gold,#d4af37);border-radius:18px;padding:16px;box-sizing:border-box;min-width:0}
.nv-prev{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;margin:0 0 12px;overflow-wrap:anywhere}
.nv-by{display:flex;align-items:center;gap:8px;font-size:.8rem}
.nv-av{width:28px;height:28px;border-radius:50%;object-fit:cover;background:var(--ln)}
.nv-pie{margin-top:auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:.78rem}
.nv-ic{background:none;border:0;cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:4px}
.nv-ic i{display:block;width:20px;height:20px;background:currentColor;opacity:.45}
.nv-ic.on i{background:var(--gold,#d4af37);opacity:1}
.nv-heart i{clip-path:path('M10 18C4 13 1 10 1 6.500C1 1 8 0 10 5C12 0 19 1 19 6.500C19 10 16 13 10 18Z')}
.nv-like i{clip-path:path('M1 9H5V19H1ZM6 9L10 1C13 1 13 4 12 8H18C20 8 19 11 18 11C20 12 19 14 17 14C19 15 18 17 16 17C17 19 15 19 13 19H6Z')}
.nv-art{max-width:800px;margin:0 auto;padding:22px 0;border-bottom:1px solid var(--ln);overflow-wrap:anywhere}
.nv-art img.nv-foto{display:block;max-width:100%;border-radius:12px;margin:12px 0}
.nv-back{position:sticky;top:0;float:right;width:44px;height:44px;border-radius:50%;background:var(--card);border:1.5px solid var(--gold,#d4af37);cursor:pointer;z-index:2}
.nv-back::before{content:"";position:absolute;left:16px;top:15px;width:11px;height:11px;border:solid var(--gold2,#f1d98a);border-width:0 0 3px 3px;transform:rotate(45deg)}
.nv-back::after{content:attr(data-tip);position:absolute;right:52px;top:9px;white-space:nowrap;font-size:.75rem;background:var(--nbg);border:1px solid var(--ln);border-radius:6px;padding:2px 8px;opacity:0;pointer-events:none}
.nv-back:hover::after,.nv-back:focus-visible::after{opacity:1}
.nv-in{width:100%;box-sizing:border-box;background:var(--card);border:1px solid var(--ln);border-radius:8px;padding:10px}
.nv select option{color:#111}
.nv-ed{min-height:220px;margin:8px 0}`;

    const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
    const btn = (txt, fn, c) => { const b = el('button', c || 'nv-b', txt); b.type = 'button'; b.onclick = fn; return b; };
    const aviso = m => window.psToast ? psToast(m) : alert(m);
    const FB = () => window.PichisoftFirebase;
    const uid = () => { const u = FB() && FB().auth.currentUser; return u && u.emailVerified && window.Pichisoft && Pichisoft.user ? u.uid : null; };
    const admin = () => ADMINS.includes(uid());
    const favs = () => Pichisoft.getData('PichonApps', 'novFavs', []) || [];
    const fecha = d => d.toLocaleString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const tramo = p => { const d = (Date.now() - p.fecha) / 864e5; return TIEMPOS.findIndex(t => d <= t[1]); };

    let lista = [], panel = null, fTiempo = -1, fTipo = 0;

    /* Deja solo el formato permitido (evita código malicioso) */
    function limpiar(html) {
        const src = new DOMParser().parseFromString(html || '', 'text/html').body, out = el('div');
        (function copiar(de, a) {
            de.childNodes.forEach(n => {
                if (n.nodeType === 3) return a.append(n.textContent);
                if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.tagName)) return;
                if (!/^(B|STRONG|I|EM|U|S|STRIKE|FONT|BR|DIV|P)$/.test(n.tagName)) return copiar(n, a);
                const c = el(n.tagName);
                if (n.tagName === 'FONT') ['face', 'color', 'size'].forEach(k => { if (n.hasAttribute(k)) c.setAttribute(k, n.getAttribute(k)); });
                a.append(c); copiar(n, c);
            });
        })(src, out);
        return out.innerHTML;
    }
    const plano = html => { const d = el('div'); d.innerHTML = limpiar(html).replace(/<br>|<\/div>|<\/p>/g, '$& '); return d.textContent; };

    async function cargar() {
        for (let i = 0; !FB() && i < 50; i++) await new Promise(r => setTimeout(r, 100));
        const f = FB(), s = await f.getDocs(f.query(f.collection(f.db, 'novedades'), f.orderBy('ts', 'desc')));
        lista = s.docs.map(d => ({ id: d.id, ...d.data(), fecha: d.data().ts.toDate() }));
    }

    function autor(p) {
        const d = el('div', 'nv-by'), i = el('img', 'nv-av');
        i.alt = ''; if (p.foto) i.src = p.foto;
        d.append('Por:', i, el('b', '', p.nombre));
        return d;
    }
    function acciones(p) {
        const d = el('div', 'nv-pie'), likes = p.likes || {};
        const n = () => Object.values(likes).filter(Boolean).length;
        const like = btn('', async () => {
            const u = uid(); if (!u) return aviso('Iniciá sesión para dar like.');
            const v = !likes[u], f = FB();
            try { await f.updateDoc(f.doc(f.db, 'novedades', p.id), { ['likes.' + u]: v }); p.likes = likes; likes[u] = v; pintarLista(); if (d.closest('.nv-ver')) d.replaceWith(acciones(p)); }
            catch (e) { console.error(e); aviso('No se pudo guardar el like.'); }
        }, 'nv-ic nv-like' + (likes[uid()] ? ' on' : ''));
        like.append(el('i'), String(n())); like.setAttribute('aria-label', 'Me gusta');
        const es = favs().includes(p.id);
        const fav = btn('', () => {
            const a = favs();
            Pichisoft.setData('PichonApps', 'novFavs', a.includes(p.id) ? a.filter(x => x !== p.id) : [...a, p.id]);
            pintarLista(); if (d.closest('.nv-ver')) d.replaceWith(acciones(p));
        }, 'nv-ic nv-heart' + (es ? ' on' : ''));
        fav.append(el('i')); fav.setAttribute('aria-label', es ? 'Quitar de favoritas' : 'Añadir a favoritas');
        d.append(like, fav, el('span', '', fecha(p.fecha)));
        if (admin()) d.append(btn('Editar', () => editor(p)), btn('Eliminar', async () => {
            if (!await psConfirm('¿Eliminar “' + p.titulo + '”?', { si: 'Eliminar' })) return;
            try { const f = FB(); await f.deleteDoc(f.doc(f.db, 'novedades', p.id)); lista = lista.filter(x => x !== p); d.closest('.nv-ver')?.remove(); pintarLista(); }
            catch (e) { console.error(e); aviso('No se pudo eliminar.'); }
        }));
        return d;
    }
    function articulo(p) {
        const a = el('article', 'nv-art'), c = el('div');
        c.innerHTML = limpiar(p.html);
        a.append(autor(p), el('h3', '', p.titulo));
        if (p.img) { const i = el('img', 'nv-foto'); i.src = p.img; i.alt = ''; a.append(i); }
        a.append(c, acciones(p));
        return a;
    }
    function card(p) {
        const c = el('div', 'nv-card'), t = el('p', 'nv-prev', plano(p.html));
        const mas = btn('Ver más', () => { const v = capa('Salir de la novedad'); v.classList.add('nv-ver'); v.append(articulo(p)); });
        mas.style.cssText = 'align-self:flex-start;margin-bottom:10px';
        c.append(autor(p), el('h3', '', (p.img ? '(Foto) ' : '') + p.titulo), t, mas, acciones(p));
        requestAnimationFrame(() => { mas.hidden = !p.img && t.scrollHeight <= t.clientHeight + 1; });
        return c;
    }

    function capa(tip) {
        const o = el('div', 'nv'), v = btn('', () => { o.remove(); if (o === panel) { panel = null; document.documentElement.style.overflow = ''; } }, 'nv-back');
        o.setAttribute('role', 'dialog'); v.dataset.tip = tip; v.setAttribute('aria-label', tip);
        o.append(v); document.body.append(o); v.focus();
        return o;
    }

    function pintarLista() {
        if (!panel) return;
        const z = panel.querySelector('.nv-zona'); z.textContent = '';
        const cfg = Pichisoft.getDeviceData('PichonApps', 'cfg', {}), f = favs();
        let ver = lista.filter(p => { const t = tramo(p); return (fTiempo < 0 || t === fTiempo) && TIPOS[fTipo][1].includes(t); });
        if (!ver.length) return z.append(el('p', '', 'No hay novedades que coincidan con estos criterios de búsqueda.'));
        const mias = ver.filter(p => f.includes(p.id));
        if (!Pichisoft.user || cfg.novFavPrimero !== false) ver = [...mias, ...ver.filter(p => !f.includes(p.id))];
        const grilla = (titulo, arr) => { const g = el('div', 'nv-grid'); g.append(...arr.map(card)); z.append(el('h2', '', titulo), g); };
        if (mias.length) grilla('Novedades favoritas', mias);
        grilla('Todas las novedades', ver);
        z.append(el('h2', '', 'Para leer completas'), ...ver.map(articulo));
    }
    function filtros() {
        const w = panel.querySelector('.nv-filtros'); w.textContent = '';
        const r1 = el('div', 'nv-row'), r2 = el('div', 'nv-row');
        r1.append('Cuándo:', ...TIEMPOS.map((t, i) => btn(t[0], () => { fTiempo = fTiempo === i ? -1 : i; filtros(); pintarLista(); }, 'nv-b' + (fTiempo === i ? ' on' : ''))));
        r2.append('Tipo:', ...TIPOS.map((t, i) => btn(t[0], () => { fTipo = i; filtros(); pintarLista(); }, 'nv-b' + (fTipo === i ? ' on' : ''))));
        w.append(r1, r2);
    }

    async function abrir() {
        if (panel) return;
        fTiempo = -1; fTipo = 0;
        panel = capa('Volver atrás'); document.documentElement.style.overflow = 'hidden';
        const z = el('div', 'nv-zona', 'Cargando novedades...'), h = el('div');
        h.append(el('h1', '', 'Novedades en Pichisoft'), el('p', 'nv-desc', DESC));
        if (admin()) h.append(btn('Publicar novedad', () => editor()));
        panel.append(h, el('div', 'nv-filtros'), z); filtros();
        try { if (!lista.length) await cargar(); pintarLista(); }
        catch (e) { console.error(e); z.textContent = 'No se pudieron cargar las novedades. Volvé atrás e intentá de nuevo.'; }
    }

    /* Editor de administradores */
    function editor(p) {
        const o = capa('Cancelar y volver'), t = el('input', 'nv-in'), ed = el('div', 'nv-in nv-ed'), barra = el('div', 'nv-row');
        t.placeholder = 'Título'; t.maxLength = 120; t.value = p ? p.titulo : '';
        ed.contentEditable = true; ed.innerHTML = limpiar(p && p.html);
        ed.onpaste = e => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); };
        let rango = null, enTitulo = false, img = (p && p.img) || '';
        const guardaSel = () => { const s = getSelection(); if (s.rangeCount && ed.contains(s.anchorNode)) rango = s.getRangeAt(0).cloneRange(); };
        ed.onkeyup = ed.onmouseup = ed.onblur = ed.ontouchend = guardaSel;
        ed.onfocus = () => enTitulo = false; t.onfocus = () => enTitulo = true;
        const cmd = (c, v) => { ed.focus(); if (rango) { const s = getSelection(); s.removeAllRanges(); s.addRange(rango); } document.execCommand(c, false, v); guardaSel(); };
        const boton = (txt, fn, estilo) => { const b = btn(txt, fn); b.style.cssText = estilo || ''; b.onmousedown = e => e.preventDefault(); return b; };
        const lista2 = (nombre, ops, c) => {
            const s = el('select', 'nv-b'); s.add(new Option(nombre, ''));
            ops.forEach(([n, v]) => s.add(new Option(n, v)));
            s.onchange = () => { if (s.value) cmd(c, s.value); s.value = ''; };
            return s;
        };
        const color = el('input'); color.type = 'color'; color.value = '#d4af37'; color.title = 'Color de letra'; color.onchange = () => cmd('foreColor', color.value);
        const emojis = el('div', 'nv-row'); emojis.hidden = true;
        emojis.append(...EMOJIS.map(x => boton(x, () => {
            if (enTitulo) t.setRangeText(x, t.selectionStart, t.selectionEnd, 'end'); else cmd('insertText', x);
        })));
        barra.append(
            lista2('Fuente', ['Arial', 'Verdana', 'Georgia', 'Times New Roman', 'Trebuchet MS'].map(x => [x, x]), 'fontName'),
            lista2('Tamaño', [['Chico', 2], ['Normal', 3], ['Grande', 5], ['Enorme', 6]], 'fontSize'),
            color,
            boton('Negrita', () => cmd('bold'), 'font-weight:bold'),
            boton('Cursiva', () => cmd('italic'), 'font-style:italic'),
            boton('Subrayado', () => cmd('underline'), 'text-decoration:underline'),
            boton('Tachado', () => cmd('strikeThrough'), 'text-decoration:line-through'),
            boton('Monoespaciado', () => cmd('fontName', 'monospace'), 'font-family:monospace'),
            boton('Emojis', () => emojis.hidden = !emojis.hidden));
        const file = el('input'); file.type = 'file'; file.accept = 'image/*';
        const estado = el('span', '', img ? 'Ya tiene foto.' : '');
        file.onchange = () => {
            if (!file.files[0]) return;
            const im = new Image(), url = URL.createObjectURL(file.files[0]);
            im.onload = () => {
                const k = Math.min(1, 800 / Math.max(im.width, im.height)), c = el('canvas');
                c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
                img = c.toDataURL('image/jpeg', .7); estado.textContent = 'Foto lista.'; URL.revokeObjectURL(url);
            };
            const r = new FileReader(); r.onload = () => im.src = r.result; r.readAsDataURL(file.files[0]);
        };
        const quitar = boton('Quitar foto', () => { img = ''; file.value = ''; estado.textContent = ''; });
        const guardar = btn(p ? 'Guardar cambios' : 'Publicar', async () => {
            const titulo = t.value.trim(), html = limpiar(ed.innerHTML);
            if (!titulo || !plano(html).trim()) return aviso('Completá el título y el contenido.');
            if (html.length > 20000 || img.length > 700000) return aviso('El texto o la foto son demasiado grandes.');
            guardar.disabled = true;
            try {
                const f = FB(), datos = { titulo, html, img };
                if (p) await f.updateDoc(f.doc(f.db, 'novedades', p.id), datos);
                else await f.addDoc(f.collection(f.db, 'novedades'), { ...datos, uid: uid(), nombre: Pichisoft.user.name, foto: Pichisoft.user.photo || '', likes: {}, ts: new Date() });
                o.remove(); document.querySelector('.nv-ver')?.remove(); await cargar();
                if (!p && lista.length >= 50) {
                    try {
                        await Promise.all(lista.slice(30).map(n => f.deleteDoc(f.doc(f.db, 'novedades', n.id))));
                        await cargar();
                    } catch (e) { console.error(e); aviso('No se pudieron borrar las novedades viejas.'); }
                }
                pintarLista();
                aviso(p ? 'Novedad actualizada.' : 'Novedad publicada.');
            } catch (e) { console.error(e); aviso('No se pudo guardar. Revisá las reglas de Firestore.'); guardar.disabled = false; }
        });
        const foto = el('div', 'nv-row'); foto.append('Foto:', file, quitar, estado);
        o.append(el('h1', '', p ? 'Editar novedad' : 'Publicar novedad'), t, barra, emojis, ed, foto, guardar);
    }

    const st = el('style'); st.textContent = css; document.head.append(st);
    const link = btn('Novedades', abrir, 'nv-l'); link.id = 'nv-link';
    document.querySelector('.ps-info')?.prepend(link);
})();
