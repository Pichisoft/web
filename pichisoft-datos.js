/* Pichisoft - guarda los datos de la app en tu cuenta (si hay sesión).
   Uso:
   <script src="pichisoft-datos.js" data-keys="clave1,clave2"></script>
   Expone:
   - window.PichisoftDatosReady : Promise que se resuelve cuando terminó la
     primera sincronización (hay que esperarla ANTES de leer/crear el vault).
   - window.PichisoftFlush()    : Promise que se resuelve cuando los cambios
     pendientes ya se subieron a la nube (usar antes de recargar/cerrar sesión). */
(function () {
    var me = document.currentScript;
    var KEYS = ((me && me.dataset.keys) || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var resolveReady;
    window.PichisoftDatosReady = new Promise(function (r) { resolveReady = r; });
    window.PichisoftFlush = function () { return Promise.resolve(); };

    var CFG = {
        apiKey: "AIzaSyCf_P8qp9nBUnsVe3qsTAtZJjZHOktKf-8",
        authDomain: "firebaseapp.com",
        projectId: "pichisoft",
        storageBucket: "pichisoft.firebasestorage.app",
        messagingSenderId: "690032082295",
        appId: "1:690032082295:web:b7f0e8cb8fcceb26e9b572",
        measurementId: "G-K7HRKR8BJ1"
    };
    var V = "https://gstatic.com";
    var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
    var pend = {}, timers = {}, lastPush = {};
    var active = false;
    var F = null, db = null, auth = null, uid = null;
    var syncedUid = null;
    var unsubs = [];
    var remoto = {}, idleT = null;
    var multiDev = false;

    /* ---------- Cartel minimalista de sincronización ---------- */
    var pillTimer = null;
    function ensurePillUI() {
        if (!document.getElementById("ps-sync-pill-css")) {
            var st = document.createElement("style");
            st.id = "ps-sync-pill-css";
            st.textContent =
                "#ps-sync-pill{position:fixed;top:52px;right:20px;z-index:2147483640;display:none;align-items:center;gap:8px;background:#000;color:#e5e7eb;border:1px solid #333;border-radius:999px;padding:7px 14px;font:13px/1.3 Georgia,serif;box-shadow:0 8px 24px rgba(0,0,0,.55);max-width:calc(100vw - 24px);cursor:pointer;transition:opacity .35s ease,transform .35s ease}" +
                "#ps-sync-pill.on{display:flex}" +
                "#ps-sync-pill.out{opacity:0;transform:translateY(-8px);pointer-events:none}" +
                "#ps-sync-pill.ok{border-color:rgba(34,197,94,.45);color:#22c55e;font-weight:bold}" +
                "#ps-sync-pill.err{border-color:rgba(239,68,68,.5);color:#ef4444;font-weight:bold}" +
                ".ps-sp{width:12px;height:12px;flex:none;border:2px solid #555;border-top-color:#fff;border-radius:50%;animation:psSpin .75s linear infinite}" +
                "@keyframes psSpin{to{transform:rotate(360deg)}}" +
                ".ps-tick{width:13px;height:7px;flex:none;border-left:2.5px solid #22c55e;border-bottom:2.5px solid #22c55e;transform:rotate(-45deg) translate(1px,-1px);animation:psTickIn .35s cubic-bezier(.2,1.4,.4,1)}" +
                "@keyframes psTickIn{from{opacity:0;transform:rotate(-45deg) scale(.3)}to{opacity:1;transform:rotate(-45deg) translate(1px,-1px) scale(1)}}" +
                "@media(max-width:600px){#ps-sync-pill{top:48px;right:10px;font-size:12px;padding:6px 12px}}";
            (document.head || document.documentElement).appendChild(st);
        }
        var el = document.getElementById("ps-sync-pill");
        if (!el && document.body) {
            el = document.createElement("div");
            el.id = "ps-sync-pill";
            el.setAttribute("role", "status");
            el.setAttribute("aria-live", "polite");
            el.onclick = function () { el.classList.add("out"); };
            document.body.appendChild(el);
        }
        return el;
    }

    function setSyncPill(estado, texto) {
        if (!KEYS.length) return; // En index.html (sin data-keys) registra dispositivo silenciosamente sin mostrar cartel
        if (!document.body) {
            document.addEventListener("DOMContentLoaded", function () { setSyncPill(estado, texto); }, { once: true });
            return;
        }
        var el = ensurePillUI();
        if (!el) return;
        clearTimeout(pillTimer);
        el.className = "on" + (estado === "ok" ? " ok" : estado === "err" ? " err" : "");
        if (estado === "loading") {
            el.innerHTML = '<span class="ps-sp"></span><span>' + (texto || "Sincronizando...") + '</span>';
        } else if (estado === "ok") {
            el.innerHTML = '<span class="ps-tick"></span><span>Sincronizado</span>';
            pillTimer = setTimeout(function () { el.classList.add("out"); }, 3500);
        } else {
            el.textContent = texto || "No se pudo sincronizar";
            pillTimer = setTimeout(function () { el.classList.add("out"); }, 5000);
        }
    }

    function getDeviceId() {
        var id = localStorage.getItem("ps_device_id");
        if (!id) {
            id = "dev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
            rawSet.call(localStorage, "ps_device_id", id);
        }
        return id;
    }

    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function timeout(p, ms) { return Promise.race([p, wait(ms).then(function () { throw new Error("tiempo agotado"); })]); }
    function id(k) { return encodeURIComponent(k); }
    function ref(k) { return F.doc(db, "users", uid, "data", id(k)); }
    function tKey(k) { return "ps_t__" + k; }
    function dKey(k) { return "ps_dueno__" + k; }
    function localT(k) { return parseInt(localStorage.getItem(tKey(k)) || "0", 10) || 0; }

    /* ====== LIMPIEZA SINCRÓNICA ====== */
    (function limpiarSincrono() {
        try {
            var sess = JSON.parse(localStorage.getItem('ps_session') || 'null');
            if (!sess || !sess.k) return;
            var users = JSON.parse(localStorage.getItem('ps_users') || '{}');
            var u = users[sess.k];
            if (!u || !u.firebaseUid) return;
            var uidActual = u.firebaseUid;
            for (var i = 0; i < KEYS.length; i++) {
                var k = KEYS[i], dueno = localStorage.getItem(dKey(k));
                if (dueno && dueno !== uidActual) {
                    var v = localStorage.getItem(k);
                    if (v !== null) rawSet.call(localStorage, k + '__respaldo', v);
                    rawRemove.call(localStorage, k);
                    rawRemove.call(localStorage, tKey(k));
                    rawRemove.call(localStorage, dKey(k));
                }
            }
        } catch (e) { /* noop */ }
    })();

    /* ---------- Subida a la nube ---------- */
    function flush(k) {
        clearTimeout(timers[k]);
        if (!pend[k]) return Promise.resolve();
        delete pend[k];
        var v = localStorage.getItem(k);
        if (v === null) return Promise.resolve();
        lastPush[k] = v;
        setSyncPill("loading", "Sincronizando...");
        return F.setDoc(ref(k), { v: v, t: localT(k) || Date.now() }).then(function () {
            setSyncPill(multiDev ? "ok" : "err", multiDev ? "Sincronizado" : "No tienes más de un dispositivo con esta cuenta");
        }).catch(function (e) {
            pend[k] = true;
            console.warn("Pichisoft: no se pudo guardar " + k, e);
            setSyncPill("err", "No se pudo sincronizar");
        });
    }
    function flushAll() { return Promise.all(Object.keys(pend).map(flush)); }

    /* ---------- Interceptores (se instalan YA) ---------- */
    if (KEYS.length) {
        Storage.prototype.setItem = function (k, v) {
            rawSet.call(this, k, v);
            var ks = String(k);
            if (this === localStorage && KEYS.indexOf(ks) > -1) {
                rawRemove.call(localStorage, "ps_borrar_nube__" + ks);
                rawSet.call(localStorage, tKey(ks), String(Date.now()));
                if (active) {
                    pend[ks] = true;
                    clearTimeout(timers[ks]);
                    timers[ks] = setTimeout(function () { flush(ks); }, 1200);
                }
            }
        };
        Storage.prototype.removeItem = function (k) {
            rawRemove.call(this, k);
            var ks = String(k);
            if (this === localStorage && KEYS.indexOf(ks) > -1) {
                delete pend[ks];
                clearTimeout(timers[ks]);
                rawRemove.call(localStorage, tKey(ks));
                if (active && uid) {
                    rawSet.call(localStorage, "ps_borrar_nube__" + ks, "1");
                    setSyncPill("loading", "Sincronizando...");
                    F.deleteDoc(ref(ks)).then(function () {
                        rawRemove.call(localStorage, "ps_borrar_nube__" + ks);
                        setSyncPill(multiDev ? "ok" : "err", multiDev ? "Sincronizado" : "No tienes más de un dispositivo con esta cuenta");
                    }).catch(function () {
                        setSyncPill("err", "No se pudo sincronizar");
                    });
                }
            }
        };
    }

    /* ---------- Registrar dispositivo global de la cuenta ---------- */
    async function registrarYComprobarDispositivos() {
        var devId = getDeviceId();
        var devRef = F.doc(db, "users", uid, "data", "ps_devices");
        var devSnap = await timeout(F.getDoc(devRef), 10000);
        var devs = (devSnap.exists() && devSnap.data() && typeof devSnap.data().list === "object") ? devSnap.data().list : {};
        devs[devId] = Date.now();
        await timeout(F.setDoc(devRef, { list: devs, t: Date.now() }), 10000);
        multiDev = Object.keys(devs).length > 1;
        window.PichisoftMultiDevice = multiDev;
    }

    /* ---------- Sync como uid ---------- */
    async function sincronizarComo(user) {
        uid = user.uid;
        syncedUid = user.uid;
        setSyncPill("loading", "Sincronizando...");

        await registrarYComprobarDispositivos();
        if (!KEYS.length) return;

        /* 0) Borrados pendientes */
        for (var b = 0; b < KEYS.length; b++) {
            var bk = KEYS[b], marca = "ps_borrar_nube__" + bk;
            if (localStorage.getItem(marca) === "1") {
                try { await timeout(F.deleteDoc(ref(bk)), 10000); }
                catch (e) { console.warn("Pichisoft: no se pudo borrar " + bk + " de la nube.", e); continue; }
                rawRemove.call(localStorage, marca);
            }
        }

        /* 1) Al abrir: gana el dato MÁS NUEVO (por timestamp) */
        for (var i = 0; i < KEYS.length; i++) {
            var k = KEYS[i];
            var dueno = localStorage.getItem(dKey(k));
            if (dueno && dueno !== uid) {
                var vv = localStorage.getItem(k);
                if (vv !== null) rawSet.call(localStorage, k + '__respaldo', vv);
                rawRemove.call(localStorage, k);
                rawRemove.call(localStorage, tKey(k));
            }
            rawSet.call(localStorage, dKey(k), uid);

            if (localStorage.getItem("ps_borrar_nube__" + k) === "1") continue;
            var snap = await timeout(F.getDoc(ref(k)), 10000);
            var cloud = (snap.exists() && typeof snap.data().v === "string") ? snap.data() : null;
            var local = localStorage.getItem(k), lt = localT(k);
            if (cloud) {
                var ct = cloud.t || 0;
                if (local === cloud.v) {
                    rawSet.call(localStorage, tKey(k), String(ct || lt));
                } else if (local === null || ct > lt) {
                    if (local !== null) rawSet.call(localStorage, k + '__respaldo', local);
                    rawSet.call(localStorage, k, cloud.v);
                    rawSet.call(localStorage, tKey(k), String(ct));
                } else {
                    await F.setDoc(ref(k), { v: local, t: lt || Date.now() });
                    lastPush[k] = local;
                }
            } else if (local !== null) {
                var t0 = lt || Date.now();
                rawSet.call(localStorage, tKey(k), String(t0));
                await F.setDoc(ref(k), { v: local, t: t0 });
                lastPush[k] = local;
            }
        }
        active = true;
        window.PichisoftFlush = flushAll;

        setSyncPill(multiDev ? "ok" : "err", multiDev ? "Sincronizado" : "No tienes más de un dispositivo con esta cuenta");

        /* 2) onSnapshot para cambios desde otro dispositivo */
        KEYS.forEach(function (kk) {
            var unsub = F.onSnapshot(ref(kk), function (sn) {
                if (sn.metadata.hasPendingWrites || !sn.exists()) return;
                var d = sn.data();
                if (esNuevo(kk, d)) { remoto[kk] = d; programar(); } else { delete remoto[kk]; }
            }, function () { });
            unsubs.push(unsub);
        });
    }

    function detenerSync() {
        active = false;
        syncedUid = null;
        unsubs.forEach(function (u) { try { u(); } catch (e) { } });
        unsubs = [];
        remoto = {};
        clearTimeout(idleT);
    }

    function aplicar() {
        var ks = Object.keys(remoto);
        if (!ks.length) return;
        ks.forEach(function (k) {
            var l = localStorage.getItem(k);
            if (l !== null && l !== remoto[k].v) rawSet.call(localStorage, k + '__respaldo', l);
            rawSet.call(localStorage, k, remoto[k].v);
            rawSet.call(localStorage, tKey(k), String(remoto[k].t || Date.now()));
        });
        remoto = {};
        location.reload();
    }
    function programar() {
        clearTimeout(idleT);
        if (!Object.keys(remoto).length) return;
        idleT = setTimeout(function () { if (!document.hidden) aplicar(); }, 4000);
    }
    function esNuevo(k, d) {
        return typeof d.v === "string" &&
            d.v !== localStorage.getItem(k) &&
            !(k in pend) &&
            d.v !== lastPush[k] &&
            (d.t || 0) > localT(k);
    }

    /* ---------- Arranque ---------- */
    (async function () {
        try {
            var m = await Promise.all([import(V + "firebase-app.js"), import(V + "firebase-auth.js"), import(V + "firebase-firestore.js")]);
            var A = m[0], Au = m[1];
            F = m[2];
            var app = A.getApps().length ? A.getApp() : A.initializeApp(CFG);
            auth = Au.getAuth(app);
            db = F.getFirestore(app);

            var resolverPrimero;
            var primero = new Promise(function (r) { resolverPrimero = r; });
            var yaResolvio = false;

            Au.onAuthStateChanged(auth, async function (user) {
                if (!yaResolvio) { yaResolvio = true; resolverPrimero(user); return; }
                if (!user) {
                    if (syncedUid) {
                        try { await Promise.race([flushAll(), wait(3000)]); } catch (e) { }
                        detenerSync();
                    }
                    return;
                }
                if (user.uid === syncedUid) return;
                try { await Promise.race([flushAll(), wait(3000)]); } catch (e) { }
                if (syncedUid) detenerSync();
                if (KEYS.length) location.reload();
            });

            var user = await Promise.race([primero, wait(10000).then(function () { return null; })]);
            if (!user) { resolveReady(); return; }
            await sincronizarComo(user);
            resolveReady();

            if (!KEYS.length) return;
            document.addEventListener("visibilitychange", function () { if (document.hidden) flushAll(); });
            window.addEventListener("pagehide", flushAll);
            ["pointerdown", "keydown", "touchstart", "input"].forEach(function (ev) { document.addEventListener(ev, programar, true); });

            async function revisar(ya) {
                for (var j = 0; j < KEYS.length; j++) {
                    var kk = KEYS[j];
                    try {
                        var sn = await F.getDoc(ref(kk));
                        if (sn.exists() && esNuevo(kk, sn.data())) remoto[kk] = sn.data(); else delete remoto[kk];
                    } catch (e) { return; }
                }
                if (Object.keys(remoto).length) { if (ya) aplicar(); else programar(); }
            }
            document.addEventListener("visibilitychange", function () { if (!hiddenSafe()) revisar(true); });
            window.addEventListener("online", function () { if (active) revisar(false); });
            function hiddenSafe() { return document.hidden; }
        } catch (e) {
            console.warn("Pichisoft: datos en la nube no disponibles, se usa solo LocalStorage.", e);
            setSyncPill("err", "No se pudo sincronizar");
            resolveReady();
        }
    })();
})();
