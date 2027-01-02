/* PichonApps · Equipo Pichisoft: roles, permisos y etiquetas */
(function () {
    'use strict';
    /* ===== PONÉ LAS UIDs ACÁ =====
       Entre comillas dobles y separadas por coma. Una UID puede estar en varios roles.
       No pongas comentarios ni una coma final dentro del bloque (la rAI lee este bloque).
       IMPORTANTE: copiá las mismas UIDs en firestore.rules. */
    const UIDS = /*UIDS*/{
        "atencion": ["5unSACPXmlSw0cULrKi9twEmKKM2"],
        "desarrollador": [],
        "cuentas": [],
        "integracion": ["5unSACPXmlSw0cULrKi9twEmKKM2"],
        "ayudante": ["5unSACPXmlSw0cULrKi9twEmKKM2"],
        "consejero": ["Fsta23ZQTKaEGxoDxy2f7WwGE862", "PBl8aQ6G8wgP2cezpeGtasgindw2", "8Jnft1S9tHZOoGdZQKHuquDEVVA3", "Q06dsQNXKwcQYv3hYsbS5jKeye22", "zWctbeKajWQ6bKfAkRhUVZnBjMt2", "WffXIhgS4XO0VG4C8fhZTJ4iCRa2"],
        "disenador": ["Q06dsQNXKwcQYv3hYsbS5jKeye22"],
        "actualizaciones": [],
        "calidad": [],
        "director": ["XIY1FfjUDodaSBSGema6NgixKRs1", "n0XOUeFku1SxKWbrPWsA0V86kfc2"]
    }/*FIN*/;

    /* nombre, color de letra, fondo */
    const ROLES = {
        atencion: ['Atención al cliente', '#eab308'],
        desarrollador: ['Desarrollador', '#dc2626'],
        cuentas: ['Administrador de cuentas', '#84cc16'],
        integracion: ['Integración a nuevos usuarios', '#06b6d4'],
        ayudante: ['Ayudante', '#ec4899'],
        consejero: ['Consejero', '#a855f7'],
        disenador: ['Diseñador', '#fde047'],
        actualizaciones: ['Gestor de actualizaciones', '#22c55e'],
        calidad: ['Control de calidad', '#0000ff', '#c7d2fe'],
        director: ['Director general', '#d1d5db']
    };
    const PERMISOS = {
        mensajeria: ['atencion', 'ayudante'],
        cuentas: ['cuentas'],
        usuarios: ['cuentas', 'integracion'],
        novedades: ['actualizaciones']
    };

    const roles = u => Object.keys(ROLES).filter(r => (UIDS[r] || []).includes(u));
    const puede = (u, p) => roles(u).some(r => r === 'director' || (PERMISOS[p] || []).includes(r));
    window.PsAdmins = {
        roles, puede,
        uids: r => (UIDS[r] || []).slice(),
        equipo: () => [...new Set(Object.values(UIDS).flat())],
        esEquipo: u => roles(u).length > 0
    };

    const st = document.createElement('style');
    st.textContent = `
ps-tags{display:inline-flex;flex-wrap:wrap;gap:4px;margin:0 5px;vertical-align:middle;user-select:none;max-width:100%}
ps-tag{display:inline-block;padding:2px 8px;border-radius:7px;border:1px solid rgba(255,255,255,.14);font:bold 11px/1.5 Verdana,sans-serif;font-style:normal;white-space:nowrap;text-transform:none;letter-spacing:0;text-shadow:none}
ps-tags.psa-chica{gap:3px}
ps-tags.psa-chica ps-tag{font-size:9px;padding:1px 6px;border-radius:5px}
ps-tags.psa-mini{gap:2px}
ps-tags.psa-mini ps-tag{font-size:8px;padding:0 4px;border-radius:4px}
#cuenta .nom.psa-mio{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;max-width:min(300px,46vw);white-space:normal;overflow:visible}
#cuenta ps-tags{justify-content:flex-end}`;
    document.head.append(st);

    function chip(texto, color, fondo) {
        const e = document.createElement('ps-tag');
        e.textContent = texto;
        e.style.color = color;
        e.style.background = fondo;
        return e;
    }
    function etiquetas(u) {
        const rs = roles(u);
        if (!rs.length) return null;
        const w = document.createElement('ps-tags');
        w.dataset.u = u;
        if (rs.length >= 3) w.className = rs.length >= 5 ? 'psa-mini' : 'psa-chica';
        w.setAttribute('translate', 'no');
        rs.forEach(r => w.append(chip(ROLES[r][0], ROLES[r][1], ROLES[r][2] || '#2b2b2b')));
        w.append(chip('Equipo Pichisoft', '#000000', '#d4d4d4'));
        return w;
    }
    function decorar() {
        pendiente = false;
        document.querySelectorAll('[data-psuid]').forEach(el => {
            const u = el.dataset.psuid, n = el.nextSibling;
            if (n && n.nodeName === 'PS-TAGS') { if (n.dataset.u === u) return; n.remove(); }
            const t = etiquetas(u);
            if (t) el.after(t);
        });
        /* Mi nombre, arriba a la derecha en PichonApps: etiquetas a la izquierda */
        const nom = document.querySelector('#cuenta .nom');
        const yo = window.Pichisoft && window.Pichisoft.uid;
        if (nom && yo && !nom.querySelector('ps-tags')) {
            const t = etiquetas(yo);
            if (t) { nom.classList.add('psa-mio'); nom.prepend(t); }
        }
    }
    let pendiente = false;
    new MutationObserver(() => {
        if (!pendiente) { pendiente = true; requestAnimationFrame(decorar); }
    }).observe(document.documentElement, { childList: true, subtree: true });
})();
