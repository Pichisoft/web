(function () {
    // 1. Oculta al instante (milisegundo 0) cualquier cartel viejo de error de las apps
    var st0 = document.createElement("style");
    st0.id = "ps-datos-pill-css";
    st0.textContent =
        "#ps-sync-pill{display:none!important;opacity:0!important;visibility:hidden!important}" +
        "#ps-datos-pill{position:fixed;top:52px;right:20px;z-index:2147483647;display:none;align-items:center;gap:8px;background:#000;color:#e5e7eb;border:1px solid #333;border-radius:999px;padding:7px 14px;font:13px/1.3 Georgia,serif;box-shadow:0 8px 24px rgba(0,0,0,.55);max-width:calc(100vw - 24px);cursor:pointer;transition:opacity .35s ease,transform .35s ease}" +
        "#ps-datos-pill.on{display:flex}" +
        "#ps-datos-pill.out{opacity:0;transform:translateY(-8px);pointer-events:none}" +
        "#ps-datos-pill.ok{border-color:rgba(34,197,94,.45);color:#22c55e;font-weight:bold}" +
        "#ps-datos-pill.err{border-color:rgba(239,68,68,.5);color:#ef4444;font-weight:bold}" +
        ".psd-sp{width:12px;height:12px;flex:none;border:2px solid #555;border-top-color:#fff;border-radius:50%;animation:psdSpin .75s linear infinite}" +
        "@keyframes psdSpin{to{transform:rotate(360deg)}}" +
        ".psd-tick{width:13px;height:7px;flex:none;border-left:2.5px solid #22c55e;border-bottom:2.5px solid #22c55e;transform:rotate(-45deg) translate(1px,-1px);animation:psdTickIn .35s cubic-bezier(.2,1.4,.4,1)}" +
        "@keyframes psdTickIn{from{opacity:0;transform:rotate(-45deg) scale(.3)}to{opacity:1;transform:rotate(-45deg) translate(1px,-1px) scale(1)}}" +
        "@media(max-width:600px){#ps-datos-pill{top:48px;right:10px;font-size:12px;padding:6px 12px}}";
    (document.head || document.documentElement).appendChild(st0);

    // 2. Desregistrar Service Workers viejos si quedaron activos
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(function (regs) {
            for (var i = 0; i < regs.length; i++) regs[i].unregister();
        });
    }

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

    var SDK = ["https://gstatic.com", "firebasejs", "12.3.0"].join("/") + "/";

    var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
    var pend = {}, timers = {}, lastPush = {};
    var active = false;
    var F = null, db = null, auth = null, uid = null;
    var syncedUid = null;
    var unsubs = [];
    var remoto = {}, idleT = null;
    var multiDev = false;

    var pillTimer = null;
    function getPillEl() {
        var el = document.getElementById("ps-datos-pill");
        if (!el && document.body) {
            el = document.createElement("div");
            el.id = "ps-datos-pill";
            el.setAttribute("role", "status");
            el.setAttribute("aria-live", "polite");
            el.onclick = function () { el.classList.add("out"); };
            document.body.appendChild(el);
        }
        return el;
    }

    function setSyncPill(estado, texto) {
        if (!KEYS.length) return;
        if (!document.body) {
            document.addEventListener("DOMContentLoaded", function () { setSyncPill(estado, texto); }, { once: true });
            return;
        }
        var el = getPillEl();
        if (!el) return;
        clearTimeout(pillTimer);
        el.className = "on" + (estado === "ok" ? " ok" : estado === "err" ? " err" : "");
        if (estado === "loading") {
            el.innerHTML = '<span class="psd-sp"></span><span>' + (texto || "Sincronizando...") + '</span>';
        } else if (estado === "ok") {
            el.innerHTML = '<span class="psd-tick"></span><span>Sincronizado</span>';
            pillTimer = setTimeout(function () { el.classList.add("out"); }, 3500);
        } else {
            el.textContent = texto || "No se pudo sincronizar";
            pillTimer = setTimeout(function () { el.classList.add("out"); }, 5500);
        }
    }

    function getDeviceId() {
        var isMob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ? "M" : "D";
        var scr = (screen.width || 0) + "x" + (screen.height || 0);
        var fp = isMob + "_" + scr + "_" + (navigator.platform || "web").replace(/\W+/g, "");
        var key = "ps_dev_" + fp;
        var id = localStorage.getItem(key);
        if (!id) {
            id = fp + "_" + Math.random().toString(36).slice(2, 7);
            rawSet.call(localStorage, key, id);
        }
        return id;
    }

    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function timeout(p, ms) { return Promise.race([p, wait(ms).then(function () { throw new Error("timeout"); })]); }
    function id(k) { return encodeURIComponent(k); }
    function ref(k) { return F.doc(db, "users", uid, "data", id(k)); }
    function tKey(k) { return "ps_t__" + k; }
    function dKey(k) { return "ps_dueno__" + k; }
    function localT(k) { return parseInt(localStorage.getItem(tKey(k)) || "0", 10) || 0; }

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
        } catch (e) { }
    })();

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
        }).catch(function () {
            pend[k] = true;
            setSyncPill("err", "No se pudo sincronizar");
        });
    }
    function flushAll() { return Promise.all(Object.keys(pend).map(flush)); }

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
                    timers[ks] = setTimeout(function () { flush(ks); }, 1000);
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

    async function registrarYComprobarDispositivos() {
        var devId = getDeviceId();
        var devRef = F.doc(db, "users", uid, "data", "ps_devices");
        var patch = { list: {}, t: Date.now() };
        patch.list[devId] = Date.now();
        await timeout(F.setDoc(devRef, patch, { merge: true }), 10000);

        var devSnap = await timeout(F.getDoc(devRef), 10000);
        var devs = (devSnap.exists() && devSnap.data() && typeof devSnap.data().list === "object") ? devSnap.data().list : {};
        var count = Object.keys(devs).length;

        // También revisa si la subcolección devices o el perfil de usuario ya tienen más de 1 sesión/dispositivo
        if (count <= 1) {
            try {
                var subSnap = await timeout(F.getDocs(F.collection(db, "users", uid, "devices")), 4000);
                if (subSnap && subSnap.size > count) count = subSnap.size;
            } catch (e) { }
        }
        if (count <= 1) {
            try {
                var uSnap = await timeout(F.getDoc(F.doc(db, "users", uid)), 4000);
                if (uSnap.exists()) {
                    var ud = uSnap.data() || {};
                    if (Array.isArray(ud.tokens) && ud.tokens.length > count) count = ud.tokens.length;
                    if (ud.sessions && typeof ud.sessions === "object" && Object.keys(ud.sessions).length > count) count = Object.keys(ud.sessions).length;
                }
            } catch (e) { }
        }

        multiDev = count > 1;
        window.PichisoftMultiDevice = multiDev;
    }

    async function sincronizarComo(user) {
        uid = user.uid;
        syncedUid = user.uid;
        setSyncPill("loading", "Sincronizando...");

        if (!user.emailVerified && typeof user.reload === "function") {
            try { await user.reload(); } catch (e) { }
        }

        await registrarYComprobarDispositivos();
        if (!KEYS.length) return;

        for (var b = 0; b < KEYS.length; b++) {
            var bk = KEYS[b], marca = "ps_borrar_nube__" + bk;
            if (localStorage.getItem(marca) === "1") {
                try { await timeout(F.deleteDoc(ref(bk)), 10000); }
                catch (e) { continue; }
                rawRemove.call(localStorage, marca);
            }
        }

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

    (async function () {
        try {
            var m = await Promise.all([
                import(SDK + "firebase-app.js"),
                import(SDK + "firebase-auth.js"),
                import(SDK + "firebase-firestore.js")
            ]);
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
            document.addEventListener("visibilitychange", function () { if (!document.hidden) revisar(true); });
            window.addEventListener("online", function () { if (active) revisar(false); });
        } catch (e) {
            console.error("Pichisoft Sync Error:", e);
            setSyncPill("err", "No se pudo sincronizar");
            resolveReady();
        }
    })();
})();
