/* =====================================================================
   PICHISOFT AI · la rAI (con modos: Simple / Code / Mega / Pro)
   <script src="pichisoft-ai.js"></script> al final del <body>
   ===================================================================== */
(function () {
    'use strict';
    if (window.PichisoftAI) return;

    const CFG = {
        workerUrl: "https://rai-pichisoft.rainierodaniele.workers.dev/",
        nombre: 'rAI',
        descripcion: 'Pregúntale a la rAI lo que quieras.',
        tooltip: 'Chat con la rAI',
        placeholder: 'Escribe tu mensaje…',
        bienvenida: ['¡Hola, {usuario}! Soy la **rAI**. Toca "Tu modo" arriba para ver qué puedo hacer en cada versión.'],
        caracteresPorSegundo: 160,
        email: 'contacto@pichisoft.cc'
    };
    const MODOS = {
        simple: {
            nombre: 'rAI Simple', precio: 0, cooldown: 1000, adj: 0,
            desc: 'Charlas largas con su propio carácter.'
        },
        code: {
            nombre: 'rAI Code', precio: 70, cooldown: 1500, adj: 5,
            desc: 'Simple + programar: archivos completos, arreglos de código con colores de sintaxis.'
        },
        mega: {
            nombre: 'rAI Mega', precio: 120, cooldown: 2000, adj: 8,
            desc: 'Code + crea alarmas, eventos, listas y notas por ti, y lee lo que ya guardaste.'
        },
        pro: {
            nombre: 'rAI Pro', precio: 170, cooldown: 2500, adj: 15,
            desc: 'Mega + memoria entre chats, se acuerda de vos y busca en la web.'
        }
    };
    const ORDEN = ['simple', 'code', 'mega', 'pro'];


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




    /* ============ ÍCONOS ============ */
    const ICON_AI = '<path d="M2 19 7.5 5 13 19"/><path d="M4 14.5h7"/><path d="M17 5v14"/><path d="M14.5 5h5"/><path d="M14.5 19h5"/>';
    const ICON_COPY = '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
    const ICON_SEND = '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>';
    const ICON_TRASH = '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>';
    const ICON_EDIT = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>';
    const ICON_DL = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>';
    const ICON_RETRY = '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>';
    const ICON_PAPERCLIP = '<path d="M21.4 11.4 12 20.8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/>';
    const ICON_DOWNARROW = '<path d="M12 5v14"/><path d="m5 12 7 7 7-7"/>';
    const ICON_X = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
    const ICON_SESION = '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>';
    const ICON_STOP = '<rect x="6" y="6" width="12" height="12" rx="1"/>';
    const mask = inner => 'url("data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>') + '")';
    const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const limpio = s => String(s == null ? '' : s).replace(/[\[\]{}*~`|\\]/g, '').trim();
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    /* ================= FIREBASE / ALMACENAMIENTO ================= */
    const FB = () => window.PichisoftFirebase;
    const ADMINS_RAI = ['n0XOUeFku1SxKWbrPWsA0V86kfc2', 'XIY1FfjUDodaSBSGema6NgixKRs1'];
    const esAdminRai = () => ADMINS_RAI.includes(uidK());
    const uidK = () => { const f = FB(); return (f && f.auth && f.auth.currentUser && f.auth.currentUser.uid) || 'anon'; };
    const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { } };
    const nubeOk = () => { const f = FB(); return !!(f && f.db && f.auth && f.auth.currentUser && f.doc && f.setDoc && f.getDoc); };

    /* ---------- Modos: compra y selección ---------- */
    function modosComprados() {
        if (esAdminRai()) return ['code', 'mega', 'pro'];
        try { return JSON.parse(lsGet('pai_owned_' + uidK()) || '[]'); } catch (e) { return []; }
    }
    async function refrescarComprados() {
        if (esAdminRai()) {
            lsSet('pai_owned_' + uidK(), JSON.stringify(['code', 'mega', 'pro']));
            return ['code', 'mega', 'pro'];
        }
        if (!nubeOk()) return [];
        try {
            const f = FB();
            const snap = await f.getDoc(f.doc(f.db, 'pichicoins', f.auth.currentUser.uid));
            const d = snap.exists() ? (snap.data() || {}) : {};
            const b = d.bought || {};
            const own = ['code', 'mega', 'pro'].filter(k => b['rai_' + k] !== undefined);
            lsSet('pai_owned_' + uidK(), JSON.stringify(own));
            return own;
        } catch (e) { return modosComprados(); }
    }
    async function cargarModoNube() {
        try {
            if (!nubeOk() || !FB().getDoc) return;
            const f = FB();
            const d = await f.getDoc(f.doc(f.db, 'users', f.auth.currentUser.uid, 'data', 'rai_prefs'));
            if (d.exists()) {
                const modo = (d.data() || {}).modo;
                if (modo && ['simple', 'code', 'mega', 'pro'].includes(modo)) {
                    lsSet('pai_modo_' + uidK(), modo);
                    actualizarBotonModo();
                }
            }
        } catch (e) { }
    }
    function modosEfectivos(activo) {
        return activo === 'pro' ? ['code', 'mega', 'pro'] : activo === 'mega' ? ['code', 'mega'] : activo === 'code' ? ['code'] : [];
    }
    function modoActivo() {
        return lsGet('pai_modo_' + uidK()) || 'simple';
    }

    function setModoActivo(m) {
        lsSet('pai_modo_' + uidK(), m);
        // Guardar también en la nube
        if (nubeOk()) {
            const f = FB();
            try {
                f.setDoc(f.doc(f.db, 'users', f.auth.currentUser.uid, 'data', 'rai_prefs'), {
                    modo: m
                }, { merge: true }).catch(() => { });
            } catch (e) { }
        }
    }
    async function comprarModo(key) {
        if (!nubeOk()) return { error: 'Necesitas una cuenta de Pichisoft con sesión iniciada.' };
        const info = MODOS[key];
        const f = FB(), ref = f.doc(f.db, 'pichicoins', f.auth.currentUser.uid);
        let snap;
        try { snap = await f.getDoc(ref); } catch (e) { return { error: 'No se pudo conectar. Intenta de nuevo.' }; }
        const d = snap.exists() ? (snap.data() || {}) : {};
        const bought = Object.assign({}, d.bought || {}), earned = d.earned || {};
        if (('rai_' + key) in bought) return { ya: true };
        const saldo = Object.values(earned).reduce((a, v) => a + (+v || 0), 0) - Object.values(bought).reduce((a, v) => a + (+v || 0), 0);

        // Descuento si ya tiene un modo superior
        const tieneSuperior = {
            code: !!bought['rai_mega'] || !!bought['rai_pro'],
            mega: !!bought['rai_pro'],
            pro: false
        };
        const descuento = tieneSuperior[key] ? 65 : 0;   // 65 PichiCoins de descuento
        const costo = Math.max(0, info.precio - descuento);
        if (saldo < costo) return { error: 'faltan', faltan: costo - saldo };
        bought['rai_' + key] = costo;
        try { await f.setDoc(ref, { bought }, { merge: true }); } catch (e) { return { error: 'No se pudo completar la compra.' }; }
        return { ok: true, costo };
    }

    /* ---------- Límites por modo + categoría ---------- */
    // n = mensajes hasta el límite [fáciles, difíciles, mixtos]; w = minutos de espera [fáciles, difíciles, mixtos]
    const LIM = {
        simple: { chat: { n: [45, 20, 35], w: [15, 40, 30] } },
        code: {
            chat: { n: [70, 40, 55], w: [30, 60, 45] },
            code: { n: [30, 12, 18], w: [85, 200, 120] }
        },
        mega: {
            chat: { n: [90, 50, 75], w: [30, 60, 45] },
            code: { n: [50, 30, 40], w: [75, 180, 115] },
            accion: { n: [20, 10, 15], w: [155, 240, 195] }
        },
        pro: {
            chat: { n: [125, 80, 90], w: [50, 130, 85] },
            code: { n: [45, 25, 35], w: [285, 385, 330] },
            accion: { n: [27, 18, 22], w: [355, 515, 390] },
            web: { n: [12, 5, 8], w: [420, 900, 635] }
        }
    };
    let cartel = null, cartelEl = null, cooldownHasta = 0;
    let warnEl = null, sesionPanel = null;
    function sessionPct(modo) {
        const cats = Object.keys(LIM[modo]); let pct = 0;
        cats.forEach(c => {
            const b = bucket(modo, c), cfg = LIM[modo][c];
            const tipo = b.h === 0 ? 0 : (b.s === 0 ? 1 : 2);
            const total = tipo === 0 ? b.s : tipo === 1 ? b.h : b.s + b.h;
            const lim = cfg.n[tipo];
            if (lim > 0) pct = Math.max(pct, Math.min(1, total / lim));
        });
        return pct;
    }
    function pintarWarn() {
        if (!warnEl) return;
        const modo = modoActivo(), cats = Object.keys(LIM[modo]);
        const total = cats.every(c => bloqueadoHasta(modo, c) > 0);
        if (total) { warnEl.style.display = 'none'; return; }
        const pct = sessionPct(modo);
        if (pct >= 0.75) {
            warnEl.textContent = 'Has usado ' + Math.min(100, Math.round(pct * 100)) + '% de tu sesión.';
            warnEl.style.display = 'block';
        } else warnEl.style.display = 'none';
    }

    /* ---- Límites en Firestore (rai_limits/{uid}) ---- */
    let LIMC = {};
    async function limCargar() {
        if (!nubeOk()) return;
        try {
            const f = FB();
            const d = await Promise.race([
                f.getDoc(f.doc(f.db, 'rai_limits', f.auth.currentUser.uid)),
                new Promise((_, rej) => setTimeout(() => rej(new Error("Timeout")), 3000))
            ]);
            if (d.exists()) {
                const data = d.data() || {};
                Object.keys(data).forEach(k => {
                    if (!LIMC[k] || !LIMC[k].hasta || LIMC[k].hasta <= Date.now()) {
                        LIMC[k] = data[k];
                    }
                });
            }
        } catch (e) { console.error('limCargar', e); }
        refrescarLimite();
    }
    function limLeer() { return LIMC; }
    function bucket(modo, cat) {
        const L = limLeer(), k = modo + '_' + cat, b = L[k] || { s: 0, h: 0, hasta: 0 };
        if (b.hasta && Date.now() >= b.hasta) { delete L[k]; return { s: 0, h: 0, hasta: 0 }; } // ciclo reiniciado (en memoria; se guarda en el próximo mensaje)
        return b;
    }
    function bloqueadoHasta(modo, cat) {
        if (!LIM[modo] || !LIM[modo][cat]) return 0;
        const b = bucket(modo, cat); return b.hasta > Date.now() ? b.hasta : 0;
    }
    function catEstimada(txt, modo) {
        const t = txt || '';
        if (modo === 'pro' && /\bbusc(a|á|ame|ar)\b|\bgooglea\b|\ben la web\b|\ben internet\b|\b(qui[eé]n|qui[eé]nes|cu[aá]ntos|cu[aá]ntas|cu[aá]ntos hermanos|fundador|creador de)\b/i.test(t) && !/\b(panel|pichisoft|pichicoin|configuraci[oó]n|tu modo)\b/i.test(t) && !/qui[eé]n (sos|eres)|qu[eé] sos/i.test(t)) return 'web';
        if ((modo === 'mega' || modo === 'pro') && /alarma|evento|lista|nota|recordatorio|agend|idioma|traduc/i.test(t) && /(cre|hac|ag[eé]nd|pon|agreg|arm|program|cambi)/i.test(t)) return 'accion';
        if (modo !== 'simple' && (/```|funci[oó]n|c[oó]digo|script|\bbug\b|javascript|python|\bhtml\b|\bcss\b|\bjs\b|archivo|programa/i.test(t) || adjuntos.some(a => a.texto))) return 'code';
        return 'chat';
    }
    function horaTxt(ts) {
        const d = new Date(ts), h = d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
        return d.toDateString() === new Date().toDateString() ? h : h + ' (mañana)';
    }
    function pintarCartel() {
        if (!cartelEl) return;
        if (!cartel || !MODOS[cartel.modo]) { cartelEl.style.display = 'none'; return; }
        const hora = horaTxt(cartel.hasta);
        cartelEl.textContent = 'Has alcanzado tu límite de mensajes gratuitos para el plan ' + MODOS[cartel.modo].nombre +
            '. Tu límite se reiniciará a las ' + hora + '. Continúa a esa hora.';
        cartelEl.style.display = 'block';
    }
    function refrescarLimite() {
        if (!modal || !card || !inp) return;
        const modo = modoActivo();
        if (!LIM[modo]) return;
        const hs = Object.keys(LIM[modo]).map(c => bloqueadoHasta(modo, c));
        const total = hs.every(h => h > 0);
        if (total) cartel = { modo, hasta: Math.min.apply(null, hs) };
        else if (cartel && (cartel.modo !== modo || cartel.hasta <= Date.now())) cartel = null;
        pintarCartel(); pintarWarn();
        card.classList.toggle('pai-locked', total);
        if (inp.disabled !== total) { inp.disabled = total; if (!total) enfocar(); }
        actualizarBotonEnvio();
        if (sesionPanel && sesionPanel.classList.contains('open')) pintarSesion();
    }
    function verificarLimite(txt) {
        const modo = modoActivo(), h = bloqueadoHasta(modo, catEstimada(txt, modo));
        if (!h) return true;
        cartel = { modo, hasta: h }; refrescarLimite(); return false;
    }
    /* ---------- Memoria (solo Pro) ---------- */
    function memoriaLeer() { try { return JSON.parse(lsGet('pai_mem_' + uidK()) || '[]'); } catch (e) { return []; } }
    function memoriaGuardar(arr) { lsSet('pai_mem_' + uidK(), JSON.stringify(arr.slice(-28))); }
    function memoriaAgregar(dato) {
        const m = memoriaLeer(); const d = String(dato || '').trim().slice(0, 200);
        if (d && !m.includes(d)) { m.push(d); memoriaGuardar(m); }
    }
    function memoriaOlvidar(opts) {
        let m = memoriaLeer();
        if (opts.todo) m = [];
        else if (opts.contiene) { const c = norm(opts.contiene); m = m.filter(x => !norm(x).includes(c)); }
        memoriaGuardar(m);
    }

    /* ---------- Apodo ---------- */
    const getApodo = () => lsGet('pai_apodo_' + uidK()) || '';
    function setApodo(ap) { lsSet('pai_apodo_' + uidK(), ap || null); }
    function detectarApodo(txt) {
        if (/(ll[aá]mame por mi nombre|ya no me llames|olvida mi apodo)/i.test(txt)) { setApodo(''); return 'Listo, te llamaré por tu nombre de usuario.'; }
        const m = txt.match(/(?:ll[aá]mame|quiero que me llames|me puedes llamar)\s+(?:como\s+|por\s+)?([^\s.,!?]{2,20})/i);
        if (m) { const ap = limpio(m[1]); if (ap) { setApodo(ap); return 'Listo, te llamaré **' + ap + '**.'; } }
        return null;
    }

    /* ================= CHATS (local, uno por modo no hace falta: comparten historial) ================= */
    const MAX_CHATS = 30, MAX_MSGS = 120;
    let CH = null, ultUser = '';
    // FORM ya está declarado en el bloque que pegaste en 1.2; no lo declares acá.
    const KC = () => 'pai_chats_' + uidK();
    const act = () => CH.chats.find(c => c.id === CH.act);
    const nuevoId = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const guardar = () => lsSet(KC(), JSON.stringify(CH));

    function cargar() {
        let d = null; try { d = JSON.parse(lsGet(KC()) || 'null'); } catch (e) { }
        CH = (d && Array.isArray(d.chats)) ? d : { chats: [] };
        CH.chats.forEach(c => { c.msgs = c.msgs || []; c.hist = c.hist || []; });
        if (!CH.chats.length) crearChat();
        if (!CH.chats.some(c => c.id === CH.act)) CH.act = CH.chats[0].id;
        guardar();
    }
    function crearChat() {
        let c = CH.chats.find(x => !x.msgs.length);
        if (!c) {
            c = { id: nuevoId(), t: 'Chat nuevo', auto: true, ts: Date.now(), msgs: [], hist: [] };
            CH.chats.unshift(c);
            CH.chats.sort((a, b) => b.ts - a.ts);
            while (CH.chats.length > MAX_CHATS) CH.chats.pop();
        }
        CH.act = c.id; guardar();
    }
    function guardarMsg(m) {
        const c = act(); if (!c) return;
        c.msgs.push(m);
        if (c.msgs.length > MAX_MSGS) c.msgs.splice(0, c.msgs.length - MAX_MSGS);
        c.ts = Date.now();
        if (c.auto && m.r === 'u') { c.t = String(m.t || '').replace(/\s+/g, ' ').trim().slice(0, 32) || 'Chat nuevo'; c.auto = false; }
        CH.chats.sort((a, b) => b.ts - a.ts);
        guardar();
    }
    function pushHist(user, asistente) {
        const c = act(), H = c.hist;
        H.push({ role: 'user', content: String(user).slice(0, 2000) }, { role: 'assistant', content: String(asistente).slice(0, 3000) });
        if (H.length > 40) H.splice(0, H.length - 40);
        guardar();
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
                no = el('button', 'pai-f', o.cancel || 'Cancelar'),
                si = el('button', 'pai-f' + (o.peligro ? ' pai-danger' : ''), o.ok || 'Aceptar');
            no.type = 'button'; si.type = 'button';
            const fin = v => { ov.remove(); res(v); };
            no.onclick = () => fin(ip ? null : false);
            si.onclick = () => fin(ip ? ip.value : true);
            ov.onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); no.click(); } else if (e.key === 'Enter' && ip) { e.preventDefault(); si.click(); } };
            ov.addEventListener('click', e => { if (e.target === ov) no.click(); });
            if (!o.sinBotones) fila.append(no, si);
            bx.append(fila); ov.append(bx); card.append(ov);
            (ip || no).focus(); if (ip) ip.select();
        });
    }

    /* ---------- Panel de chats ---------- */
    let side = null, scrim = null, lista = null, busq = null;
    function pintarLista() {
        if (!lista || !CH) return;
        const qq = norm(busq.value || '');
        lista.textContent = '';
        const arr = CH.chats.filter(c => !qq || norm(c.t).includes(qq));
        if (!arr.length) { lista.append(el('div', 'pai-empty', 'No hay chats.')); return; }
        const ib = (ic, tip, fn, cls) => {
            const b = el('button', 'pai-ib' + (cls || '')), i = el('i', 'pai-ico');
            b.type = 'button'; b.title = tip; i.style.setProperty('--ic', mask(ic)); b.append(i);
            b.onclick = e => { e.stopPropagation(); fn(); }; return b;
        };
        arr.forEach(c => {
            const it = el('div', 'pai-it' + (c.id === CH.act ? ' on' : '')), tx = el('button', 'pai-itx');
            tx.type = 'button';
            tx.append(el('span', 'pai-itt', c.t), el('span', 'pai-itm', new Date(c.ts).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }) + ' · ' + c.msgs.length + ' msj'));
            tx.onclick = () => { if (busy) return; CH.act = c.id; guardar(); pintarChat(); cerrarChats(); };
            it.append(tx,
                ib(ICON_EDIT, 'Renombrar', async () => {
                    const v = await dialogo({ titulo: 'Renombrar chat', input: c.t, ok: 'Guardar' });
                    if (v == null) return; const t = v.trim().slice(0, 40); if (!t) return;
                    c.t = t; c.auto = false; guardar(); pintarLista();
                }),
                ib(ICON_TRASH, 'Eliminar', async () => {
                    const ok = await dialogo({ titulo: '¿Eliminar este chat?', texto: '«' + c.t + '» y sus mensajes se eliminarán.', ok: 'Eliminar', peligro: true });
                    if (!ok) return;
                    const eraActivo = CH.act === c.id;
                    CH.chats = CH.chats.filter(x => x.id !== c.id);
                    if (!CH.chats.length) crearChat(); else if (eraActivo) CH.act = CH.chats[0].id;
                    guardar(); if (eraActivo) pintarChat(); else pintarLista();
                }, ' pai-ibd'));
            lista.append(it);
        });
    }
    const abrirChats = () => { side.classList.add('open'); scrim.classList.add('open'); pintarLista(); };
    const cerrarChats = () => { if (side) { side.classList.remove('open'); scrim.classList.remove('open'); } };

    /* ================= MODOS: panel desplegable ================= */
    let modoBtn = null, modoPanel = null;
    function etiquetaModo() { return MODOS[modoActivo()].nombre; }
    function actualizarBotonModo() { if (modoBtn) modoBtn.querySelector('.pai-modo-txt').textContent = 'Tu modo: ' + etiquetaModo(); refrescarLimite(); }

    async function pintarPanelModo() {
        if (!modoPanel) return;
        modoPanel.textContent = '';
        const owned = modosComprados();
        const refrescando = el('div', 'pai-mref', 'Actualizando…'); modoPanel.append(refrescando);
        const ownedFresh = await refrescarComprados();
        refrescando.remove();
        const act2 = modoActivo();
        actualizarBotonModo();
        ORDEN.forEach(key => {
            const info = MODOS[key], tiene = key === 'simple' || ownedFresh.includes(key);
            const card2 = el('div', 'pai-mcard' + (act2 === key ? ' on' : ''));
            const h4 = el('div', 'pai-mh');
            h4.append(el('span', 'pai-mn', info.nombre), el('span', 'pai-mp', key === 'simple' ? 'Gratis' : (tiene ? 'Comprado' : info.precio + ' PichiCoins')));
            card2.append(h4, el('div', 'pai-md', info.desc),
                el('div', 'pai-mlim', LIM[key].chat.n[0] + ' mensajes de charla · pausa ' + String(info.cooldown / 1000).replace('.', ',') + ' s' + (info.adj ? ' · hasta ' + info.adj + ' adjuntos' : '')));
            const btn2 = el('button', 'pai-f pai-mbtn', '');
            btn2.type = 'button';
            if (act2 === key) { btn2.textContent = 'Modo activo'; btn2.disabled = true; }
            else if (tiene) { btn2.textContent = 'Usar este modo'; btn2.onclick = () => { setModoActivo(key); actualizarBotonModo(); cerrarModoPanel(); } }
            else {
                btn2.textContent = 'Comprar por ' + info.precio + ' PichiCoins';
                btn2.onclick = async () => {
                    btn2.disabled = true; btn2.textContent = 'Comprando…';
                    const r = await comprarModo(key);
                    if (r.error === 'faltan') { btn2.disabled = false; btn2.textContent = 'Te faltan ' + Math.ceil(r.faltan) + ' PichiCoins'; }
                    else if (r.error) { btn2.disabled = false; btn2.textContent = r.error; }
                    else {
                        setModoActivo(key); actualizarBotonModo();
                        await refrescarComprados();
                        cerrarModoPanel();
                        await bienvenidaModo(key);
                    }
                };
            }
            card2.append(btn2); modoPanel.append(card2);
        });
    }
    function abrirModoPanel() { modoPanel.classList.add('open'); pintarPanelModo(); }
    function cerrarModoPanel() { if (modoPanel) modoPanel.classList.remove('open'); }
    function pintarSesion() {
        if (!sesionPanel) return;
        const modo = modoActivo(), cats = Object.keys(LIM[modo]);
        let html = '<div class="pai-sesion-t">Tu sesión en <b>' + MODOS[modo].nombre + '</b></div>';
        cats.forEach(c => {
            const b = bucket(modo, c), cfg = LIM[modo][c];
            const tipo = b.h === 0 ? 0 : (b.s === 0 ? 1 : 2);
            const total = tipo === 0 ? b.s : tipo === 1 ? b.h : b.s + b.h;
            const lim = cfg.n[tipo];
            const pct = Math.min(100, Math.round((total / lim) * 100));
            const bloq = b.hasta > Date.now();
            const nombres = { chat: 'Charla', code: 'Código', accion: 'Acciones', web: 'Búsqueda web' };
            html += '<div class="pai-sesion-row' + (bloq ? ' pai-bloq' : '') + '">' +
                '<span class="pai-sesion-n">' + (nombres[c] || c) + '</span>' +
                '<span class="pai-sesion-v">' + total + ' / ' + lim + ' (' + pct + '%)' + (bloq ? ' · bloqueado' : '') + '</span>' +
                '<div class="pai-sesion-b"><div style="width:' + pct + '%"></div></div>' +
                '</div>';
        });
        sesionPanel.innerHTML = html;
    }
    function abrirSesion() { if (sesionPanel) { sesionPanel.classList.add('open'); pintarSesion(); } }
    function cerrarSesion() { if (sesionPanel) sesionPanel.classList.remove('open'); }

    async function bienvenidaModo(key) {
        const info = MODOS[key];
        const ov = el('div', 'pai-welc');
        ov.innerHTML = '<div class="pai-welcb"><div class="pai-welct">¡Bienvenido a ' + esc(info.nombre) + '!</div><div class="pai-welcd"></div><button type="button" class="pai-f pai-welcx">Entendido</button></div>';
        ov.querySelector('.pai-welcd').textContent = info.desc;
        card.append(ov);
        ov.querySelector('.pai-welcx').onclick = () => ov.remove();
        setTimeout(() => { if (ov.parentNode) ov.remove(); }, 7000);
    }

    /* ================= ADJUNTOS ================= */
    let adjuntos = []; // {nombre, mime, data(base64 sin prefijo), texto?}
    function limiteAdjuntos() { return MODOS[modoActivo()].adj; }
    function renderAdjuntos() {
        const w = modal.querySelector('.pai-adjs'); if (!w) return;
        w.textContent = '';
        w.style.display = adjuntos.length ? 'flex' : 'none';
        adjuntos.forEach((a, i) => {
            const chip = el('div', 'pai-adj');
            chip.append(el('span', 'pai-adjn', a.nombre));
            const x = el('button', 'pai-adjx'); x.type = 'button';
            x.innerHTML = ''; const ic = el('i', 'pai-ico'); ic.style.setProperty('--ic', mask(ICON_X)); x.append(ic);
            x.onclick = () => { adjuntos.splice(i, 1); renderAdjuntos(); };
            chip.append(x); w.append(chip);
        });
    }
    function leerArchivo(file) {
        return new Promise(resolve => {
            const esImg = /^image\/(png|jpe?g|webp|gif)$/.test(file.type), esPdf = file.type === 'application/pdf';
            if (esImg || esPdf) {
                const r = new FileReader();
                r.onload = () => {
                    const s = String(r.result || '');
                    const base64 = s.slice(s.indexOf(',') + 1);
                    resolve({ nombre: file.name, mime: file.type, data: base64 });
                };
                r.onerror = () => resolve(null);
                r.readAsDataURL(file);
            } else {
                const r = new FileReader();
                r.onload = () => resolve({ nombre: file.name, texto: String(r.result || '').slice(0, 60000) });
                r.onerror = () => resolve(null);
                r.readAsText(file);
            }
        });
    }
    async function agregarArchivos(files) {
        if (card.classList.contains('pai-locked')) return;
        const max = limiteAdjuntos();
        if (!max) { await dialogo({ titulo: 'No disponible en este modo', texto: 'Adjuntar archivos requiere rAI Code, Mega o Pro.', sinBotones: false }); return; }
        for (const f of files) {
            if (adjuntos.length >= max) break;
            if (f.size > 9 * 1024 * 1024) continue;
            const r = await leerArchivo(f);
            if (r) adjuntos.push(r);
        }
        renderAdjuntos();
    }

    /* ================= RESALTADO DE CÓDIGO (sin librerías externas) ================= */
    function resaltar(code) {
        let s = esc(code);
        s = s.replace(/(\/\/[^\n]*|#[^\n]*)/g, '§C§$1§/C§');
        s = s.replace(/(&quot;(?:[^&]|&(?!quot;))*?&quot;|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g, '§S§$1§/S§');
        s = s.replace(/\b(function|return|const|let|var|if|else|for|while|class|import|export|from|async|await|new|try|catch|finally|switch|case|break|continue|default|typeof|instanceof|extends|static|public|private|void|null|undefined|true|false|def|elif|self|print|end|then|do|fn|impl|struct|pub|use|mut|match)\b/g, '§K§$1§/K§');
        s = s.replace(/\b(\d+\.?\d*)\b/g, '§N§$1§/N§');
        return s
            .replace(/§C§/g, '<span class="pai-cm">').replace(/§\/C§/g, '</span>')
            .replace(/§S§/g, '<span class="pai-cs">').replace(/§\/S§/g, '</span>')
            .replace(/§K§/g, '<span class="pai-ck">').replace(/§\/K§/g, '</span>')
            .replace(/§N§/g, '<span class="pai-cn">').replace(/§\/N§/g, '</span>');
    }
    function copiarTexto(txt, span) {
        const ok = () => { const o = span.textContent; span.textContent = '¡Copiado!'; setTimeout(() => { span.textContent = o; }, 1400); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok);
        else { const t = el('textarea'); t.value = txt; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (e) { } t.remove(); ok(); }
    }
    function bloqueCodigo(codigo, archivo) {
        if (archivo) {
            const card2 = el('div', 'pai-filecard');
            const h = el('div', 'pai-fileh');
            h.append(el('span', 'pai-filen', archivo));
            const acts = el('div', 'pai-fileacts');
            const verBtn = el('button', 'pai-f pai-fbtn', 'Ver'); verBtn.type = 'button';
            const dlBtn = el('button', 'pai-f pai-fbtn', ''); dlBtn.type = 'button';
            const dlic = el('i', 'pai-ico'); dlic.style.setProperty('--ic', mask(ICON_DL)); dlBtn.append(dlic, document.createTextNode(' Descargar'));
            const cpBtn = el('button', 'pai-f pai-fbtn', ''); cpBtn.type = 'button';
            const cpic = el('i', 'pai-ico'); cpic.style.setProperty('--ic', mask(ICON_COPY)); const cpTxt = el('span', null, 'Copiar'); cpBtn.append(cpic, cpTxt);
            acts.append(verBtn, dlBtn, cpBtn); h.append(acts);
            const pre = el('div', 'pai-fcode'); pre.style.display = 'none';
            const codeEl = el('code'); codeEl.innerHTML = resaltar(codigo); pre.append(codeEl);
            verBtn.onclick = () => { const on = pre.style.display !== 'none'; pre.style.display = on ? 'none' : 'block'; verBtn.textContent = on ? 'Ver' : 'Ocultar'; };
            dlBtn.onclick = () => {
                const a = el('a'); a.href = URL.createObjectURL(new Blob([codigo], { type: 'text/plain;charset=utf-8' })); a.download = archivo;
                document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
            };
            cpBtn.onclick = () => copiarTexto(codigo, cpTxt);
            card2.append(h, pre);
            return card2;
        }
        const wrap = el('div', 'pai-codewrap');
        const bar = el('div', 'pai-codebar');
        const cpBtn = el('button', 'pai-copyb'); cpBtn.type = 'button';
        const i = el('i', 'pai-ico'); i.style.setProperty('--ic', mask(ICON_COPY)); const s = el('span', null, 'Copiar');
        cpBtn.append(i, s); cpBtn.onclick = () => copiarTexto(codigo, s);
        bar.append(cpBtn);
        const pre = el('pre', 'pai-pre'); const codeEl = el('code'); codeEl.innerHTML = resaltar(codigo); pre.append(codeEl);
        wrap.append(bar, pre);
        return wrap;
    }

    /* ---------- Render de texto enriquecido ---------- */
    const RX = /\{panel:([^}]*)\}|\[([^\]]+)\]\(([^)]+)\)|\[([^\]]+)\]|\*\*(.+?)\*\*|~([^~]+)~|\*([^*]+)\*/;
    const GMAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + CFG.email;

    function inline(txt, dest, ctx) {
        const rx = new RegExp(RX.source, 'g');
        let last = 0, m;
        while ((m = rx.exec(txt))) {
            if (m.index > last) dest.append(txt.slice(last, m.index));
            last = rx.lastIndex;
            if (m[1] != null) {
                const b = el('button', 'pai-chipb pai-panelb', m[1].trim()); b.type = 'button';
                b.onclick = () => abrirPanel(m[1].trim()); dest.append(b);
            } else if (m[3]) {
                let href = m[3].trim();
                href = href === 'gmail' ? GMAIL : href.replace(/\s/g, '%20');
                if (/^https?:\/\//i.test(href)) { const a = el('a', null, m[2]); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; dest.append(a); }
                else dest.append(m[0]);
            } else if (m[4]) {
                const at = ctx && ctx.atajos && ctx.atajos.find(a => norm(a.nombre) === norm(m[4]));
                if (at) { const b = el('button', 'pai-chipb', m[4]); b.type = 'button'; b.onclick = () => enviarNodo(at); dest.append(b); }
                else dest.append(m[0]);
            }
            else if (m[5] != null) { const s = el('strong'); inline(m[5], s, ctx); dest.append(s); }
            else if (m[6] != null) dest.append(el('code', 'pai-mono', m[6]));
            else if (m[7] != null) { const s = el('em'); inline(m[7], s, ctx); dest.append(s); }
        }
        if (last < txt.length) dest.append(txt.slice(last));
    }
    function parsearMensaje(texto, dest, ctx) {
        const FENCE = /```([a-zA-Z0-9]*)(?:\s+archivo=([^\n]+))?\n([\s\S]*?)```/g;
        let last = 0, m;
        while ((m = FENCE.exec(texto))) {
            if (m.index > last) bloques(texto.slice(last, m.index).split('\n'), dest);
            dest.append(bloqueCodigo(m[3].replace(/\n$/, ''), m[2] ? m[2].trim() : null));
            last = FENCE.lastIndex;
        }
        if (last < texto.length) bloques(texto.slice(last).split('\n'), dest);
    }
    function bloques(L, dest, ctx) {
        let i = 0;
        while (i < L.length) {
            const l = L[i];
            if (/^\s*\|/.test(l)) {
                const filas = []; while (i < L.length && /^\s*\|/.test(L[i])) { filas.push(L[i]); i++; }
                const t = el('table', 'pai-tbl'); let primera = true;
                filas.forEach(f => {
                    if (/^[\s|:-]+$/.test(f) && f.indexOf('-') !== -1) return;
                    const tr = el('tr');
                    f.trim().replace(/^\||\|$/g, '').split('|').forEach(c => { const td = el(primera ? 'th' : 'td'); inline(c.trim(), td); tr.append(td); });
                    primera = false; t.append(tr);
                });
                dest.append(t); continue;
            }
            if (/^\s*[-*•]\s+/.test(l)) {
                const ul = el('ul', 'pai-ul');
                while (i < L.length && /^\s*[-*•]\s+/.test(L[i])) { const li = el('li'); inline(L[i].replace(/^\s*[-*•]\s+/, ''), li); ul.append(li); i++; }
                dest.append(ul); continue;
            }
            i++;
            if (!l.trim()) continue;
            if (/^---+$/.test(l.trim())) { dest.append(el('div', 'pai-gap', '\u00a0')); continue; }
            let d;
            if (/^#{2,6}\s+/.test(l)) { d = el('div', 'pai-t2'); inline(l.replace(/^#{2,6}\s+/, ''), d); }
            else if (/^#\s+/.test(l)) { d = el('div', 'pai-t1'); inline(l.replace(/^#\s+/, ''), d); }
            else { d = el('div', 'pai-p'); inline(l, d); }
            dest.append(d);
        }
    }

    function copiar(txt, span) {
        const ok = () => { span.textContent = '¡Copiado!'; setTimeout(() => { span.textContent = 'Copiar'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok);
        else { const t = el('textarea'); t.value = txt; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (e) { } t.remove(); ok(); }
    }


    function abrirPanel(k) {
        const map = { config: '#pGear', traducir: null, mensajeria: null, compartir: '#pf-share-btn', coins: null, sobre: '.pf-btn[data-pf="sobre"]', faq: '.pf-btn[data-pf="faq"]', info: '.pf-btn[data-pf="info"]', reglas: '.pf-btn[data-pf="reglas"]', privacidad: '.pf-btn[data-pf="privacidad"]', cookies: '.pf-btn[data-pf="cookies"]', ayuda: '.pf-btn[data-pf="ayuda"]' };
        cerrar();
        setTimeout(() => {
            try {
                if (k === 'traducir') { window.PichisoftIdiomas ? window.PichisoftIdiomas.abrir() : document.querySelector('#psi-btn') && document.querySelector('#psi-btn').click(); return; }
                if (k === 'coins') { window.PichiCoins && window.PichiCoins.abrir(); return; }
                if (k === 'mensajeria') { window.PichisoftMensajeria && window.PichisoftMensajeria.abrir('chat'); return; }
                const sel = map[k]; if (sel) { const e = document.querySelector(sel); if (e) e.click(); }
            } catch (e) { console.error(e); }
        }, 80);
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
                    const o = nodos[i]; if (o.k === 0) mostrar(o.n);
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
    function cajaPenso(secs, th) {
        const w = el('div', 'pai-think'), txt = 'Pensó durante ' + secs + ' s';
        const ls = String(th || '').replace(/\*\*/g, '').split('\n').map(s => s.trim()).filter(Boolean);
        if (!ls.length) { w.append(el('span', null, txt)); return w; }
        const b = el('button', 'pai-think-b', txt), l = el('div', 'pai-steps');
        b.type = 'button'; ls.forEach(s => l.append(el('div', null, s)));
        b.onclick = () => { l.classList.toggle('open'); b.classList.toggle('open'); log.scrollTop = log.scrollHeight; };
        w.append(b, l); return w;
    }

    /* ================= HERRAMIENTAS (rAI Mega) ================= */
    function diaSemana(n) { return ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][n]; }
    function ejecutarAlarma(a) {
        let S; try { S = JSON.parse(lsGet('pichonalarm.v1') || 'null'); } catch (e) { S = null; }
        if (!S) S = { alarmas: [], seq: 1, posponer: 5, ult: Date.now(), crono: { acum: 0, inicio: null, laps: [] }, temp: { endAt: null, rest: 0, h: 0, m: 5, s: 0, tono: 'clasico' }, ring: null };
        const dias = Array.isArray(a.dias) ? a.dias.filter(d => Number.isInteger(d) && d >= 0 && d <= 6) : [];
        S.alarmas.push({ id: S.seq++, hora: a.hora, etiqueta: a.etiqueta || '', tono: a.tono || 'clasico', repetir: dias.length > 0, dias, activa: true, snoozeUntil: null, creada: Date.now() });
        lsSet('pichonalarm.v1', JSON.stringify(S));
        let meta = a.etiqueta ? ' («' + a.etiqueta + '»)' : '';
        if (dias.length) meta += ', se repite los ' + dias.map(diaSemana).join(', ');
        return '⏰ Alarma creada para las **' + a.hora + '**' + meta + '. Ábrela desde **PichonAlarm**.';
    }
    function ejecutarEvento(a) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(a.fecha || '');
        if (!m) return '⚠️ No entendí la fecha "' + a.fecha + '".';
        const y = +m[1], mo = +m[2], d = +m[3];
        if (y < 1900 || y > 2100) return '⚠️ El año debe estar entre 1900 y 2100.';
        let events; try { events = JSON.parse(lsGet('events') || '{}'); } catch (e) { events = {}; }
        const key = y + '-' + (mo - 1) + '-' + d;
        if (events[key] && !a.reemplazar) return '📅 Ya hay un evento ese día: «' + events[key].title + '». Decime si querés reemplazarlo.';
        events[key] = { title: a.titulo, text: a.descripcion || '' };
        lsSet('events', JSON.stringify(events));
        return '📅 Evento **' + a.titulo + '** creado para el ' + d + '/' + mo + '/' + y + '. Ábrelo desde **PichonCalendar**.';
    }
    function ejecutarLista(a) {
        let data; try { data = JSON.parse(lsGet('pichonlist-v1') || 'null'); } catch (e) { data = null; }
        if (!data) data = { topics: [], lists: [], items: [] };
        const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
        let topicId = null;
        if (a.tema && a.tema.trim()) {
            const nombre = a.tema.trim(), ex = data.topics.find(t => norm(t.name) === norm(nombre));
            topicId = ex ? ex.id : (() => { const id = uid(); data.topics.push({ id, name: nombre, collapsed: false }); return id; })();
        }
        const listId = uid();
        data.lists.push({ id: listId, name: a.nombre, topicId, images: [] });
        (Array.isArray(a.elementos) ? a.elementos : []).forEach(t => { if (t && String(t).trim()) data.items.push({ id: uid(), listId, text: String(t).trim().slice(0, 120), done: false }); });
        lsSet('pichonlist-v1', JSON.stringify(data));
        return '📋 Lista **' + a.nombre + '**' + (a.tema ? ' (en «' + a.tema + '»)' : '') + ' creada con ' + ((a.elementos || []).length) + ' elementos. Ábrela desde **PichonList**.';
    }
    function ejecutarNota(a) {
        let notes; try { notes = JSON.parse(lsGet('pichon_notes_v2') || '[]'); } catch (e) { notes = []; }
        const contenido = esc(a.contenido || '').split('\n').join('<br>');
        notes.unshift({ id: Date.now(), title: esc(a.titulo || ''), content: contenido, color: '#d4af37' });
        lsSet('pichon_notes_v2', JSON.stringify(notes));
        return '📝 Nota **' + a.titulo + '** creada. Ábrela desde **PichonDocs**.';
    }
    function ejecutarIdioma(a) {
        if (window.PichisoftIdiomas) { window.PichisoftIdiomas.abrir(); }
        return '🌐 Abrí el panel de traducción para que elijas "' + (a.codigo || '') + '" (no puedo seleccionarlo yo, pero ya está abierto el panel).';
    }
    function leerDatosApp(app) {
        if (app === 'alarmas') { let S; try { S = JSON.parse(lsGet('pichonalarm.v1') || 'null'); } catch (e) { S = null; } return JSON.stringify((S && S.alarmas || []).map(a => ({ hora: a.hora, etiqueta: a.etiqueta, activa: a.activa, dias: a.dias }))); }
        if (app === 'calendario') { let ev; try { ev = JSON.parse(lsGet('events') || '{}'); } catch (e) { ev = {}; } return JSON.stringify(Object.entries(ev).map(([k, v]) => { const [y, mo, d] = k.split('-').map(Number); return { fecha: d + '/' + (mo + 1) + '/' + y, titulo: v.title, descripcion: v.text }; })); }
        if (app === 'listas') { let d; try { d = JSON.parse(lsGet('pichonlist-v1') || 'null'); } catch (e) { d = null; } if (!d) return '[]'; return JSON.stringify(d.lists.map(l => ({ nombre: l.name, tema: (d.topics.find(t => t.id === l.topicId) || {}).name || null, elementos: d.items.filter(i => i.listId === l.id).map(i => ({ texto: i.text, hecho: i.done })) }))); }
        if (app === 'notas') { let n; try { n = JSON.parse(lsGet('pichon_notes_v2') || '[]'); } catch (e) { n = []; } return JSON.stringify(n.slice(0, 30).map(x => ({ titulo: x.title, contenido: (x.content || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '') }))); }
        return '[]';
    }

    async function ejecutarCalls(calls) {
        const confirmaciones = [];
        let extra = '', memoria = false;
        for (const c of calls) {
            try {
                if (c.name === 'crear_alarma') confirmaciones.push(ejecutarAlarma(c.args));
                else if (c.name === 'crear_evento') confirmaciones.push(ejecutarEvento(c.args));
                else if (c.name === 'crear_lista') confirmaciones.push(ejecutarLista(c.args));
                else if (c.name === 'crear_nota') confirmaciones.push(ejecutarNota(c.args));
                else if (c.name === 'cambiar_idioma') confirmaciones.push(ejecutarIdioma(c.args));
                else if (c.name === 'leer_datos') extra += '\n[' + c.args.app + ']: ' + leerDatosApp(c.args.app);
                else if (c.name === 'recordar') { memoriaAgregar(c.args.dato); memoria = true; }
                else if (c.name === 'olvidar_memoria') { memoriaOlvidar(c.args || {}); memoria = true; }
            } catch (e) { console.error(e); }
        }
        return { confirmaciones, extra, memoria };
    }

    /* ================= CHAT: envío / render ================= */

    function pensar(holder, n) {
        const ms = n.pensandoMs || 3000, pasos = n.pasos;
        const wrap = el('div', 'pai-think'); holder.append(wrap);
        log.scrollTop = log.scrollHeight;
        if (!pasos.length) {
            wrap.append(el('span', 'pai-live', 'Pensando...'));
            return new Promise(r => setTimeout(() => { wrap.remove(); r(); }, ms));
        }
        const b = el('button', 'pai-think-b'), t = el('span', 'pai-live', 'Pensando...'), l = el('div', 'pai-steps');
        b.type = 'button'; b.append(t); wrap.append(b, l);
        b.onclick = () => { l.classList.toggle('open'); b.classList.toggle('open'); log.scrollTop = log.scrollHeight; };
        const tms = [];
        pasos.forEach((s, i) => tms.push(setTimeout(() => { l.append(el('div', null, s)); }, Math.floor(ms * i / pasos.length))));
        return new Promise(r => setTimeout(() => {
            tms.forEach(clearTimeout);
            if (l.children.length < pasos.length) { l.textContent = ''; pasos.forEach(s => l.append(el('div', null, s))); }
            t.className = ''; t.textContent = 'Pensó durante ' + Math.round(ms / 1000) + ' s';
            r();
        }, ms));
    }

    function enviarNodo(n, label) {
        if (busy || (n.ok && !n.ok())) return;
        const txt = label || n.dice || n.nombre;
        ultUser = txt;
        dibujarUsuario(txt);
        guardarMsg({ r: 'u', t: txt });
        pintarLista();
        if (n.fn) n.fn();
        else if (n.ia) responderConIA(n.ia);
        else responder(n);
    }

    async function responder(n) {
        busy = true; card.classList.add('busy');
        stopRequested = false; abortAnim = false;
        abortCtrl = new AbortController();
        let inicia = false;
        try {
            actualizarBotonEnvio();
            for (let h = 0; n && n.ir && REG[n.ir] && h < 5; h++) n = REG[n.ir];
            inicia = !!(n && n.iniciaForm);
            if (!n || !n.texto.length) n = SIN_CONFIGURAR;
            const lineas = n.texto.map(dinamico);
            const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div');
            log.append(msg);
            await pensar(msg, n);
            if (stopRequested) { msg.remove(); return; }
            msg.append(cuerpo);
            parsearMensaje(lineas.join('\n'), cuerpo, n);
            guardarMsg({ r: 'a', l: lineas, k: (n.key && REGK[n.key] === n) ? n.key : '' });
            if (!n.nohist && ultUser) pushHist(ultUser, lineas.join('\n'));
            if (!abortAnim) await revelar(cuerpo);
        } catch (e) { console.error(e); }
        finally {
            busy = false; card.classList.remove('busy');
            abortCtrl = null; actualizarBotonEnvio();
            log.scrollTop = log.scrollHeight;
        }
        if (inicia) iniciarForm();
    }
    let modal = null, log = null, inp = null, card = null, busy = false;
    let abortCtrl = null, abortAnim = false, stopRequested = false;
    let actualizarInput = () => { };
    const enfocar = () => { if (!matchMedia('(pointer: coarse)').matches) inp.focus(); };

    function dibujarUsuario(txt, adjs) {
        const d = el('div', 'pai-msg pai-user');
        if (adjs && adjs.length) { const aw = el('div', 'pai-adjs-msg'); adjs.forEach(a => aw.append(el('span', 'pai-adjtag', (a.nombre || 'archivo')))); d.append(aw); }
        const t = el('div'); inline(txt, t); d.append(t);
        const acts = el('div', 'pai-msgacts');
        const cp = el('button', 'pai-mact', ''); cp.type = 'button'; const cpi = el('i', 'pai-ico'); cpi.style.setProperty('--ic', mask(ICON_COPY)); cp.append(cpi);
        cp.title = 'Copiar'; cp.onclick = () => copiarTexto(txt, { set textContent(v) { } });
        const ed = el('button', 'pai-mact', ''); ed.type = 'button'; const edi = el('i', 'pai-ico'); edi.style.setProperty('--ic', mask(ICON_EDIT)); ed.append(edi);
        ed.title = 'Editar'; ed.onclick = () => editarMensaje(d, txt);
        const dl = el('button', 'pai-mact', ''); dl.type = 'button'; const dli = el('i', 'pai-ico'); dli.style.setProperty('--ic', mask(ICON_TRASH)); dl.append(dli);
        dl.title = 'Eliminar'; dl.onclick = () => { borrarPar(d); };
        acts.append(cp, ed, dl); d.append(acts);
        log.append(d);
        d.dataset.txt = txt;
        return d;
    }

    function editarMensaje(nodoUser, txt) {
        if (busy) detener();
        const next = nodoUser.nextSibling;
        nodoUser.remove();
        if (next && next.classList && next.classList.contains('pai-ai')) next.remove();
        const c = act();
        const idx = c.msgs.findIndex(m => m.r === 'u' && m.t === txt);
        if (idx !== -1) c.msgs.splice(idx, (c.msgs[idx + 1] && c.msgs[idx + 1].r === 'a') ? 2 : 1);
        for (let i = c.hist.length - 1; i >= 0; i--) {
            if (c.hist[i].role === 'user' && c.hist[i].content === txt) {
                c.hist.splice(i, (c.hist[i + 1] && c.hist[i + 1].role === 'assistant') ? 2 : 1);
                break;
            }
        }
        guardar();
        inp.value = txt;
        actualizarInput();
        enfocar();
    }

    function borrarPar(nodoUser) {
        const next = nodoUser.nextSibling;
        const c = act();
        const idx = c.msgs.findIndex(m => m.r === 'u' && m.t === nodoUser.dataset.txt);
        if (idx !== -1) { c.msgs.splice(idx, idx + 2 <= c.msgs.length && c.msgs[idx + 1] && c.msgs[idx + 1].r === 'a' ? 2 : 1); guardar(); }
        nodoUser.remove(); if (next && next.classList && next.classList.contains('pai-ai')) next.remove();
    }

    const plano = s => s.replace(/^(\s*-\s+)\[([^\]]+)\]\s*$/, '$1$2');


    function dibujarIA(lineas, meta, puedeReintentar, textoOrigUser, k) {
        const m = el('div', 'pai-msg pai-ai'), b = el('div');
        if (meta && meta.s) m.append(cajaPenso(meta.s, meta.th));
        const nd = (k && REGK[k]) || (!k && recuperar(lineas)) || null;
        parsearMensaje(nd ? lineas.join('\n') : lineas.map(plano).join('\n'), b, nd || nodoNuevo(0));
        if (meta && meta.sources && meta.sources.length) {
            const sw = el('div', 'pai-sources');
            sw.append(el('span', 'pai-srcl', 'Fuentes: '));
            meta.sources.forEach(s => { const a = el('a', null, s.t || s.u); a.href = s.u; a.target = '_blank'; a.rel = 'noopener'; sw.append(a, document.createTextNode(' ')); });
            b.append(sw);
        }
        m.append(b);
        const acts = el('div', 'pai-msgacts');
        const txtFinal = lineas.join('\n');
        const cp = el('button', 'pai-mact', ''); cp.type = 'button'; const cpi = el('i', 'pai-ico'); cpi.style.setProperty('--ic', mask(ICON_COPY)); cp.append(cpi);
        cp.title = 'Copiar'; cp.onclick = () => copiarTexto(txtFinal, { set textContent(v) { } });
        acts.append(cp);
        if (puedeReintentar) {
            const rt = el('button', 'pai-mact', ''); rt.type = 'button'; const rti = el('i', 'pai-ico'); rti.style.setProperty('--ic', mask(ICON_RETRY)); rt.append(rti);
            rt.title = 'Reintentar'; rt.onclick = () => { m.remove(); enviarTexto(textoOrigUser, true); };
            acts.append(rt);
        }
        m.append(acts);
        log.append(m);
        return m;
    }
    function bienvenida() { const msg = el('div', 'pai-msg pai-ai'), cuerpo = el('div'); bloques(CFG.bienvenida.map(s => s.replace('{usuario}', (window.Pichisoft && window.Pichisoft.user && window.Pichisoft.user.name) || 'usuario')), cuerpo); msg.append(cuerpo); log.append(msg); }
    function pintarChat() {
        log.textContent = '';
        const c = act();
        if (!c.msgs.length) bienvenida();
        else c.msgs.forEach((m, idx) => {
            if (m.r === 'u') dibujarUsuario(m.t, m.adjs);
            else dibujarIA(m.l, m, false, '', m.k);
        });
        log.scrollTop = log.scrollHeight;
        pintarLista();
    }

    async function getIdToken() {
        try { const a = FB() && FB().auth; if (a && a.currentUser) return await a.currentUser.getIdToken(); } catch (e) { }
        return '';
    }
    async function llamarIA(texto, imgsArr, textosArr, signal, extra) {
        const nombre = (window.Pichisoft && window.Pichisoft.user && window.Pichisoft.user.name) || 'usuario';
        const activo = modoActivo();
        const bloq = ['web', 'accion', 'code'].filter(c => LIM[activo][c] && bloqueadoHasta(activo, c));
        let mensajeFinal = texto;
        (textosArr || []).forEach(t => { mensajeFinal += '\n\n[ARCHIVO: ' + t.nombre + ']\n' + t.texto + '\n[FIN ARCHIVO]'; });
        try {
            const idToken = await getIdToken();
            const res = await fetch(CFG.workerUrl, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },

                body: JSON.stringify({
                    message: mensajeFinal, history: act().hist.slice(-8), userName: nombre, apodo: getApodo(), idToken,
                    modo: activo,
                    modos: modosEfectivos(activo), imgs: (imgsArr || []).map(i => ({ mime: i.mime, data: i.data })),
                    memoria: activo === 'pro' ? memoriaLeer() : [], bloq, extra: extra || ''
                }),
                signal
            });
            const data = await res.json();
            if (data.limit) {
                if (data.buckets) Object.entries(data.buckets).forEach(([cat, b]) => { LIMC[data.modo + '_' + cat] = b; });
                cartel = { modo: data.modo, hasta: data.hasta };
                refrescarLimite();
                return { ok: false, limit: true, t: '', modo: data.modo, hasta: data.hasta };
            }
            if (data.buckets) Object.entries(data.buckets).forEach(([cat, b]) => { LIMC[activo + '_' + cat] = b; });
            if (data.reply != null || (data.calls && data.calls.length)) return { ok: true, t: data.reply || '', th: data.thoughts || '', calls: data.calls || [], sources: data.sources || [], meta: data.meta || null };
            return { ok: false, t: data.error || 'No pude obtener respuesta de la IA.' };
        } catch (e) {
            if (e && e.name === 'AbortError') throw e;
            console.error(e);
            return { ok: false, t: 'No tengo conexión en este momento. Intenta de nuevo.' };
        }
    }
    function detener() {
        stopRequested = true;
        abortAnim = true;
        abortCtrl?.abort();
    }

    function actualizarBotonEnvio() {
        const send = modal && modal.querySelector('.pai-send');
        if (!send) return;
        const ico = send.querySelector('.pai-ico');
        if (busy) {
            ico.style.setProperty('--ic', mask(ICON_STOP));
            send.setAttribute('aria-label', 'Detener');
            send.disabled = false;
            send.classList.add('pai-stop');
        } else {
            ico.style.setProperty('--ic', mask(ICON_SEND));
            send.setAttribute('aria-label', 'Enviar');
            send.disabled = card.classList.contains('pai-locked') || !(inp.value.trim() || adjuntos.length);
            send.classList.remove('pai-stop');
        }
    }

    function crearPasosEnVivo() {
        const wrap = el('div', 'pai-think');
        const b = el('button', 'pai-think-b', 'Pensando…');
        b.type = 'button';
        wrap.append(b);
        wrap._stop = () => { };
        return wrap;
    }
    async function responderConIA(texto, esReintento) {
        await limCargar();                      // trae el contador real (sirve entre dispositivos)
        const activo = modoActivo();
        const h0 = bloqueadoHasta(activo, catEstimada(texto, activo));
        if (h0) { cartel = { modo: activo, hasta: h0 }; refrescarLimite(); return; }
        busy = true; card.classList.add('busy');
        stopRequested = false; abortAnim = false;
        abortCtrl = new AbortController();

        const holder = el('div', 'pai-msg pai-ai');
        const think = crearPasosEnVivo();
        holder.append(think);
        log.append(holder); log.scrollTop = log.scrollHeight;

        const imgsEnviar = adjuntos.filter(a => a.mime), textosEnviar = adjuntos.filter(a => a.texto);
        const t0 = Date.now();
        try {
            actualizarBotonEnvio();
            let r = await llamarIA(texto, imgsEnviar, textosEnviar, abortCtrl.signal);
            if (stopRequested) {
                think._stop?.();
                holder.textContent = '';
                holder.append(el('div', null, 'Has interrumpido a la rAI.'));
                return;
            }
            let extraTotal = '';
            if (r.ok && r.calls && r.calls.length) {
                const ex = await ejecutarCalls(r.calls);
                ex.confirmaciones.forEach(c => {
                    const m2 = el('div', 'pai-msg pai-ai pai-confirm'), b2 = el('div');
                    bloques([c], b2); m2.append(b2); log.append(m2);
                });
                if (ex.memoria) log.append(el('div', 'pai-memnote', 'Memoria guardada actualizada.'));
                extraTotal = ex.extra;
                if (extraTotal) {
                    const r2 = await llamarIA(texto, imgsEnviar, textosEnviar, abortCtrl.signal, extraTotal);
                    r2.extra = extraTotal;
                    if (r2.ok) r = r2;
                }
            }
            if (stopRequested) {
                think._stop?.();
                holder.textContent = '';
                holder.append(el('div', null, 'Has interrumpido a la rAI.'));
                return;
            }
            if (!holder.parentNode) return;
            const secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
            if (r.ok) {
                const lineas = (r.t || (r.calls && r.calls.length ? '' : 'No pude generar una respuesta.')).split('\n').filter((l, i, a) => !(l === '' && i === a.length - 1));
                if (lineas.join('').trim() || !r.calls || !r.calls.length) {
                    holder.remove();
                    const msg = dibujarIA(lineas.length ? lineas : [''], { s: secs, th: r.th, sources: r.sources }, true, texto);
                    const cuerpo = msg.querySelector('div');
                    if (!abortAnim) await revelar(cuerpo);
                    guardarMsg({ r: 'a', l: lineas, s: secs, th: r.th || '', sources: r.sources || [] });
                    pushHist(texto, lineas.join('\n'));
                } else {
                    holder.remove();
                    if (!r.limit) {
                        const msg = el('div', 'pai-msg pai-ai'), b = el('div');
                        bloques([r.t], b); msg.append(b); log.append(msg);
                    }
                }
            } else if (r.limit) {
                holder.remove();
            } else {
                holder.remove();
                const msg = el('div', 'pai-msg pai-ai'), b = el('div');
                bloques([r.t], b); msg.append(b); log.append(msg);
            }
        } catch (e) {
            think._stop?.();
            if (e.name === 'AbortError' || stopRequested) {
                holder.textContent = '';
                holder.append(el('div', null, 'Has interrumpido a la rAI.'));
            } else {
                console.error(e);
                think.remove();
                const b = el('div'); b.textContent = 'Ocurrió un error. Intenta de nuevo.'; holder.append(b);
            }
        } finally {
            busy = false;
            card.classList.remove('busy');
            abortCtrl = null;
            adjuntos = [];
            renderAdjuntos();
            actualizarBotonEnvio();
            log.scrollTop = log.scrollHeight;
            cooldownHasta = Date.now() + MODOS[activo].cooldown;
            // Actualiza los límites en 2do plano sin bloquear la interfaz
            limCargar().catch(console.error);
        }
    }

    function enviarTexto(txt, esReintento) {
        txt = (txt || '').trim(); if ((!txt && !adjuntos.length) || busy) return;
        if (FORM && FORM.activo) {
            const i = FORM.resp.length, P = FORM_DEF.preguntas[i], nt = norm(txt);
            const o = P && P.opciones.find(x => norm(x.nombre) === nt || (x.dice && norm(x.dice) === nt));
            ultUser = txt;
            dibujarUsuario(txt);
            guardarMsg({ r: 'u', t: txt });
            pintarLista();
            if (o) elegir(i, o);
            else if (/^(cancelar|cancela|salir)$/.test(nt)) { FORM = null; responder(nodoTexto(['Formulario cancelado.'])); }
            else responder(nodoTexto(['Elige una de las opciones, o escribe "cancelar" para salir.']));
            return;
        }
        if (esReintento && !verificarLimite(txt)) return;
        const ap = detectarApodo(txt);
        if (!esReintento) {
            ultUser = txt; dibujarUsuario(txt, adjuntos.slice());
            guardarMsg({ r: 'u', t: txt, adjs: adjuntos.map(a => ({ nombre: a.nombre })) });
            pintarLista();
        }
        if (ap) { const msg = el('div', 'pai-msg pai-ai'), b = el('div'); bloques([ap], b); msg.append(b); log.append(msg); return; }
        responderConIA(txt, esReintento);
    }

    function envolver(m) {
        const s = inp.selectionStart, e = inp.selectionEnd, v = inp.value;
        inp.value = v.slice(0, s) + m + v.slice(s, e) + m + v.slice(e);
        const pos = s === e ? s + m.length : e + m.length * 2;
        actualizarInput(); inp.focus(); inp.setSelectionRange(pos, pos);
    }

    const CSS = `
#pai-modal .pai-card{position:relative;display:flex;flex-direction:column;width:min(720px,94vw);height:min(84vh,780px);max-height:92vh;padding:0;overflow:hidden;background:#0d0d0d;border:1px solid var(--gold,#d4af37);border-radius:16px}
#pai-modal .pf-header{flex:none;flex-wrap:wrap;gap:6px}
#pai-modal .pai-card{
  /* ...lo que ya tiene... */
  background: color-mix(in srgb, var(--gold, #d4af37) 6%, #0d0d0d);
  border-color: var(--gold, #d4af37);
}
.pai-ai{
  background: color-mix(in srgb, var(--gold, #d4af37) 4%, #171717);
  border-color: color-mix(in srgb, var(--gold, #d4af37) 25%, #2c2c2c);
}
.pai-user{
  background: color-mix(in srgb, var(--gold, #d4af37) 12%, #2a2412);
  border-color: var(--gold, #d4af37);
}
.pai-confirm{
  border-color: var(--gold, #d4af37) !important;
  background: color-mix(in srgb, var(--gold, #d4af37) 10%, #1d1a10) !important;
}
.pai-mcard.on{
  border-color: var(--gold, #d4af37);
  background: color-mix(in srgb, var(--gold, #d4af37) 8%, #1d1a10);
}
.pai-desc{flex:none;padding:8px 18px;font-size:.82rem;color:#bdbdbd;border-bottom:1px solid #262626}
.pai-log{flex:1;min-height:0;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain;position:relative}
.pai-msg{max-width:92%;padding:10px 13px;border-radius:14px;font-size:.92rem;line-height:1.5;word-break:break-word;user-select:text}
.pai-user{align-self:flex-end;background:#2a2412;border:1px solid var(--gold,#d4af37);color:#fff;border-bottom-right-radius:4px}
.pai-ai{align-self:flex-start;background:#171717;border:1px solid #2c2c2c;color:#e8e8e8;border-bottom-left-radius:4px}
.pai-confirm{border-color:var(--gold,#d4af37)!important;background:#1d1a10!important}
.pai-x{display:none!important}
.pai-t1{font-size:1.1rem;font-weight:bold;color:var(--gold2,#f1d98a);margin:2px 0 6px}
.pai-t2{font-size:.96rem;font-weight:bold;color:var(--gold,#d4af37);margin:8px 0 4px}
.pai-p{margin:0 0 6px}
.pai-gap{line-height:.9}
.pai-ul{margin:4px 0 6px;padding-left:20px}
.pai-ai a{display:inline-block;padding:0 10px;margin:1px;border-radius:999px;text-decoration:none;color:var(--gold2,#e8c872);background:color-mix(in srgb,var(--gold,#d4af37) 14%,transparent);border:1px solid color-mix(in srgb,var(--gold,#d4af37) 45%,transparent)}
.pai-ai a:hover{background:linear-gradient(135deg,var(--gold2,#f3d98b),var(--gold,#d4af37));color:#15110a}
.pai-msg code{font-family:ui-monospace,Consolas,monospace}
.pai-mono{background:#0a0a0a;border:1px solid #333;border-radius:5px;padding:1px 5px;font-size:.86em}
.pai-chipb{display:inline-block;margin:2px 3px 2px 0;padding:2px 11px;border-radius:999px;border:1px solid var(--gold,#d4af37);background:#1d1a10;color:var(--gold2,#f1d98a);font-size:.88em;font-weight:bold;cursor:pointer}
.pai-chipb:hover{background:var(--gold,#d4af37);color:#111}
.pai-panelb::after{content:" ↗"}
.pai-tbl{display:block;overflow-x:auto;max-width:100%;border-collapse:collapse;margin:6px 0;font-size:.85rem}
.pai-tbl th,.pai-tbl td{border:1px solid #333;padding:5px 10px;text-align:left}
.pai-tbl th{background:#222;color:var(--gold2,#f1d98a)}
.pai-think{font-size:.82rem;color:#8a8a8a;margin-bottom:4px}
.pai-think-b{background:none;border:0;color:#9a9a9a;padding:0;font-size:inherit;display:inline-flex;align-items:center;gap:6px;cursor:pointer}
.pai-think-b::after{content:"▾";font-size:.8em;transition:transform .15s}
.pai-think-b.open::after{transform:rotate(180deg)}
.pai-live{animation:pai-pulse 1.2s ease-in-out infinite}
@keyframes pai-pulse{50%{opacity:.35}}
.pai-steps{display:none;margin:6px 0 4px;padding-left:10px;border-left:2px solid #333;color:#777;font-size:.8rem;line-height:1.6}
.pai-steps.open{display:block}
.pai-sources{margin-top:8px;font-size:.78rem;color:#999;display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.pai-sources a{font-size:.78rem;padding:1px 8px}
.pai-msgacts{display:flex;gap:4px;margin-top:6px;opacity:.55}
.pai-msgacts:hover{opacity:1}
.pai-mact{width:26px;height:26px;border:0;border-radius:6px;background:none;color:#aaa;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.pai-mact:hover{background:#2a2a2a;color:var(--gold2,#f1d98a)}
.pai-adjs-msg,.pai-adjs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
.pai-adjtag{background:#111;border:1px solid #333;border-radius:6px;padding:2px 8px;font-size:.75rem;color:#ccc}
.pai-adj{display:flex;align-items:center;gap:4px;background:#161616;border:1px solid #333;border-radius:999px;padding:3px 4px 3px 10px;font-size:.78rem}
.pai-adjx{width:18px;height:18px;border:0;border-radius:50%;background:#2a2a2a;color:#ccc;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}
.pai-adjx .pai-ico{width:10px;height:10px}
/* código */
.pai-codewrap{margin:6px 0;border:1px solid #2c2c2c;border-radius:10px;overflow:hidden;background:#0a0a0a}
.pai-codebar{display:flex;justify-content:flex-end;padding:5px 8px;background:#141414;border-bottom:1px solid #262626}
.pai-copyb{display:inline-flex;align-items:center;gap:5px;background:#1d1d1d;border:1px solid var(--gold,#d4af37);color:var(--gold2,#f1d98a);border-radius:6px;padding:3px 8px;font-size:.74rem;font-weight:bold;cursor:pointer}
.pai-copyb:hover{background:var(--gold,#d4af37);color:#111}
.pai-pre{margin:0;padding:10px 12px;overflow-x:auto;font-family:ui-monospace,Consolas,monospace;font-size:.82rem;line-height:1.5}
.pai-cm{color:#6a9955}.pai-cs{color:#ce9178}.pai-ck{color:#c586c0}.pai-cn{color:#b5cea8}
.pai-filecard{margin:6px 0;border:1px solid var(--gold,#d4af37);border-radius:10px;overflow:hidden;background:#151208}
.pai-fileh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;flex-wrap:wrap}
.pai-filen{font-weight:bold;color:var(--gold2,#f1d98a);font-family:ui-monospace,monospace;font-size:.85rem}
.pai-fileacts{display:flex;gap:6px}
.pai-fbtn{width:auto!important;height:auto!important;padding:4px 10px!important;font-size:.74rem!important;display:inline-flex;align-items:center;gap:5px}
.pai-fcode{padding:0 12px 10px;overflow-x:auto;font-family:ui-monospace,Consolas,monospace;font-size:.8rem;line-height:1.5}
.pai-ico{width:14px;height:14px;display:block;background:currentColor;-webkit-mask:var(--ic) center/contain no-repeat;mask:var(--ic) center/contain no-repeat}
/* quick/row */
.pai-row{flex:none;display:flex;align-items:flex-end;gap:6px;padding:8px 14px 14px;flex-wrap:wrap}
.pai-f{width:30px;height:36px;border-radius:8px;border:1px solid #333;background:#161616;color:#ddd;font-size:.9rem;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}
.pai-f:hover{border-color:var(--gold,#d4af37);color:var(--gold2,#f1d98a)}
.pai-row textarea{flex:1 1 140px;min-width:0;box-sizing:border-box;height:38px;max-height:140px;resize:none;overflow-y:auto;line-height:1.4;background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:8px 12px;font:16px/1.4 Verdana,sans-serif;outline:0}
.pai-row textarea:focus{border-color:var(--gold,#d4af37)}
.pai-user{white-space:pre-wrap}
.pai-send{width:38px;height:38px;border:0;border-radius:10px;background:linear-gradient(135deg,var(--gold2,#f1d98a),var(--gold,#d4af37));color:#1a1405;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
.pai-send:disabled{opacity:.3;cursor:not-allowed}
.pai-send .pai-ico,.pai-f .pai-ico{width:17px;height:17px}
.pai-card.busy .pai-row .pai-f{opacity:.5;pointer-events:none}
.pai-card.busy .pai-modob,
.pai-card.busy .pai-mpanel,
.pai-card.busy .pai-mpanel .pai-f,
.pai-card.pai-locked .pai-modob,
.pai-card.pai-locked .pai-mpanel,
.pai-card.pai-locked .pai-mpanel .pai-f,
.pai-card.pai-locked .pf-header,
.pai-card.pai-locked .pf-header .pai-f,
.pai-card.pai-locked .pf-close{
  opacity:1;
  pointer-events:auto;
}
.pai-card.busy .pai-send{opacity:1;pointer-events:auto}
.pai-card .pf-header,.pai-card .pai-mpanel{position:relative;z-index:8}
.pai-adjs{padding:0 14px}
/* menú chats */
.pai-menub{width:auto!important;padding:0 10px!important;margin-right:4px;height:30px!important;font-size:.78rem!important}
.pai-scrim{position:absolute;inset:0;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .2s;z-index:5}
.pai-scrim.open{opacity:1;pointer-events:auto}
.pai-side{position:absolute;top:0;bottom:0;left:0;width:min(300px,86%);background:#101010;border-right:1px solid var(--gold,#d4af37);transform:translateX(-102%);transition:transform .22s;z-index:6;display:flex;flex-direction:column;padding:12px;gap:10px}
.pai-side.open{transform:none}
.pai-sidet{display:flex;align-items:center;justify-content:space-between;font-weight:bold;color:var(--gold2,#f1d98a)}
.pai-busq{background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:8px 10px;font:14px Verdana,sans-serif;outline:0}
.pai-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:4px}
.pai-it{display:flex;align-items:center;gap:2px;border-radius:10px}
.pai-it:hover{background:#181818}
.pai-it.on{background:#1d1a10}
.pai-itx{flex:1;min-width:0;background:none;border:0;color:#ddd;text-align:left;padding:8px;cursor:pointer;display:flex;flex-direction:column;gap:2px}
.pai-itt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.86rem}
.pai-itm{font-size:.68rem;color:#777}
.pai-ib{width:26px;height:26px;border:0;border-radius:7px;background:none;color:#aaa;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;flex:none}
.pai-ib:hover{background:#2a2a2a;color:var(--gold2,#f1d98a)}
.pai-empty{color:#777;font-size:.85rem;text-align:center;padding:16px 0}
.pai-dlg{position:absolute;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;z-index:12;padding:16px}
.pai-dlgb{width:min(360px,100%);background:var(--pc-surface, #141414);border:1px solid var(--pc-accent, var(--gold, #d4af37));border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px;box-shadow:0 12px 40px rgba(0,0,0,.7)}
.pai-dlgt{font-weight:bold;color:var(--gold2,#f1d98a)}
.pai-dlgp{font-size:.88rem;color:#ccc;line-height:1.5}
.pai-dlgb input{background:#000;border:1px solid #333;border-radius:10px;color:#fff;padding:9px 12px;font:16px Verdana,sans-serif;outline:0}
.pai-dlgr{display:flex;justify-content:flex-end;gap:8px}
.pai-dlgr .pai-f{width:auto;padding:0 14px;height:34px}
.pai-danger{
    background: linear-gradient(135deg, var(--pc-accent2, var(--gold2, #f1d98a)), var(--pc-accent, var(--gold, #d4af37))) !important;
    color: #15110a !important;
    border: none !important;
    font-weight: bold;
    box-shadow: 0 4px 14px color-mix(in srgb, var(--gold, #d4af37) 35%, transparent);
}
.pai-danger:hover{ filter: brightness(1.1); transform: translateY(-1px); }
/* modo */
.pai-modob{width:auto!important;padding:0 10px!important;height:30px!important;font-size:.76rem!important;font-weight:bold;color:var(--gold2,#f1d98a)!important;border-color:var(--gold,#d4af37)!important}
.pai-mpanel{position:absolute;top:52px;right:14px;left:14px;max-width:420px;margin-left:auto;background:#121212;border:1px solid var(--gold,#d4af37);border-radius:14px;padding:12px;z-index:11;display:none;max-height:70vh;overflow-y:auto;box-shadow:0 20px 50px rgba(0,0,0,.7)}
.pai-mpanel.open{display:block}
.pai-mref{font-size:.75rem;color:#999;padding:4px 0}
.pai-mcard{border:1px solid #2c2c2c;border-radius:10px;padding:10px;margin-bottom:8px;background:#161616}
.pai-mcard.on{border-color:var(--gold,#d4af37);background:#1d1a10}
.pai-mh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.pai-mn{font-weight:bold;color:#fff}
.pai-mp{color:var(--gold2,#f1d98a);font-size:.82rem;white-space:nowrap}
.pai-md{font-size:.8rem;color:#bbb;margin:4px 0}
.pai-mlim{font-size:.72rem;color:#888;margin-bottom:8px}
.pai-mbtn{width:100%!important;height:auto!important;padding:8px!important;font-size:.82rem!important}
.pai-welc{position:absolute;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;z-index:13;padding:20px}
.pai-welcb{background:linear-gradient(180deg,#1d1a10,#0d0d0d);border:1.5px solid var(--gold,#d4af37);border-radius:16px;padding:24px;text-align:center;max-width:360px}
.pai-welct{font-size:1.3rem;font-weight:bold;color:var(--gold2,#f1d98a);margin-bottom:10px}
.pai-welcd{color:#ddd;font-size:.9rem;line-height:1.5;margin-bottom:16px}
.pai-welcx{width:auto!important;height:auto!important;padding:8px 18px!important}
.pai-quick{flex:none;display:flex;flex-wrap:wrap;gap:6px;padding:6px 14px 0;max-height:90px;overflow-y:auto}
.pai-q{padding:5px 12px;border-radius:999px;border:1px solid #3a3a3a;background:#161616;color:#ddd;font-size:.78rem;cursor:pointer;font-family:inherit}
.pai-q:hover{border-color:var(--gold,#d4af37);color:var(--gold2,#f1d98a)}
.pai-send.pai-stop{background:linear-gradient(135deg,#ff8a80,#c0392b)!important;color:#fff!important}
.pai-limit{flex:none;margin:6px 14px 0;padding:10px 12px;border:1px solid var(--gold,#d4af37);border-radius:10px;background:color-mix(in srgb,var(--gold,#d4af37) 10%,#1d1a10);color:var(--gold2,#f1d98a);font-size:.84rem;line-height:1.45;text-align:center}
.pai-warn{flex:none;margin:6px 14px 0;padding:8px 12px;border:1px solid #b58900;border-radius:10px;background:rgba(181,137,0,.12);color:#f1c40f;font-size:.82rem;line-height:1.4;text-align:center}
.pai-sesionb{width:30px!important;height:30px!important;padding:0!important;margin-right:4px}
.pai-sesionb .pai-ico{width:14px;height:14px}
.pai-sesionp{position:absolute;top:52px;right:14px;max-width:380px;min-width:280px;background:#121212;border:1px solid var(--gold,#d4af37);border-radius:14px;padding:12px;z-index:11;display:none;max-height:70vh;overflow-y:auto;box-shadow:0 20px 50px rgba(0,0,0,.7)}
.pai-sesionp.open{display:block}
.pai-sesion-t{font-weight:bold;color:var(--gold2,#f1d98a);margin-bottom:10px;font-size:.9rem}
.pai-sesion-row{display:grid;grid-template-columns:1fr auto;gap:4px 10px;margin-bottom:10px;font-size:.8rem}
.pai-sesion-n{color:#ddd;font-weight:600}
.pai-sesion-v{color:#aaa;text-align:right;font-size:.75rem}
.pai-sesion-b{grid-column:1/-1;height:6px;background:#222;border-radius:3px;overflow:hidden}
.pai-sesion-b>div{height:100%;background:linear-gradient(90deg,var(--gold,#d4af37),var(--gold2,#f1d98a));transition:width .3s}
.pai-sesion-row.pai-bloq .pai-sesion-b>div{background:#c0392b}
.pai-sesion-row.pai-bloq .pai-sesion-n,.pai-sesion-row.pai-bloq .pai-sesion-v{color:#e74c3c}
.pai-card.pai-locked .pai-row,.pai-card.pai-locked .pai-quick,.pai-card.pai-locked .pai-adjs{opacity:.4;pointer-events:none}
.pai-memnote{align-self:flex-start;font-size:.72rem;color:#777;padding:0 6px}
`;

    function crear() {
        const enviar = () => {
            if (busy || !(inp.value.trim() || adjuntos.length)) return;
            const enForm = FORM && FORM.activo;
            if (!enForm) {
                if (Date.now() < cooldownHasta) return;               // conserva el texto
                if (!verificarLimite(inp.value.trim())) return;       // muestra el cartel y conserva el texto
            }
            const v = inp.value; inp.value = ''; ajustar(); enviarTexto(v); enfocar();
        };
        if (modal) return;
        const st = el('style'); st.textContent = CSS; document.head.append(st);
        modal = el('div', 'pf-modal'); modal.id = 'pai-modal'; modal.setAttribute('translate', 'no');
        modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = '<div class="pf-card pai-card"><div class="pf-header"><h2></h2>' +
            '<button class="pf-close" type="button" aria-label="Cerrar">✕</button></div>' +
            '<div class="pai-desc"></div><div class="pai-log"></div><div class="pai-adjs"></div>' +
            '<div class="pai-quick"></div>' +
            '<div class="pai-row"><button class="pai-f pai-clear" type="button" title="Eliminar este chat"><i class="pai-ico"></i></button>' +
            '<button class="pai-f pai-clip" type="button" title="Adjuntar"><i class="pai-ico"></i></button>' +
            '<input type="file" class="pai-filein" multiple style="display:none">' +
            '<textarea rows="1" autocomplete="off" spellcheck="false"></textarea><button class="pai-send" type="button" disabled><i class="pai-ico"></i></button></div>' +
            '<div class="pai-mpanel"></div></div>';
        document.body.append(modal);
        card = modal.querySelector('.pai-card'); log = modal.querySelector('.pai-log'); inp = modal.querySelector('.pai-row textarea');
        inp.maxLength = 8000;
        inp.placeholder = CFG.placeholder;
        modal.querySelector('.pai-desc').textContent = CFG.descripcion;
        modal.querySelector('.pai-send .pai-ico').style.setProperty('--ic', mask(ICON_SEND));
        modal.querySelector('.pai-clear .pai-ico').style.setProperty('--ic', mask(ICON_TRASH));
        modal.querySelector('.pai-clip .pai-ico').style.setProperty('--ic', mask(ICON_PAPERCLIP));

        const hdr = modal.querySelector('.pf-header');
        const h2 = hdr.querySelector('h2'); h2.textContent = CFG.nombre;
        modoBtn = el('button', 'pai-f pai-modob');
        modoBtn.type = 'button'; modoBtn.append(el('span', 'pai-modo-txt', 'Tu modo: rAI Simple'));
        actualizarBotonModo();
        modoBtn.onclick = () => { if (modoPanel.classList.contains('open')) cerrarModoPanel(); else abrirModoPanel(); };
        hdr.insertBefore(modoBtn, hdr.querySelector('.pf-close'));
        const mb = el('button', 'pai-f pai-menub', '☰'); mb.type = 'button'; mb.title = 'Chats';
        mb.onclick = () => { if (!busy) abrirChats(); };
        hdr.insertBefore(mb, hdr.querySelector('.pf-close'));
        const sb = el('button', 'pai-f pai-sesionb'); sb.type = 'button'; sb.title = 'Sesión';
        sb.setAttribute('aria-label', 'Sesión');
        const sbi = el('i', 'pai-ico'); sbi.style.setProperty('--ic', mask(ICON_SESION)); sb.append(sbi);
        sb.onclick = () => { if (!busy) (sesionPanel.classList.contains('open') ? cerrarSesion() : abrirSesion()); };
        hdr.insertBefore(sb, hdr.querySelector('.pf-close'));
        modal.querySelector('.pf-close').onclick = cerrar;
        modal.addEventListener('click', e => { if (e.target === modal) cerrar(); });

        modoPanel = modal.querySelector('.pai-mpanel');
        sesionPanel = el('div', 'pai-sesionp');
        card.append(sesionPanel);
        scrim = el('div', 'pai-scrim'); scrim.onclick = cerrarChats();
        scrim.onclick = cerrarChats;
        side = el('div', 'pai-side');
        const top = el('div', 'pai-sidet'), x = el('button', 'pai-f', '✕'); x.type = 'button'; x.onclick = cerrarChats;
        top.append(el('span', null, 'Mis chats'), x);
        const nb = el('button', 'pai-f', '+ Nuevo chat'); nb.type = 'button'; nb.style.width = '100%'; nb.style.height = 'auto'; nb.style.padding = '9px';
        nb.onclick = () => { if (busy) return; crearChat(); pintarChat(); cerrarChats(); enfocar(); };
        busq = el('input', 'pai-busq'); busq.type = 'text'; busq.placeholder = 'Buscar…'; busq.oninput = pintarLista;
        lista = el('div', 'pai-list');
        side.append(top, nb, busq, lista);
        card.append(scrim, side);
        warnEl = el('div', 'pai-warn'); warnEl.style.display = 'none';
        cartelEl = el('div', 'pai-limit'); cartelEl.style.display = 'none';
        const adjs = modal.querySelector('.pai-adjs');
        card.insertBefore(warnEl, adjs);
        card.insertBefore(cartelEl, adjs);
        setInterval(() => { if (abierto()) refrescarLimite(); }, 1000);   // se actualiza solo
        const fin = modal.querySelector('.pai-filein');
        modal.querySelector('.pai-clip').onclick = () => fin.click();
        fin.onchange = () => { agregarArchivos(Array.from(fin.files)); fin.value = ''; };
        modal.addEventListener('dragover', e => { e.preventDefault(); });
        modal.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) agregarArchivos(Array.from(e.dataTransfer.files)); });

        const send = modal.querySelector('.pai-send');
        const ajustar = () => { inp.style.height = 'auto'; inp.style.height = Math.min(inp.scrollHeight + 2, 140) + 'px'; actualizarBotonEnvio(); };
        send.onclick = () => { if (busy) { detener(); return; } enviar(); };
        inp.addEventListener('input', ajustar);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); enviar(); } });

        inp.addEventListener('paste', async e => {
            const cd = e.clipboardData;
            const files = Array.from(cd && cd.files || []);
            if (files.length) {
                e.preventDefault();
                await agregarArchivos(files);
                ajustar();
                return;
            }
            const txt = (cd && cd.getData('text/plain')) || '';
            if (txt.length < 500) return;
            e.preventDefault();
            const max = limiteAdjuntos();
            if (!max) {
                await dialogo({ titulo: 'No disponible en este modo', texto: 'Pegar textos largos como archivo requiere rAI Code, Mega o Pro.' });
                return;
            }
            if (adjuntos.length >= max) return;
            adjuntos.push({ nombre: 'pegado.txt', texto: txt.slice(0, 60000) });
            renderAdjuntos();
            ajustar();
        });

        modal.querySelector('.pai-clear').onclick = async () => {
            if (busy) return;
            const ok = await dialogo({ titulo: '¿Eliminar este chat?', texto: 'Se eliminarán todos sus mensajes.', ok: 'Eliminar', peligro: true });
            if (!ok) return;
            const c = act(); CH.chats = CH.chats.filter(x => x.id !== c.id);
            if (!CH.chats.length) crearChat(); else CH.act = CH.chats[0].id;
            guardar(); pintarChat();
        };
        const quick = modal.querySelector('.pai-quick');
        if (!ACCIONES.length) quick.style.display = 'none';
        ACCIONES.forEach(n => {
            const b = el('button', 'pai-q', n.nombre); b.type = 'button';
            b.onclick = () => enviarNodo(n); quick.append(b);
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && abierto()) {
                if (sesionPanel && sesionPanel.classList.contains('open')) cerrarSesion();
                else if (modoPanel.classList.contains('open')) cerrarModoPanel();
                else if (side.classList.contains('open')) cerrarChats();
                else cerrar();
            }
        });
        document.addEventListener('click', e => {
            if (modoPanel && modoPanel.classList.contains('open') && !modoPanel.contains(e.target) && e.target !== modoBtn && !modoBtn.contains(e.target)) cerrarModoPanel();
            if (sesionPanel && sesionPanel.classList.contains('open') && !sesionPanel.contains(e.target) && !sb.contains(e.target)) cerrarSesion();
        });

        // Botón "ir abajo"
        const abajo = el('button', 'pai-f', ''); abajo.type = 'button'; abajo.title = 'Ir abajo';
        abajo.style.cssText = 'position:absolute;bottom:72px;right:18px;border-radius:50%;display:none;z-index:4;background:#1d1a10;border-color:var(--gold,#d4af37)';
        const ic = el('i', 'pai-ico'); ic.style.setProperty('--ic', mask(ICON_DOWNARROW)); abajo.append(ic);
        abajo.onclick = () => { log.scrollTop = log.scrollHeight; };
        card.append(abajo);
        log.addEventListener('scroll', () => { abajo.style.display = (log.scrollHeight - log.scrollTop - log.clientHeight > 80) ? 'flex' : 'none'; });
    }
    const abierto = () => !!(modal && modal.classList.contains('open'));
    function abrir() {
        crear();
        modal.classList.add('open');
        document.documentElement.style.overflow = 'hidden';
        actualizarBotonModo();
        if (!CH || CH.uid !== uidK()) {
            CH = null;
            cargar();
            pintarChat();
        }
        cargarModoNube();
        actualizarBotonModo();
        limCargar();
        refrescarLimite();
    }
    function cerrar() {
        if (!modal) return;
        cerrarChats(); cerrarModoPanel();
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

    window.PichisoftAI = { abrir, cerrar };
})();
