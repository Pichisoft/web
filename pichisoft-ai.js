/* =====================================================================
   PICHISOFT AI · la rAI
   <script src="pichisoft-ai.js"></script> al final del <body>
   - Todo lo que el usuario escribe lo responde Gemini (vía Worker).
   - ACCIONES_RAPIDAS: botones con respuestas fijas. FORMULARIO: preguntas encadenadas.
   - Chats guardados en el navegador y sincronizados con Firestore (users/{uid}/data/rai_*).

   CLAVES de ACCIONES_RAPIDAS (una por línea):
     boton: nombre del botón        id: nombre       ir: id (reutiliza otra respuesta)
     dice: lo que "dice" el usuario  responde: texto  pensando: 5   paso: texto
     atajo: texto (botón dentro de una respuesta; se escribe [texto] en responde:)
     ia: texto   (el atajo se lo manda a Gemini como mensaje)
     formulario: iniciar   (el atajo inicia el formulario)
   FORMATO: # Título  ## Subtítulo  - lista  **negrita**  *cursiva*  ~mono~
            [Texto](https://url)  [Texto](gmail)  {panel:faq}  {copiar:texto}  {usuario} {hora} {fecha}
   IMPORTANTE: dentro de las cajas NO uses ` ni \ ni la secuencia $ {
   ===================================================================== */
(function () {
    'use strict';
    if (window.PichisoftAI) return;

    const CFG = {
        workerUrl: "https://rai-pichisoft.rainierodaniele.workers.dev/",
        nombre: 'rAI',
        descripcion: 'Pregúntale a la rAI lo que quieras: de Pichisoft o de cualquier tema.',
        tooltip: 'Chat con la rAI',
        placeholder: 'Escribe tu mensaje…',
        bienvenida: [
            '¡Hola, {usuario}! Soy la **rAI**, la asistente de Pichisoft.',
            'Pregúntame lo que quieras, de Pichisoft o de cualquier tema. También puedes tocar un botón de abajo.'
        ],
        pensandoMs: 3000,
        caracteresPorSegundo: 140,
        email: 'contacto@pichisoft.cc'
    };

    const ACCIONES_RAPIDAS = `

boton: Sobre la rAI
id: rai
dice: Quiero saber acerca de la rAI.
pensando: 4
paso: Buscando información sobre la rAI
paso: Formulando respuesta...
responde: ¡Hola! Por supuesto, aquí tienes información sobre la rAI.
---
# La rAI
---
La rAI es la asistente de Pichisoft: conoce Pichisoft y sus apps, te ayuda a contactar al equipo y también puede conversar contigo de cualquier tema. Escríbele lo que quieras.
¿Quieres [saber acerca de Pichisoft]?

atajo: saber acerca de Pichisoft
dice: Quiero saber acerca de Pichisoft.
ir: pichisoft


boton: Trabaja con nosotros
id: postular
dice: Quiero trabajar con Pichisoft.
pensando: 5
paso: El usuario quiere postularse en el equipo Pichisoft, tendría que prepararme para hacerle un formulario.
paso: Formulando respuesta...
responde: ¡Hola! Perfecto.
Dime si quieres que te [cree un formulario] para que te postules al Equipo Pichisoft.

atajo: cree un formulario
dice: Haceme un formulario por favor.
pensando: 12
paso: Permitir acceso a ser Admin
paso: Interpretando nombre de usuario
paso: Interpretando UID
paso: Preparando preguntas
paso: Creando un formulario
paso: Compartiendo formulario...
formulario: iniciar
responde: Perfecto. Te haré unas preguntas para sumarte al Equipo Pichisoft.


boton: Comunícate con nosotros
id: contacto
dice: Quiero comunicarme con el Equipo Pichisoft.
pensando: 4
paso: El usuario quiere comunicarse con nosotros. Necesito averiguar el email de Pichisoft.
paso: Compartiendo email
paso: Formulando respuesta...
responde: ¡Hola! Por supuesto, comunícate aquí: **[contacto@pichisoft.cc](gmail)**.
¿Quieres que te ayude a redactar el mensaje? Toca [Sí, ayúdame] o cuéntame de qué trata.

atajo: Sí, ayúdame
dice: Sí, quiero que me ayudes a redactar el mensaje.
ia: Quiero escribirle un email al Equipo Pichisoft. Ayúdame a redactarlo.


boton: Sobre Pichisoft
id: pichisoft
dice: Quiero saber acerca de Pichisoft.
pensando: 5
paso: El usuario quiere saber más acerca de Pichisoft. Debería ofrecerme para más ayuda, quizás ofreciéndole que lea nuestros paneles aquí mismo.
paso: Buscando información sobre Pichisoft
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes información sobre Pichisoft:
---
# Pichisoft
---
Pichisoft es la página independiente que administra **todo** PichonApps y sus aplicaciones y juegos. Fue creada el 10 de mayo de 2026.
¿Quieres que [te pase los links a sus paneles]?

atajo: te pase los links a sus paneles
id: paneles
dice: Sí, por favor. Quiero que me pases los links para ver sus paneles.
pensando: 5
paso: Recopilando información sobre cada panel
paso: Creando links para los paneles
paso: Formulando respuesta...
responde: ¡Por supuesto! Aquí tienes los links a los paneles de Pichisoft.
---
**Sobre nosotros:** {panel:sobre}

**Preguntas frecuentes:** {panel:faq}

**Información general:** {panel:info}

**Nuestras reglas:** {panel:reglas}

**Política de Privacidad:** {panel:privacidad}

**Política de Cookies:** {panel:cookies}

**Ayuda:** {panel:ayuda}

**Consola:** {panel:consola}

**PichiCoins:** {panel:coins}

**Configuración:** {panel:config}

**Traducir:** {panel:traducir}

**Mensajería:** {panel:mensajeria}

**Compartir:** {panel:compartir}

`;

    const FORMULARIO = `

pensando: 1.5
asunto: Postulación al Equipo Pichisoft
final: ¡Has pasado nuestro test! Ya puedes [enviar el formulario al Equipo Pichisoft](formulario). ¡Suerte y felicidades!

pregunta: ¿Te caracterizas por...?
opcion: Atención al cliente
dice: Me caracterizo por la atención al cliente.
opcion: Administración de cuentas
dice: Me caracterizo por la administración de cuentas.
opcion: Solución de problemas
dice: Me caracterizo por la solución de problemas.
opcion: Una mezcla de todo eso
dice: Me caracterizo por una mezcla de todo eso.

pregunta: Aproximadamente, ¿desde hace cuánto tiempo usas Pichisoft?
opcion: Menos de 1 mes
dice: Desde hace menos de 1 mes.
rechazo: Lo siento, no puedes ser admin de Pichisoft con una experiencia de menos de 1 mes.
opcion: Entre 1 y 3 meses
dice: Desde hace entre 1 y 3 meses.
opcion: Entre 3 y 6 meses
dice: Desde hace entre 3 y 6 meses.
opcion: Hace más de 6 meses
dice: Desde hace más de 6 meses.

pregunta: ¿Con qué frecuencia usas Pichisoft?
opcion: Todos los días
dice: Uso Pichisoft todos los días.
opcion: Varias veces por semana
dice: Uso Pichisoft varias veces por semana.
opcion: Una vez por semana
dice: Uso Pichisoft una vez por semana.
opcion: Casi nunca
dice: No suelo usar Pichisoft.
rechazo: Lo siento, tienes que usar frecuentemente Pichisoft (o al menos una vez por semana) para que puedas postularte a nuestro Equipo.

pregunta: ¿Cuánto tiempo a la semana podrías dedicar al Equipo Pichisoft?
opcion: Menos de 2 horas
dice: Podría dedicarle menos de 2 horas a la semana.
opcion: Entre 2 y 5 horas
dice: Podría dedicarle entre 2 y 5 horas.
opcion: Entre 5 y 10 horas
dice: Podría dedicarle entre 5 y 10 horas.
opcion: Más de 10 horas
dice: Podría dedicarle más de 10 horas a la semana.

pregunta: ¿Qué parte de Pichisoft conoces mejor?
opcion: PichonApps y sus apps
dice: Conozco mejor PichonApps y sus apps.
opcion: PichiCoins y temas
dice: Conozco mejor los PichiCoins y sus temas.
opcion: Mensajería y comunidad
dice: Conozco mejor la Mensajería y comunidad.
opcion: Cuentas y configuración
dice: Conozco mejor las cuentas y configuración.
opcion: Una mezcla de todo.
dice: Conozco todo.

pregunta: ¿Has ayudado antes a otros usuarios con algún problema?
opcion: Sí, muchas veces
dice: He ayudado muchas veces a otros usuarios con algún problema.
opcion: Sí, alguna vez
dice: He ayudado algunas veces a otros usuarios con algún problema.
opcion: Nunca, pero quiero hacerlo
dice: ¡Deseo ayudar a otros usuarios de Pichisoft!

pregunta: Si un usuario se queja con enojo, ¿qué harías?
opcion: Escucharlo con calma y buscar una solución
dice: Escucharlo con calma y buscar una solución.
opcion: Derivarlo a otro miembro del equipo
dice: Lo derivaría a otro miembro del equipo.
opcion: Pedirle que escriba su reclamo por email
dice: Le pediría que escriba su reclamo formalmente por email.
opcion: Ignorarlo hasta que se calme
dice: Lo ignoraría hasta que se calme.
rechazo: Esa no es la actitud que buscamos en el Equipo Pichisoft.

pregunta: ¿Aceptas mantener un lenguaje profesional, adecuado, respetuoso y formal ante cualquier usuario/admin de Pichisoft?
opcion: Sí, acepto.
dice: Sí, acepto.
opcion: No acepto.
dice: No acepto.
rechazo: Para formar parte del Equipo Pichisoft es obligatorio ser respetuoso ante los representantes de Pichisoft.

pregunta: ¿Aceptas cumplir Nuestras reglas y mantener la confidencialidad de los datos de los usuarios?
opcion: Sí, acepto
dice: Sí, acepto.
opcion: No acepto
dice: No acepto.
rechazo: Para formar parte del equipo es obligatorio aceptar las reglas y la confidencialidad.
`;

    /* ============ PANELES ============ */
    const q = s => () => { const e = document.querySelector(s); if (e) e.click(); };
    const PANELES = {
        config: { n: 'Configuración', run: q('#pGear') },
        traducir: { n: 'Traducir', run: () => window.PichisoftIdiomas ? window.PichisoftIdiomas.abrir() : q('#psi-btn')() },
        mensajeria: { n: 'Mensajería', run: () => window.PichisoftMensajeria && window.PichisoftMensajeria.abrir('chat') },
        compartir: { n: 'Compartir', run: q('#pf-share-btn') },
        coins: { n: 'PichiCoins', run: () => window.PichiCoins && window.PichiCoins.abrir() },
        sobre: { n: 'Sobre nosotros', run: q('.pf-btn[data-pf="sobre"]') },
        faq: { n: 'Preguntas frecuentes', run: q('.pf-btn[data-pf="faq"]') },
        info: { n: 'Información general', run: q('.pf-btn[data-pf="info"]') },
        reglas: { n: 'Nuestras reglas', run: q('.pf-btn[data-pf="reglas"]') },
        privacidad: { n: 'Política de Privacidad', run: q('.pf-btn[data-pf="privacidad"]') },
        cookies: { n: 'Política de Cookies', run: q('.pf-btn[data-pf="cookies"]') },
        ayuda: { n: 'Ayuda', run: q('.pf-btn[data-pf="ayuda"]') },
        consola: { n: 'Consola', run: () => window.PichisoftAtajos && window.PichisoftAtajos.consola() }
    };

    /* ============ ÍCONOS ============ */
    const ICON_AI = '<path d="M2 19 7.5 5 13 19"/><path d="M4 14.5h7"/><path d="M17 5v14"/><path d="M14.5 5h5"/><path d="M14.5 19h5"/>';
    const ICON_COPY = '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
    const ICON_SEND = '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>';
    const ICON_TRASH = '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>';
    const ICON_EDIT = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>';
    const ICON_DL = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>';

    /* =====================================================================
       MOTOR
       ===================================================================== */
    const GMAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + CFG.email;
    const mask = inner => 'url("data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>') + '")';
    const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const limpio = s => String(s == null ? '' : s).replace(/[\[\]{}*~`|\\]/g, '').trim();

    /* ---------- Lector de bloques ---------- */
    const KEY_RX = /^(\s*)(bot[oó]n|dice|responde|atajo|pensando|paso|formulario|id|ir|ia):[ \t]?(.*)$/i;
    function nodoNuevo(ind) {
        return {
            indent: ind, nombre: '', dice: null, resp: false, texto: [], pensandoMs: 0, pasos: [], atajos: [],
            iniciaForm: false, fn: null, ok: null, id: '', ir: '', ia: '', key: '', nohist: false
        };
    }
    function parsear(src) {
        const raices = [], pila = [];
        let cur = null;
        const top = () => pila[pila.length - 1];
        String(src).split(/\r?\n/).forEach(raw => {
            if (/^\s*\/\//.test(raw)) return;
            const m = raw.match(KEY_RX);
            if (!m) { if (raw.trim() && cur) cur.push(raw.trim()); return; }
            const ind = m[1].replace(/\t/g, '    ').length, key = m[2].toLowerCase().replace('ó', 'o'), val = m[3].trim();
            if (key === 'boton') { const n = nodoNuevo(ind); n.nombre = val; raices.push(n); pila.length = 0; pila.push(n); cur = null; return; }
            if (key === 'atajo') {
                if (!pila.length) return;
                while (pila.length > 1 && top().indent >= ind) pila.pop();
                const n = nodoNuevo(ind); n.nombre = val; top().atajos.push(n); pila.push(n); cur = null; return;
            }
            const t = top(); if (!t) return;
            cur = null;
            if (key === 'dice') t.dice = val;
            else if (key === 'responde') { t.resp = true; t.texto = []; if (val) t.texto.push(val); cur = t.texto; }
            else if (key === 'pensando') { const s = parseFloat(val.replace(',', '.')); t.pensandoMs = s > 0 ? s * 1000 : 0; }
            else if (key === 'paso') { if (val) t.pasos.push(val); }
            else if (key === 'formulario') t.iniciaForm = true;
            else if (key === 'id') t.id = val.toLowerCase();
            else if (key === 'ir') t.ir = val.toLowerCase();
            else if (key === 'ia') t.ia = val;
        });
        return raices;
    }

    /* ---------- Registro: ids (para "ir:") y claves estables (para restaurar atajos) ---------- */
    const ACCIONES = parsear(ACCIONES_RAPIDAS).filter(n => n.nombre);
    const REG = {}, REGK = {};
    const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
    (function reg(l) {
        l.forEach(n => {
            if (n.id) REG[n.id] = n;
            n.key = 'k' + hash(n.nombre + '|' + (n.dice || '') + '|' + n.texto.join('\n'));
            REGK[n.key] = n; reg(n.atajos);
        });
    })(ACCIONES);
    const SIN_CONFIGURAR = Object.assign(nodoNuevo(0), { texto: ['(Esta respuesta todavía no está configurada.)'], nohist: true });
    const recuperar = l => Object.keys(REGK).map(k => REGK[k]).find(n => n.texto.length && n.texto[0] === l[0]);

    /* ---------- Datos dinámicos ---------- */
    function dinamico(s) {
        return s.replace(/\{(usuario|nombre|hora|fecha)\}/g, (m, k) => {
            const d = new Date(), P = window.Pichisoft, nom = limpio(P && P.user && P.user.name);
            if (k === 'hora') return d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
            if (k === 'fecha') return d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
            return k === 'usuario' ? (nom || 'usuario') : (nom || '(TU-NOMBRE-DE-USUARIO-EXACTO)');
        });
    }

    /* ---------- Formulario ---------- */
    const FKEY = /^\s*(pregunta|opci[oó]n|dice|rechazo|final|asunto|pensando):[ \t]?(.*)$/i;
    function parsearForm(src) {
        const F = { preguntas: [], final: [], asunto: 'Postulación al Equipo Pichisoft', pensandoMs: 1500 };
        let qq = null, o = null, cur = null;
        String(src).split(/\r?\n/).forEach(raw => {
            if (/^\s*\/\//.test(raw)) return;
            const m = raw.match(FKEY);
            if (!m) { if (raw.trim() && cur) cur.push(raw.trim()); return; }
            const k = m[1].toLowerCase().replace('ó', 'o'), v = m[2].trim(); cur = null;
            if (k === 'asunto') F.asunto = v;
            else if (k === 'pensando') { const x = parseFloat(v.replace(',', '.')); if (x > 0) F.pensandoMs = x * 1000; }
            else if (k === 'final') { F.final = v ? [v] : []; cur = F.final; }
            else if (k === 'pregunta') { qq = { texto: v, opciones: [] }; o = null; F.preguntas.push(qq); }
            else if (k === 'opcion') { if (!qq) return; o = { nombre: v, dice: '', rechazo: [] }; qq.opciones.push(o); }
            else if (k === 'dice') { if (o) o.dice = v; }
            else if (k === 'rechazo') { if (o) { o.rechazo = v ? [v] : []; cur = o.rechazo; } }
        });
        F.preguntas = F.preguntas.filter(x => x.opciones.length);
        return F;
    }
    const FORM_DEF = parsearForm(FORMULARIO);
    let FORM = null;
    const nodoTexto = texto => Object.assign(nodoNuevo(0), { texto: texto, pensandoMs: FORM_DEF.pensandoMs, nohist: true });

    function urlFormulario() {
        const P = window.Pichisoft, u = (P && P.user) || {}, nombre = u.name || 'Usuario', uid = (P && P.uid) || 'No disponible';
        const L = ['Hola, Equipo Pichisoft. Dejo este formulario mío hecho por la rAI.', '', 'Nombre de usuario: ' + nombre, 'UID: ' + uid, ''];
        ((FORM && FORM.resp) || []).forEach((x, i) => { if (x) L.push('Pregunta ' + (i + 1) + ': ' + x.p, 'Respuesta: ' + x.r, ''); });
        L.push('Saludos cordiales,', nombre);
        return GMAIL + '&su=' + encodeURIComponent(FORM_DEF.asunto) + '&body=' + encodeURIComponent(L.join('\n'));
    }
    function iniciarForm() {
        if (!FORM_DEF.preguntas.length) { responder(nodoTexto(['(El formulario todavía no está configurado.)'])); return; }
        FORM = { resp: [], activo: true }; preguntar(0);
    }
    function preguntar(i) {
        const P = FORM_DEF.preguntas, qq = P[i];
        const n = nodoTexto(['## Pregunta ' + (i + 1) + ' de ' + P.length, qq.texto].concat(qq.opciones.map(o => '- [' + o.nombre + ']')));
        n.atajos = qq.opciones.map(o => {
            const a = nodoNuevo(0); a.nombre = o.nombre; a.dice = o.dice || o.nombre;
            a.ok = () => !!FORM && FORM.activo && FORM.resp.length === i;
            a.fn = () => elegir(i, o);
            return a;
        });
        responder(n);
    }
    function elegir(i, o) {
        FORM.resp[i] = { p: FORM_DEF.preguntas[i].texto, r: o.nombre };
        if (o.rechazo.length) { FORM = null; responder(nodoTexto(o.rechazo)); }
        else if (i + 1 < FORM_DEF.preguntas.length) preguntar(i + 1);
        else { FORM.activo = false; responder(nodoTexto(FORM_DEF.final)); }
    }

    /* ---------- Render de texto enriquecido (todo con textContent) ---------- */
    const RX = /\{(panel|copiar):([^}]*)\}|\[([^\]]+)\]\(([^)]+)\)|\[([^\]]+)\]|\*\*(.+?)\*\*|[`~]([^`~]+)[`~]|\*([^*]+)\*/;

    function copiar(txt, span) {
        const ok = () => { span.textContent = '¡Copiado!'; setTimeout(() => { span.textContent = 'Copiar'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok);
        else { const t = el('textarea'); t.value = txt; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (e) { } t.remove(); ok(); }
    }

    function inline(txt, dest, full, ctx) {
        const rx = new RegExp(RX.source, 'g');
        let last = 0, m;
        while ((m = rx.exec(txt))) {
            if (m.index > last) dest.append(txt.slice(last, m.index));
            last = rx.lastIndex;
            if ((m[1] || m[3] || m[5]) && !full) { dest.append(m[0]); continue; }
            if (m[1] === 'panel') {
                const p = m[2].split('|'), k = p[0].trim(), info = PANELES[k];
                if (!info) { dest.append(m[0]); continue; }
                const b = el('button', 'pai-chipb pai-panelb', ((p[1] || '').trim() || info.n));
                b.type = 'button'; b.onclick = () => abrirPanel(k); dest.append(b);
            } else if (m[1] === 'copiar') {
                const w = el('span', 'pai-copy'), c = el('code', null, m[2].trim()), b = el('button', 'pai-copyb'), i = el('i', 'pai-ico'), s = el('span', null, 'Copiar');
                b.type = 'button'; i.style.setProperty('--ic', mask(ICON_COPY)); b.append(i, s);
                b.onclick = () => copiar(m[2].trim(), s);
                w.append(c, b); dest.append(w);
            } else if (m[3]) {
                let href = m[4].trim();
                href = href === 'gmail' ? GMAIL : href === 'formulario' ? urlFormulario() : href.replace(/\s/g, '%20');
                if (/^https?:\/\//i.test(href)) {
                    const a = el('a', null, m[3]); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; dest.append(a);
                } else dest.append(m[0]);
            } else if (m[5]) {
                const at = ctx && ctx.atajos.find(a => norm(a.nombre) === norm(m[5]));
                if (at) { const b = el('button', 'pai-chipb', m[5]); b.type = 'button'; b.onclick = () => enviarNodo(at); dest.append(b); }
                else dest.append(m[0]);
            } else if (m[6] != null) { const s = el('strong'); inline(m[6], s, full, ctx); dest.append(s); }
            else if (m[7] != null) dest.append(el('code', 'pai-mono', m[7]));
            else if (m[8] != null) { const s = el('em'); inline(m[8], s, full, ctx); dest.append(s); }
        }
        if (last < txt.length) dest.append(txt.slice(last));
    }

    function bloques(L, dest, ctx) {
        let i = 0;
        while (i < L.length) {
            const l = L[i];
            if (/^\s*\|/.test(l)) {
                const filas = [];
                while (i < L.length && /^\s*\|/.test(L[i])) { filas.push(L[i]); i++; }
                const t = el('table', 'pai-tbl'); let primera = true;
                filas.forEach(f => {
                    if (/^[\s|:-]+$/.test(f) && f.indexOf('-') !== -1) return;
                    const tr = el('tr');
                    f.trim().replace(/^\||\|$/g, '').split('|').forEach(c => { const td = el(primera ? 'th' : 'td'); inline(c.trim(), td, true, ctx); tr.append(td); });
                    primera = false; t.append(tr);
                });
                dest.append(t); continue;
            }
            if (/^\s*[-*•]\s+/.test(l)) {
                const ul = el('ul', 'pai-ul');
                while (i < L.length && /^\s*[-*•]\s+/.test(L[i])) { const li = el('li'); inline(L[i].replace(/^\s*[-*•]\s+/, ''), li, true, ctx); ul.append(li); i++; }
                dest.append(ul); continue;
            }
            i++;
            if (!l.trim()) continue;
            if (/^---+$/.test(l.trim())) { dest.append(el('div', 'pai-gap', '\u00a0')); continue; }
            let d;
            if (/^#{2,6}\s+/.test(l)) { d = el('div', 'pai-t2'); inline(l.replace(/^#{2,6}\s+/, ''), d, true, ctx); }
            else if (/^#\s+/.test(l)) { d = el('div', 'pai-t1'); inline(l.replace(/^#\s+/, ''), d, true, ctx); }
            else { d = el('div', 'pai-p'); inline(l, d, true, ctx); }
            dest.append(d);
        }
    }

    /* ---------- Escritura progresiva ---------- */
    function revelar(root) {
        return new Promise(res => {
            const nodos = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            while (w.nextNode()) { const n = w.currentNode, a = Array.from(n.data); nodos.push({ n, a, k: 0 }); }
            root.querySelectorAll('*').forEach(e => e.classList.add('pai-x'));
            nodos.forEach(o => { o.n.data = ''; });
            let i = 0, acc = 0, prev = performance.now();
            const mostrar = n => { for (let p = n.parentNode; p && p !== root; p = p.parentNode) if (p.classList) p.classList.remove('pai-x'); };
            function frame(now) {
                acc += (now - prev) / 1000 * CFG.caracteresPorSegundo; prev = now;
                let k = Math.floor(acc); acc -= k;
                while (k > 0 && i < nodos.length) {
                    const o = nodos[i];
                    if (o.k === 0) mostrar(o.n);
                    const take = Math.min(o.a.length - o.k, k);
                    o.n.data += o.a.slice(o.k, o.k + take).join(''); o.k += take; k -= take;
                    if (o.k >= o.a.length) i++;
                }
                log.scrollTop = log.scrollHeight;
                if (i < nodos.length) requestAnimationFrame(frame); else res();
            }
            requestAnimationFrame(frame);
        });
    }

    /* ---------- "Pensando..." ---------- */
    function pensar(holder, n) {
        const ms = n.pensandoMs || CFG.pensandoMs, pasos = n.pasos;
        const wrap = el('div', 'pai-think'); holder.append(wrap);
        log.scrollTop = log.scrollHeight;
        if (!pasos.length) {
            wrap.append(el('span', 'pai-live', 'Pensando...'));
            return new Promise(r => setTimeout(() => { wrap.remove(); r(); }, ms));
        }
        const b = el('button', 'pai-think-b'), t = el('span', 'pai-live', 'Pensando...'), lista = el('div', 'pai-steps');
        b.type = 'button'; b.append(t); wrap.append(b, lista);
        b.onclick = () => { lista.classList.toggle('open'); b.classList.toggle('open'); log.scrollTop = log.scrollHeight; };
        const tms = [];
        pasos.forEach((s, i) => tms.push(setTimeout(() => { lista.append(el('div', null, s)); }, Math.floor(ms * i / pasos.length))));
        return new Promise(r => setTimeout(() => {
            tms.forEach(clearTimeout);
            if (lista.children.length < pasos.length) { lista.textContent = ''; pasos.forEach(s => lista.append(el('div', null, s))); }
            t.className = ''; t.textContent = 'Pensó durante ' + Math.round(ms / 1000) + ' s';
            r();
        }, ms));
    }

    /* ================= ALMACENAMIENTO: local + Firestore ================= */
    const MAX_CHATS = 30, MAX_MSGS = 120;
    const FB = () => window.PichisoftFirebase;
    const uidK = () => { const f = FB(); return (f && f.auth && f.auth.currentUser && f.auth.currentUser.uid) || (window.Pichisoft && window.Pichisoft.uid) || 'anon'; };
    const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { } };
    const nubeOk = () => { const f = FB(); return !!(f && f.db && f.auth && f.auth.currentUser && f.doc && f.setDoc && f.deleteDoc); };
    const dref = id => { const f = FB(); return f.doc(f.db, 'users', f.auth.currentUser.uid, 'data', 'rai_' + id); };

    let CH = null, nubeLista = false, ultNube = 0, tSync = null, ultUser = '';
    const KC = () => 'pai_chats_' + uidK();
    const act = () => CH.chats.find(c => c.id === CH.act);
    const nuevoId = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const guardar = () => { CH.v = 2; lsSet(KC(), JSON.stringify(CH)); };

    function sucio(id) {
        const c = CH.chats.find(x => x.id === id);
        if (c) { c.rv = (c.rv || 0) + 1; c.mt = Date.now(); }
        if (CH.dirty.indexOf(id) === -1) CH.dirty.push(id);
        guardar(); programarSync();
    }
    function programarSync() { if (!nubeLista) return; clearTimeout(tSync); tSync = setTimeout(sincronizarNube, 1500); }

    async function sincronizarNube() {
        if (!CH || !nubeOk()) return;
        const f = FB();
        for (const id of CH.del.slice()) {
            try { await f.deleteDoc(dref(id)); CH.del = CH.del.filter(x => x !== id); }
            catch (e) { console.warn('[rAI] No se pudo borrar en la nube:', e && e.code); }
        }
        for (const id of CH.dirty.slice()) {
            const c = CH.chats.find(x => x.id === id);
            if (!c || !c.msgs.length) { CH.dirty = CH.dirty.filter(x => x !== id); continue; }
            const rv = c.rv;
            try {
                await f.setDoc(dref(id), {
                    rai: true, id: c.id, t: c.t, auto: !!c.auto, ts: c.ts, mt: c.mt || Date.now(),
                    msgs: JSON.stringify(c.msgs), hist: JSON.stringify(c.hist)
                });
                if (c.rv === rv) CH.dirty = CH.dirty.filter(x => x !== id);
            } catch (e) { console.warn('[rAI] No se pudo sincronizar (¿email sin verificar?):', e && e.code); }
        }
        if (CH) guardar();
    }

    async function cargarNube() {
        const f = FB();
        ultNube = Date.now();
        try {
            if (!nubeOk() || !f.getDocs || !f.query || !f.where || !f.collection) return;
            const uid = CH.uid;
            const snap = await f.getDocs(f.query(f.collection(f.db, 'users', f.auth.currentUser.uid, 'data'), f.where('rai', '==', true)));
            if (!CH || CH.uid !== uid) return;
            const ids = {}; let cambio = false, activoCambio = false;
            snap.forEach(d => {
                const r = d.data(); if (!r || !r.id) return;
                ids[r.id] = 1;
                if (CH.del.indexOf(r.id) !== -1) return;
                let msgs, hist;
                try { msgs = JSON.parse(r.msgs || '[]'); hist = JSON.parse(r.hist || '[]'); } catch (e) { return; }
                const loc = CH.chats.find(c => c.id === r.id);
                if (!loc) { CH.chats.push({ id: r.id, t: r.t || 'Chat', auto: !!r.auto, ts: r.ts || Date.now(), mt: r.mt || 0, msgs, hist }); cambio = true; }
                else if ((r.mt || 0) > (loc.mt || 0) && CH.dirty.indexOf(loc.id) === -1) {
                    Object.assign(loc, { t: r.t || loc.t, auto: !!r.auto, ts: r.ts || loc.ts, mt: r.mt || 0, msgs, hist });
                    cambio = true; if (loc.id === CH.act) activoCambio = true;
                }
            });
            if (!CH.synced) {                      // primera vez: sube todo lo local
                CH.chats.forEach(c => { if (c.msgs.length && !ids[c.id] && CH.dirty.indexOf(c.id) === -1) CH.dirty.push(c.id); });
                CH.synced = true;
            } else {                               // ya sincronizado: lo que no está en la nube se borró en otro dispositivo
                CH.chats = CH.chats.filter(c => {
                    const queda = ids[c.id] || CH.dirty.indexOf(c.id) !== -1 || !c.msgs.length;
                    if (!queda) { cambio = true; if (c.id === CH.act) activoCambio = true; }
                    return queda;
                });
            }
            if (!CH.chats.length) crearChat();
            recortar();
            if (!CH.chats.some(c => c.id === CH.act)) { CH.act = CH.chats[0].id; activoCambio = true; }
            guardar();
            if (modal && modal.classList.contains('open') && !busy) {
                if (activoCambio) pintarChat(); else if (cambio) pintarLista();
            }
        } catch (e) { console.warn('[rAI] No se pudieron leer los chats de la nube:', e && e.code); }
        finally { nubeLista = true; programarSync(); }
    }

    /* ---------- Apodo ---------- */
    const getApodo = () => lsGet('pai_apodo_' + uidK()) || '';
    function setApodo(ap) {
        lsSet('pai_apodo_' + uidK(), ap || null);
        if (nubeOk()) { const f = FB(); try { f.setDoc(f.doc(f.db, 'users', f.auth.currentUser.uid, 'data', 'rai_prefs'), { apodo: ap || '' }).catch(() => { }); } catch (e) { } }
    }
    async function cargarApodoNube() {
        try {
            if (!nubeOk() || !FB().getDoc) return;
            const f = FB(), d = await f.getDoc(f.doc(f.db, 'users', f.auth.currentUser.uid, 'data', 'rai_prefs'));
            if (d.exists()) { const a = limpio((d.data() || {}).apodo); lsSet('pai_apodo_' + uidK(), a || null); }
        } catch (e) { }
    }
    function detectarApodo(txt) {
        if (/(ll[aá]mame por mi nombre|ya no me llames|olvida mi apodo|no me llames as[ií])/i.test(txt)) {
            setApodo(''); return 'Listo, desde ahora te llamaré por tu nombre de usuario.';
        }
        const m = txt.match(/(?:ll[aá]mame|quiero que me llames|me puedes llamar|mi apodo es|mi sobrenombre es)\s+(?:como\s+|por\s+)?([^\s.,!?]{2,20})/i);
        if (m) { const ap = limpio(m[1]); if (ap) { setApodo(ap); return 'Perfecto, desde ahora te llamaré **' + ap + '**.'; } }
        return null;
    }

    /* ---------- Chats: carga, migración y operaciones ---------- */
    function cargar() {
        nubeLista = false;
        let d = null;
        try { d = JSON.parse(lsGet(KC()) || 'null'); } catch (e) { }
        CH = (d && Array.isArray(d.chats)) ? d : { chats: [] };
        CH.uid = uidK(); CH.dirty = CH.dirty || []; CH.del = CH.del || [];
        CH.chats.forEach(c => { c.msgs = c.msgs || []; c.hist = c.hist || []; });
        const kOld = 'pai_hist_' + CH.uid, old = lsGet(kOld);       // migra la memoria de la versión anterior
        if (old) {
            try {
                const h = JSON.parse(old);
                if (Array.isArray(h) && h.length) {
                    const ok = h.filter(x => x && typeof x.content === 'string');
                    const c = {
                        id: nuevoId(), t: 'Chat anterior', auto: false, ts: Date.now() - 1, mt: 0, hist: ok.slice(-40),
                        msgs: ok.map(x => x.role === 'user' ? { r: 'u', t: x.content } : { r: 'a', l: x.content.split('\n'), k: '' })
                    };
                    CH.chats.push(c); CH.dirty.push(c.id);
                }
            } catch (e) { }
            lsSet(kOld, null);
        }
        if (!CH.chats.length) crearChat();
        CH.chats.sort((a, b) => b.ts - a.ts);
        if (!CH.chats.some(c => c.id === CH.act)) CH.act = CH.chats[0].id;
        guardar();
        cargarNube(); cargarApodoNube();
    }
    function recortar() {
        CH.chats.sort((a, b) => b.ts - a.ts);
        while (CH.chats.length > MAX_CHATS) {
            const c = CH.chats.pop();
            if (c.msgs.length && CH.del.indexOf(c.id) === -1) CH.del.push(c.id);
            CH.dirty = CH.dirty.filter(x => x !== c.id);
        }
    }
    function crearChat() {
        let c = CH.chats.find(x => !x.msgs.length);
        if (!c) { c = { id: nuevoId(), t: 'Chat nuevo', auto: true, ts: Date.now(), mt: 0, msgs: [], hist: [] }; CH.chats.unshift(c); recortar(); }
        CH.act = c.id; guardar();
    }
    function guardarMsg(m) {
        const c = act(); if (!c) return;
        c.msgs.push(m);
        if (c.msgs.length > MAX_MSGS) c.msgs.splice(0, c.msgs.length - MAX_MSGS);
        c.ts = Date.now();
        if (c.auto && m.r === 'u') { c.t = String(m.t).replace(/\s+/g, ' ').trim().slice(0, 32) || 'Chat nuevo'; c.auto = false; }
        CH.chats.sort((a, b) => b.ts - a.ts);
        sucio(c.id);
    }
    function pushHist(user, asistente) {
        const c = act(), H = c.hist;
        H.push({ role: 'user', content: String(user).slice(0, 800) }, { role: 'assistant', content: String(asistente).slice(0, 1500) });
        if (H.length > 40) H.splice(0, H.length - 40);
        sucio(c.id);
    }

    /* ---------- Dibujar / restaurar ---------- */
    const plano = s => s.replace(/^(\s*-\s+)\[([^\]]+)\]\s*$/, '$1$2');
    function cajaPenso(secs, th) {
        const w = el('div', 'pai-think'), txt = 'Pensó durante ' + secs + ' s';
        const ls = String(th || '').replace(/\*\*/g, '').split('\n').map(s => s.trim()).filter(Boolean);
        if (!ls.length) { w.append(el('span', null, txt)); return w; }
        const b = el('button', 'pai-think-b', txt), l = el('div', 'pai-steps');
        b.type = 'button'; ls.forEach(s => l.append(el('div', null, s)));
        b.onclick = () => { l.classList.toggle('open'); b.classList.toggle('open'); log.scrollTop = log.scrollHeight; };
        w.append(b, l); return w;
    }
    function dibujarUsuario(txt) { const d = el('div', 'pai-msg pai-user'); inline(txt, d, false, null); log.append(d); }
    function dibujarIA(lineas, k, meta) {
        const nd = (k && REGK[k]) || (!k && recuperar(lineas)) || null;
        const m = el('div', 'pai-msg pai-ai'), b = el('div');
        if (meta && meta.s) m.append(cajaPenso(meta.s, meta.th));
        bloques(nd ? lineas : lineas.map(plano), b, nd || nodoNuevo(0)); m.append(b); log.append(m);
    }
    function mostrarUsuario(txt) {
        ultUser = txt; dibujarUsuario(txt); log.scrollTop = log.scrollHeight;
        guardarMsg({ r: 'u', t: txt }); pintarLista();
    }
    function bienvenida() {
        const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div'), n = nodoNuevo(0);
        bloques(CFG.bienvenida.map(dinamico), cuerpo, n); msg.append(cuerpo); log.append(msg);
    }
    function pintarChat() {
        log.textContent = ''; FORM = null;
        const c = act();
        if (!c.msgs.length) bienvenida();
        else c.msgs.forEach(m => m.r === 'u' ? dibujarUsuario(m.t) : dibujarIA(m.l, m.k, m));
        log.scrollTop = log.scrollHeight;
        pintarLista();
    }

    /* ---------- Diálogos ---------- */
    function dialogo(o) {
        return new Promise(res => {
            const ov = el('div', 'pai-dlg'), bx = el('div', 'pai-dlgb');
            bx.append(el('div', 'pai-dlgt', o.titulo));
            if (o.texto) bx.append(el('div', 'pai-dlgp', o.texto));
            let ip = null;
            if (o.input != null) { ip = el('input'); ip.type = 'text'; ip.maxLength = 40; ip.value = o.input; bx.append(ip); }
            const fila = el('div', 'pai-dlgr'),
                no = el('button', 'pai-f', 'Cancelar'),
                si = el('button', 'pai-f' + (o.peligro ? ' pai-danger' : ''), o.ok || 'Aceptar');
            no.type = 'button'; si.type = 'button';
            const fin = v => { ov.remove(); res(v); };
            no.onclick = () => fin(ip ? null : false);
            si.onclick = () => fin(ip ? ip.value : true);
            ov.onkeydown = e => {
                if (e.key === 'Escape') { e.stopPropagation(); no.click(); }
                else if (e.key === 'Enter' && ip) { e.preventDefault(); si.click(); }
            };
            ov.addEventListener('click', e => { if (e.target === ov) no.click(); });
            fila.append(no, si); bx.append(fila); ov.append(bx); card.append(ov);
            (ip || no).focus(); if (ip) ip.select();
        });
    }

    /* ---------- Acciones sobre chats ---------- */
    function seleccionar(id) {
        if (busy) return;
        if (id !== CH.act) { CH.act = id; guardar(); pintarChat(); }
        cerrarChats();
    }
    function nuevoChat() { if (busy) return; crearChat(); pintarChat(); cerrarChats(); enfocar(); }
    async function renombrar(id) {
        if (busy) return;
        const c = CH.chats.find(x => x.id === id); if (!c) return;
        const v = await dialogo({ titulo: 'Renombrar chat', input: c.t, ok: 'Guardar' });
        if (v == null) return;
        const t = v.replace(/\s+/g, ' ').trim().slice(0, 40);
        if (!t) return;
        c.t = t; c.auto = false; sucio(id); pintarLista();
    }
    async function borrarChat(id) {
        if (busy) return;
        const c = CH.chats.find(x => x.id === id); if (!c) return;
        const ok = await dialogo({
            titulo: '¿Eliminar este chat?',
            texto: '«' + c.t + '» se eliminará con todos sus mensajes (también de la nube). Esta acción no se puede deshacer.',
            ok: 'Eliminar', peligro: true
        });
        if (!ok) return;
        const eraActivo = CH.act === id;
        CH.chats = CH.chats.filter(x => x.id !== id);
        CH.dirty = CH.dirty.filter(x => x !== id);
        if (CH.del.indexOf(id) === -1) CH.del.push(id);
        if (!CH.chats.length) crearChat(); else if (eraActivo) CH.act = CH.chats[0].id;
        guardar(); programarSync();
        if (eraActivo) pintarChat(); else pintarLista();
    }
    async function borrarTodos() {
        if (busy) return;
        const ok = await dialogo({
            titulo: '¿Eliminar TODOS los chats?',
            texto: 'Se borrarán ' + CH.chats.length + ' chats con todos sus mensajes (también de la nube). Esta acción no se puede deshacer.',
            ok: 'Eliminar todo', peligro: true
        });
        if (!ok) return;
        CH.chats.forEach(c => { if (CH.del.indexOf(c.id) === -1) CH.del.push(c.id); });
        CH.chats = []; CH.dirty = []; crearChat(); guardar(); programarSync(); pintarChat(); cerrarChats();
    }
    function exportar(id) {
        const c = CH.chats.find(x => x.id === id); if (!c || !c.msgs.length) return;
        const L = ['Chat: ' + c.t, 'Exportado: ' + new Date().toLocaleString('es-AR'), ''];
        c.msgs.forEach(m => L.push(m.r === 'u' ? 'Tú: ' + m.t : 'rAI: ' + m.l.join('\n'), ''));
        const a = el('a');
        a.href = URL.createObjectURL(new Blob([L.join('\n')], { type: 'text/plain;charset=utf-8' }));
        a.download = (c.t.replace(/[^\w\- ]+/g, '').trim() || 'chat') + '.txt';
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    }

    /* ---------- Panel lateral de chats ---------- */
    let side = null, scrim = null, lista = null, busq = null;
    const abrirChats = () => { side.classList.add('open'); scrim.classList.add('open'); pintarLista(); };
    const cerrarChats = () => { if (side) { side.classList.remove('open'); scrim.classList.remove('open'); } };

    function pintarLista() {
        if (!lista || !CH) return;
        const qq = norm(busq.value || '');
        lista.textContent = '';
        const arr = CH.chats.filter(c => !qq || norm(c.t).includes(qq) ||
            c.msgs.some(m => norm(m.r === 'u' ? m.t : m.l.join(' ')).includes(qq)));
        if (!arr.length) { lista.append(el('div', 'pai-empty', qq ? 'Sin resultados.' : 'No hay chats.')); return; }
        const ib = (ic, tip, fn, cls) => {
            const b = el('button', 'pai-ib' + (cls || '')), i = el('i', 'pai-ico');
            b.type = 'button'; b.title = tip; b.setAttribute('aria-label', tip);
            i.style.setProperty('--ic', mask(ic)); b.append(i);
            b.onclick = e => { e.stopPropagation(); fn(); }; return b;
        };
        arr.forEach(c => {
            const it = el('div', 'pai-it' + (c.id === CH.act ? ' on' : '')), tx = el('button', 'pai-itx');
            tx.type = 'button';
            tx.append(el('span', 'pai-itt', c.t),
                el('span', 'pai-itm', new Date(c.ts).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }) + ' · ' + c.msgs.length + ' msj'));
            tx.onclick = () => seleccionar(c.id);
            it.append(tx, ib(ICON_EDIT, 'Renombrar', () => renombrar(c.id)),
                ib(ICON_DL, 'Exportar', () => exportar(c.id)),
                ib(ICON_TRASH, 'Eliminar', () => borrarChat(c.id), ' pai-ibd'));
            lista.append(it);
        });
    }
    function montarChats() {
        const hdr = modal.querySelector('.pf-header');
        const mb = el('button', 'pai-f pai-menub', '☰ Chats'); mb.type = 'button';
        mb.onclick = () => { if (!busy) abrirChats(); };
        hdr.insertBefore(mb, hdr.querySelector('.pf-close'));
        scrim = el('div', 'pai-scrim'); scrim.onclick = cerrarChats;
        side = el('div', 'pai-side');
        const top = el('div', 'pai-sidet'), x = el('button', 'pai-f', '✕');
        x.type = 'button'; x.onclick = cerrarChats;
        top.append(el('span', null, 'Mis chats'), x);
        const nb = el('button', 'pai-newb', '+ Nuevo chat'); nb.type = 'button'; nb.onclick = nuevoChat;
        busq = el('input', 'pai-busq'); busq.type = 'text'; busq.placeholder = 'Buscar chats…'; busq.autocomplete = 'off';
        busq.oninput = pintarLista;
        lista = el('div', 'pai-list');
        const del = el('button', 'pai-delall', 'Eliminar todos los chats'); del.type = 'button'; del.onclick = borrarTodos;
        side.append(top, nb, busq, lista, del);
        card.append(scrim, side);
        const tr = modal.querySelector('.pai-clear');
        tr.title = 'Eliminar este chat'; tr.setAttribute('aria-label', 'Eliminar este chat');
        tr.onclick = () => borrarChat(CH.act);
    }

    /* ---------- Llamada a la IA ---------- */
    async function getIdToken() {
        const vias = [
            () => { const a = FB() && FB().auth; return a && a.currentUser && a.currentUser.getIdToken(); },
            () => { const P = window.Pichisoft; return P && typeof P.getIdToken === 'function' && P.getIdToken(); }
        ];
        for (const v of vias) { try { const t = await v(); if (t) return t; } catch (e) { } }
        return '';
    }
    async function preguntarIA(texto) {
        const nombre = (window.Pichisoft && window.Pichisoft.user && window.Pichisoft.user.name) || 'usuario';
        try {
            const idToken = await getIdToken();
            const res = await fetch(CFG.workerUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: texto, history: act().hist.slice(-8), userName: nombre, apodo: getApodo(), idToken })
            });
            const data = await res.json();
            if (data.reply) { pushHist(texto, data.reply); return { ok: true, t: data.reply }; }
            return { ok: false, t: data.error || 'No pude obtener respuesta de la IA.' };
        } catch (e) {
            console.error(e);
            return { ok: false, t: 'No tengo conexión en este momento. Puedes intentar de nuevo.' };
        }
    }

    /* ---------- Chat ---------- */
    let modal = null, log = null, inp = null, card = null, busy = false;
    let actualizarInput = () => { };
    const enfocar = () => { if (!matchMedia('(pointer: coarse)').matches) inp.focus(); };   // en móvil no abre el teclado solo
    function enviarTexto(txt) {
        txt = (txt || '').trim(); if (!txt || busy) return;
        if (FORM && FORM.activo) {
            const i = FORM.resp.length, P = FORM_DEF.preguntas[i], nt = norm(txt);
            const o = P && P.opciones.find(x => norm(x.nombre) === nt || (x.dice && norm(x.dice) === nt));
            mostrarUsuario(txt);
            if (o) elegir(i, o);
            else if (/^(cancelar|cancela|salir)$/.test(nt)) { FORM = null; responder(nodoTexto(['Formulario cancelado. Si quieres retomarlo, toca "Trabaja con nosotros".'])); }
            else responder(nodoTexto(['Elige una de las opciones de la pregunta, o escribe "cancelar" para salir del formulario.']));
            return;
        }
        const ap = detectarApodo(txt);
        mostrarUsuario(txt);
        if (ap) { responder(nodoTexto([ap])); return; }
        responderConIA(txt);
    }
    function enviarNodo(n, label) {
        if (busy || (n.ok && !n.ok())) return;
        mostrarUsuario(label || n.dice || n.nombre);
        if (n.fn) n.fn(); else if (n.ia) responderConIA(n.ia); else responder(n);
    }
    async function responder(n) {
        busy = true; card.classList.add('busy');
        let inicia = false;
        try {
            for (let h = 0; n && n.ir && REG[n.ir] && h < 5; h++) n = REG[n.ir];
            inicia = !!(n && n.iniciaForm);
            if (!n || !n.texto.length) n = SIN_CONFIGURAR;
            const lineas = n.texto.map(dinamico);
            const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div');
            log.append(msg);
            await pensar(msg, n);
            msg.append(cuerpo); bloques(lineas, cuerpo, n);
            guardarMsg({ r: 'a', l: lineas, k: (n.key && REGK[n.key] === n) ? n.key : '' });
            if (!n.nohist && ultUser) pushHist(ultUser, lineas.join('\n'));
            await revelar(cuerpo);
        } catch (e) { console.error(e); }
        busy = false; card.classList.remove('busy');
        if (inicia) iniciarForm();
    }
    async function responderConIA(texto) {
        busy = true; card.classList.add('busy');
        const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div');
        log.append(msg);
        const think = el('div', 'pai-think');
        think.append(el('span', 'pai-live', 'Pensando...'));
        msg.append(think); log.scrollTop = log.scrollHeight;
        const t0 = Date.now();
        try {
            const r = await preguntarIA(texto);
            think.remove();
            const secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
            if (r.ok) msg.append(cajaPenso(secs, r.th));
            const lineas = r.t.split('\n');
            msg.append(cuerpo); bloques(lineas, cuerpo, nodoNuevo(0));
            if (r.ok) guardarMsg({ r: 'a', l: lineas, k: '', s: secs, th: r.th || '' });
            await revelar(cuerpo);
        } catch (e) {
            think.remove();
            cuerpo.textContent = 'Ocurrió un error. Inténtalo de nuevo.';
            msg.append(cuerpo); console.error(e);
        }
        busy = false; card.classList.remove('busy');
    }
    function abrirPanel(k) {
        const p = PANELES[k]; if (!p) return;
        cerrar(); setTimeout(() => { try { p.run(); } catch (e) { console.error(e); } }, 80);
    }
    function envolver(m) {
        const s = inp.selectionStart, e = inp.selectionEnd, v = inp.value;
        inp.value = v.slice(0, s) + m + v.slice(s, e) + m + v.slice(e);
        const pos = s === e ? s + m.length : e + m.length * 2;
        actualizarInput();
        inp.focus(); inp.setSelectionRange(pos, pos);

    }

    const CSS = `
#pai-modal .pai-card{position:relative;display:flex;flex-direction:column;width:min(680px,94vw);height:min(82vh,740px);max-height:92vh;padding:0;overflow:hidden;background:#0d0d0d;border:1px solid var(--gold,#d4af37);border-radius:16px}
#pai-modal .pf-header{flex:none}
.pai-desc{flex:none;padding:10px 18px;font-size:.85rem;color:#bdbdbd;border-bottom:1px solid #262626}
.pai-log{flex:1;min-height:0;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}
.pai-msg{max-width:90%;padding:10px 13px;border-radius:14px;font-size:.92rem;line-height:1.5;word-break:break-word;user-select:text;-webkit-user-select:text}
.pai-user{align-self:flex-end;background:#2a2412;border:1px solid var(--gold,#d4af37);color:#fff;border-bottom-right-radius:4px}
.pai-ai{align-self:flex-start;background:#171717;border:1px solid #2c2c2c;color:#e8e8e8;border-bottom-left-radius:4px}
.pai-x{display:none!important}
.pai-t1{font-size:1.15rem;font-weight:bold;color:var(--gold2,#f1d98a);margin:2px 0 6px}
.pai-t2{font-size:.98rem;font-weight:bold;color:var(--gold,#d4af37);margin:8px 0 4px}
.pai-p{margin:0 0 6px}
.pai-gap{line-height:.9}
.pai-ul{margin:4px 0 6px;padding-left:20px}
.pai-ai a{color:var(--gold2,#f1d98a);text-decoration:underline}
.pai-msg code,.pai-copy code{font-family:ui-monospace,Consolas,"Courier New",monospace}
.pai-mono{background:#0a0a0a;border:1px solid #333;border-radius:5px;padding:1px 5px;font-size:.86em}
.pai-copy{display:inline-flex;align-items:center;gap:8px;max-width:100%;background:#0a0a0a;border:1px solid #333;border-radius:8px;padding:3px 4px 3px 10px;margin:2px 0}
.pai-copy code{font-size:.85rem;color:#fff;word-break:break-all}
.pai-copyb,.pai-chipb,.pai-q,.pai-f,.pai-send,.pai-think-b{font-family:inherit;cursor:pointer}
.pai-copyb{display:inline-flex;align-items:center;gap:5px;background:#1d1d1d;border:1px solid var(--gold,#d4af37);color:var(--gold2,#f1d98a);border-radius:6px;padding:3px 8px;font-size:.74rem;font-weight:bold}
.pai-copyb:hover{background:var(--gold,#d4af37);color:#111}
.pai-ico{width:14px;height:14px;display:block;background:currentColor;-webkit-mask:var(--ic) center/contain no-repeat;mask:var(--ic) center/contain no-repeat}
.pai-chipb{display:inline-block;margin:2px 3px 2px 0;padding:2px 11px;border-radius:999px;border:1px solid var(--gold,#d4af37);background:#1d1a10;color:var(--gold2,#f1d98a);font-size:.88em;font-weight:bold}
.pai-chipb:hover{background:var(--gold,#d4af37);color:#111}
.pai-panelb::after{content:" ↗"}
.pai-tbl{display:block;overflow-x:auto;max-width:100%;border-collapse:collapse;margin:6px 0;font-size:.85rem}
.pai-tbl th,.pai-tbl td{border:1px solid #333;padding:5px 10px;text-align:left}
.pai-tbl th{background:#222;color:var(--gold2,#f1d98a)}
.pai-think{font-size:.82rem;color:#8a8a8a;margin-bottom:4px}
.pai-think-b{background:none;border:0;color:#9a9a9a;padding:0;font-size:inherit;display:inline-flex;align-items:center;gap:6px}
.pai-think-b::after{content:"▾";font-size:.8em;transition:transform .15s}
.pai-think-b.open::after{transform:rotate(180deg)}
.pai-live{animation:pai-pulse 1.2s ease-in-out infinite}
@keyframes pai-pulse{50%{opacity:.35}}
.pai-steps{display:none;margin:6px 0 4px;padding-left:10px;border-left:2px solid #333;color:#777;font-size:.8rem;line-height:1.6}
.pai-steps.open{display:block}
.pai-quick{flex:none;display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px 0;max-height:96px;overflow-y:auto}
.pai-q{padding:5px 12px;border-radius:999px;border:1px solid #3a3a3a;background:#161616;color:#ddd;font-size:.8rem}
.pai-q:hover{border-color:var(--gold,#d4af37);color:var(--gold2,#f1d98a)}
.pai-row{flex:none;display:flex;align-items:center;gap:6px;padding:10px 14px 14px}
.pai-f{width:30px;height:36px;border-radius:8px;border:1px solid #333;background:#161616;color:#ddd;font-size:.9rem;padding:0;display:flex;align-items:center;justify-content:center}
.pai-f:hover{border-color:var(--gold,#d4af37);color:var(--gold2,#f1d98a)}
.pai-row input{flex:1;min-width:0;background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:9px 12px;font:16px Verdana,sans-serif;outline:0}
.pai-row input:focus{border-color:var(--gold,#d4af37)}
.pai-send{width:38px;height:38px;border:0;border-radius:10px;background:linear-gradient(135deg,var(--gold2,#f1d98a),var(--gold,#d4af37));color:#1a1405;display:flex;align-items:center;justify-content:center;padding:0}
.pai-send .pai-ico{width:17px;height:17px}
.pai-card.busy .pai-q,.pai-card.busy .pai-send,.pai-card.busy .pai-clear,.pai-card.busy .pai-menub{opacity:.5;pointer-events:none}
.pai-menub{width:auto!important;padding:0 10px!important;margin-right:8px;height:30px!important;font-size:.8rem!important}
.pai-scrim{position:absolute;inset:0;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .2s;z-index:5}
.pai-scrim.open{opacity:1;pointer-events:auto}
.pai-side{position:absolute;top:0;bottom:0;left:0;width:min(320px,88%);background:#101010;border-right:1px solid var(--gold,#d4af37);transform:translateX(-102%);transition:transform .22s;z-index:6;display:flex;flex-direction:column;padding:12px;gap:10px}
.pai-side.open{transform:none}
.pai-sidet{display:flex;align-items:center;justify-content:space-between;font-weight:bold;color:var(--gold2,#f1d98a)}
.pai-newb{padding:9px;border-radius:10px;border:1px solid var(--gold,#d4af37);background:#1d1a10;color:var(--gold2,#f1d98a);font:inherit;font-weight:bold;cursor:pointer}
.pai-newb:hover{background:var(--gold,#d4af37);color:#111}
.pai-busq{background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:8px 10px;font:14px Verdana,sans-serif;outline:0}
.pai-busq:focus{border-color:var(--gold,#d4af37)}
.pai-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:4px}
.pai-it{display:flex;align-items:center;gap:2px;border-radius:10px;border:1px solid transparent}
.pai-it:hover{background:#181818}
.pai-it.on{background:#1d1a10;border-color:var(--gold,#d4af37)}
.pai-itx{flex:1;min-width:0;background:none;border:0;color:#ddd;text-align:left;padding:8px;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;gap:2px}
.pai-itt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.88rem}
.pai-itm{font-size:.7rem;color:#777}
.pai-ib{width:28px;height:28px;border:0;border-radius:7px;background:none;color:#aaa;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;flex:none}
.pai-ib:hover{background:#2a2a2a;color:var(--gold2,#f1d98a)}
.pai-ibd:hover{color:#ff8a80}
.pai-empty{color:#777;font-size:.85rem;text-align:center;padding:16px 0}
.pai-delall{background:none;border:1px solid #5a2a2a;color:#ff8a80;border-radius:10px;padding:8px;font:inherit;font-size:.8rem;cursor:pointer}
.pai-delall:hover{background:#c0392b;color:#fff}
.pai-dlg{position:absolute;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;z-index:10;padding:16px}
.pai-dlgb{width:min(360px,100%);background:#141414;border:1px solid var(--gold,#d4af37);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px}
.pai-dlgt{font-weight:bold;color:var(--gold2,#f1d98a)}
.pai-dlgp{font-size:.88rem;color:#ccc;line-height:1.5;word-break:break-word}
.pai-dlgb input{background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:9px 12px;font:16px Verdana,sans-serif;outline:0}
.pai-dlgb input:focus{border-color:var(--gold,#d4af37)}
.pai-dlgr{display:flex;justify-content:flex-end;gap:8px}
.pai-dlgr .pai-f{width:auto;padding:0 14px;height:34px}
.pai-danger{border-color:#c0392b!important;color:#ff8a80!important}
.pai-danger:hover{background:#c0392b!important;color:#fff!important}
.pai-row{align-items:flex-end}
.pai-row textarea{flex:1;min-width:0;box-sizing:border-box;height:38px;max-height:140px;resize:none;overflow-y:auto;line-height:1.4;background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:8px 12px;font:16px/1.4 Verdana,sans-serif;outline:0}
.pai-row textarea:focus{border-color:var(--gold,#d4af37)}
.pai-user{white-space:pre-wrap}
.pai-send:disabled{opacity:.3;cursor:not-allowed;filter:grayscale(.6)}
.pai-ai a,.pai-chipb{transition:transform .18s,box-shadow .18s,background .18s,color .18s,border-color .18s}
.pai-ai a{display:inline-block;padding:0 10px;margin:1px;border-radius:999px;text-decoration:none;color:var(--gold2,#e8c872);background:rgba(255,255,255,.05);background:color-mix(in srgb,var(--gold,#d4af37) 14%,transparent);border:1px solid rgba(255,255,255,.14);border:1px solid color-mix(in srgb,var(--gold,#d4af37) 45%,transparent)}
.pai-ai a:hover,.pai-ai a:focus-visible,.pai-chipb:hover{background:linear-gradient(135deg,var(--gold2,#f3d98b),var(--gold,#d4af37))!important;color:#15110a!important;border-color:transparent!important;transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.35);box-shadow:0 6px 18px color-mix(in srgb,var(--gold,#d4af37) 40%,transparent)}
.pai-ai a:active,.pai-chipb:active{transform:translateY(0) scale(.98)}
`;

    function crear() {
        if (modal) return;
        const st = el('style'); st.textContent = CSS; document.head.append(st);
        modal = el('div', 'pf-modal'); modal.id = 'pai-modal'; modal.setAttribute('translate', 'no');
        modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = '<div class="pf-card pai-card"><div class="pf-header"><h2></h2>' +
            '<button class="pf-close" type="button" aria-label="Cerrar ventana">✕</button></div>' +
            '<div class="pai-desc"></div><div class="pai-log"></div><div class="pai-quick"></div>' +
            '<div class="pai-row"><button class="pai-f pai-clear" type="button" aria-label="Eliminar este chat" title="Eliminar este chat"><i class="pai-ico"></i></button>' +
            '<button class="pai-f" type="button" data-m="**" aria-label="Negrita"><b>B</b></button>' +
            '<button class="pai-f" type="button" data-m="*" aria-label="Cursiva"><i>I</i></button>' +
            '<button class="pai-f" type="button" data-m="~" aria-label="Monoespaciado"><span style="font-family:monospace">&lt;/&gt;</span></button>' +
            '<textarea rows="1" autocomplete="off" spellcheck="false"></textarea><button class="pai-send" type="button" aria-label="Enviar" disabled><i class="pai-ico"></i></button></div></div>';
        document.body.append(modal);
        card = modal.querySelector('.pai-card'); log = modal.querySelector('.pai-log'); inp = modal.querySelector('.pai-row textarea');
        inp.maxLength = 800;
        modal.querySelector('h2').textContent = CFG.nombre;
        modal.querySelector('.pai-desc').textContent = CFG.descripcion;
        inp.placeholder = CFG.placeholder;
        modal.querySelector('.pai-send .pai-ico').style.setProperty('--ic', mask(ICON_SEND));
        modal.querySelector('.pai-clear .pai-ico').style.setProperty('--ic', mask(ICON_TRASH));
        const quick = modal.querySelector('.pai-quick');
        if (!ACCIONES.length) quick.style.display = 'none';
        ACCIONES.forEach(n => {
            const b = el('button', 'pai-q', n.nombre); b.type = 'button';
            b.onclick = () => enviarNodo(n); quick.append(b);
        });
        modal.querySelector('.pf-close').onclick = cerrar;
        modal.addEventListener('click', e => { if (e.target === modal) cerrar(); });
        modal.querySelectorAll('.pai-f[data-m]').forEach(b => b.onclick = () => envolver(b.dataset.m));
        const send = modal.querySelector('.pai-send');
        const ajustar = () => {
            inp.style.height = 'auto';
            inp.style.height = Math.min(inp.scrollHeight + 2, 140) + 'px';
            send.disabled = !inp.value.trim();
        };
        actualizarInput = ajustar;
        const enviar = () => { if (busy || !inp.value.trim()) return; const v = inp.value; inp.value = ''; ajustar(); enviarTexto(v); enfocar(); };
        send.onclick = enviar;
        inp.addEventListener('input', ajustar);
        inp.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); enviar(); }   // Shift+Enter = nueva línea
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && abierto()) { if (side && side.classList.contains('open')) cerrarChats(); else cerrar(); }
        });
        montarChats();
    }
    const abierto = () => !!(modal && modal.classList.contains('open'));
    function abrir() {
        crear();
        modal.classList.add('open');
        document.documentElement.style.overflow = 'hidden';
        if (!CH || CH.uid !== uidK()) { cargar(); pintarChat(); }
        else if (Date.now() - ultNube > 60000) cargarNube();
    }
    function cerrar() {
        if (!modal) return;
        cerrarChats();
        modal.classList.remove('open');
        document.documentElement.style.overflow = '';
    }

    /* ---------- Botones (solo con cuenta) ---------- */
    let usuario = false;
    function quitarBotones() { document.querySelectorAll('.pai-btn,.pai-sep,#pf-ai').forEach(e => e.remove()); }
    function sincronizar() {
        if (!usuario) { quitarBotones(); cerrar(); return true; }
        const bar = document.getElementById('ps-obar'), pie = document.getElementById('pf-consola');
        if (bar && !bar.querySelector('.pai-btn')) {
            const s = el('span', 'ps-ob-s pai-sep'), b = el('button', 'ps-ob-b pai-btn'), i = el('i');
            b.type = 'button'; b.setAttribute('aria-label', CFG.tooltip); b.dataset.tip = CFG.tooltip;
            i.setAttribute('aria-hidden', 'true'); i.style.setProperty('--ic', mask(ICON_AI));
            b.append(i); b.onclick = abrir; bar.append(s, b);
        }
        if (pie && !document.getElementById('pf-ai')) {
            const b = el('button', 'pf-btn', CFG.nombre); b.id = 'pf-ai'; b.type = 'button'; b.title = CFG.tooltip;
            b.onclick = abrir; pie.after(b);
        }
        return !!(bar && pie);
    }
    function iniciar() {
        const P = window.Pichisoft;
        if (P && typeof P.onAuth === 'function') P.onAuth(u => { usuario = !!u; sincronizar(); });
        else usuario = !!(P && P.user);
        setInterval(sincronizar, 1000);
    }
    iniciar();

    window.PichisoftAI = { abrir, cerrar, acciones: ACCIONES.map(n => n.nombre) };
})();
