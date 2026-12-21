<!doctype html>
<html lang="es">

<head>
    <meta name="google-site-verification" content="AzFGwJLsaZSut4-4WYchlHvKVerP2jbQp825vyxgrDE" />
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>PichonApps</title>

    <link rel="canonical" href="https://pichisoft.cc/">
    <link rel="manifest" href="/manifest.json">
    <script>
        window.psFallos = [];
        addEventListener('error', function (e) {
            var t = e.target;
            if (t && t.tagName === 'SCRIPT') psFallos.push(t.src || 'módulo interno');
            else if (e.filename && e.filename.indexOf(location.origin) === 0 && document.readyState !== 'complete')
                psFallos.push(e.filename + ': ' + e.message);
        }, true);
    </script>
    <script src="pichisoft-pwa.js?v=06122026"></script>
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <meta name="theme-color" content="#d4af37">

    <meta name="description"
        content="¡Bienvenido a PichonApps! tu repositorio de múltiples aplicaciones y juegos gratis de Pichisoft.cc: una página independiente creada el 10 de mayo de 2026. Accede ya a pichisoft.cc, y disfruta de nuestro amplio catálogo.">
    <meta name="keywords" content="pichisoft, pichonapps, juegos, herramientas, pichonpush, pichonchess">
    <meta name="author" content="Pichisoft">

    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Pichisoft">
    <meta property="og:locale" content="es_AR">
    <meta property="og:url" content="https://pichisoft.cc/">
    <meta property="og:title" content="PichonApps">
    <meta property="og:description"
        content="PichonApps: disfruta de nuestro amplio catálogo de múltiples aplicaciones y juegos gratis de Pichisoft.cc.">
    <meta property="og:image" content="https://pichisoft.cc/preview.jpg?v=10112026">
    <meta property="og:image:secure_url" content="https://pichisoft.cc/preview.jpg?v=10112026">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="PichonApps">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="PichonApps">
    <meta name="twitter:description"
        content="PichonApps: disfruta de nuestro amplio catálogo de múltiples aplicaciones y juegos gratis de Pichisoft.cc.">
    <meta name="twitter:image" content="https://pichisoft.cc/preview.jpg?v=10112026">

    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; media-src 'self' blob:;
script-src 'self' 'unsafe-inline' https://www.gstatic.com https://www.google.com https://www.recaptcha.net https://apis.google.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
connect-src 'self' https://api.emailjs.com https://*.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com https://pichisoft.firebaseapp.com https://www.google.com https://www.recaptcha.net https://www.gstatic.com https://api.mymemory.translated.net https://rai-pichisoft.rainierodaniele.workers.dev;
frame-src 'self' https://www.google.com https://www.recaptcha.net https://recaptcha.google.com https://pichisoft.firebaseapp.com https://*.firebaseapp.com;
base-uri 'self'; form-action 'self'">
    <script>
        (function () {
            var d = new Date(), m = d.getMonth(), dia = d.getDate();
            // Nov = 10, Dic = 11. Activo desde el 10/11 hasta el 31/12.
            var navidad = (m === 10 && dia >= 10) || m === 11;
            // Para probar: pichisoft.cc/?navidad=1 (fuerza ON) o ?navidad=0 (fuerza OFF)
            var q = /[?&]navidad=([01])/.exec(location.search);
            if (q) navidad = q[1] === '1';
            if (navidad) document.documentElement.classList.add('navidad');
        })();
    </script>
    <style>
        html {
            background-color: #222;
            color: whitesmoke;
            font-family: Verdana, "Open Sans", "Helvetica Neue", sans-serif;
            font-size: 18px
        }

        a,
        a:visited {
            color: whitesmoke;
            text-decoration: none;
            padding: 4px
        }

        a:hover {
            background-color: whitesmoke;
            color: #222
        }

        li {
            margin-bottom: 10px
        }

        .titulo {
            font-family: "Times New Roman", Times, serif;
            user-select: none;
        }

        .by {
            font-family: Verdana, "Open Sans", "Helvetica Neue", sans-serif;
            font-size: 18px;
            font-weight: normal;
            font-style: italic;
            color: #bbb;
            user-select: none;
        }

        .nuevo::after {
            content: "NUEVO";
            background-color: rgb(167, 28, 28);
            padding: 4px;
            font-size: .7em;
            border-radius: 6px;
            user-select: none;
        }

        .actualizado::after {
            content: "ACTUALIZADO";
            background-color: rgb(44, 167, 28);
            padding: 4px;
            font-size: .7em;
            border-radius: 6px;
            user-select: none;
        }

        .eliminadas::after {
            content: "ÚLTIMOS 10 DÍAS";
            background-color: rgb(167, 165, 28);
            padding: 4px;
            font-size: .7em;
            border-radius: 6px;
            user-select: none;
        }

        .proximo::after {
            content: "PRÓXIMAMENTE";
            background-color: rgb(28, 65, 167);
            padding: 4px;
            font-size: .7em;
            border-radius: 6px;
            user-select: none;
        }

        .etiqueta {
            display: inline-block;
            user-select: none;
            padding: 4px;
            font-size: .7em;
            border-radius: 6px;
            margin-left: 6px;
            user-select: none;
        }

        .et-nuevo {
            background-color: rgb(167, 28, 28);
            user-select: none;
        }

        .et-actualizado {
            background-color: rgb(44, 167, 28);
            user-select: none;
        }

        .et-beta {
            background-color: rgb(193, 35, 207);
            user-select: none;
        }

        .et-cancelado {
            background-color: rgb(92, 15, 15);
            user-select: none;
        }

        .et-ultimos {
            background-color: rgb(167, 165, 28);
            user-select: none;
        }

        .et-act-cancelada {
            background-color: rgb(92, 15, 15);
            user-select: none;
        }

        .et-mantenimiento {
            background-color: rgb(36, 150, 170);
            user-select: none;
        }

        .et-premium {
            background: #575757;
            color: #caa016;
            user-select: none;
        }

        /* ===== Pichisoft cuenta ===== */
        #cuenta {
            position: fixed;
            top: 14px;
            right: 16px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 50;
            user-select: none;
        }

        #cuenta .nom {
            font-size: .9em;
            user-select: none;
        }

        #cuenta small {
            display: block;
            color: #888;
            font-size: .65em;
            cursor: pointer;
            text-align: right;
            user-select: none;
        }

        #cuenta .cuenta-accion {
            display: block;
            background: none;
            border: 0;
            color: #888;
            font-family: inherit;
            font-size: .65em;
            cursor: pointer;
            text-align: right;
            padding: 0;
            margin: 3px 0 0 auto;
            user-select: none;
        }

        #cuenta .cuenta-accion:hover {
            color: #ccc;
            user-select: none;
        }

        #cuenta .cuenta-acciones {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            user-select: none;
        }

        #cuenta .cuenta-acciones button {
            font-family: inherit;
            user-select: none;
        }

        .perfil-seccion {
            margin-top: 18px;
            padding-top: 4px;
            user-select: none;
        }

        .perfil-password-toggle {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: none;
            border: 0;
            color: whitesmoke;
            font-family: inherit;
            font-size: .95em;
            padding: 10px 0;
            cursor: pointer;
            text-align: left;
            user-select: none;
        }

        .perfil-password-toggle:hover {
            color: #ccc;
            user-select: none;
        }

        .perfil-password-flecha {
            font-size: 1.2em;
            margin-left: 10px;
            user-select: none;
        }

        .perfil-password-panel {
            display: none;
            padding-bottom: 4px;
            user-select: none;
        }

        .perfil-password-panel.abierto {
            display: block;
            user-select: none;
        }

        @media (max-width: 480px) {
            #cuenta {
                right: 10px;
                top: 10px;
                gap: 8px;
                user-select: none;
            }

            #cuenta .cuenta-accion,
            #cuenta small {
                font-size: .7em;
                user-select: none;
            }

            .ov {
                padding: 10px;
                user-select: none;
            }

            .ov.sem .box,
            .ov.sem2 .box {
                padding: 18px;
                user-select: none;
            }
        }

        .linkdemail {
            color: rgb(0, 247, 255);
            user-select: none;
        }

        .linkdemail {
            text-decoration: underline;
            user-select: none;
        }

        .linkdemail:hover {
            color: rgb(0, 183, 255);
            user-select: none;
        }

        .linkdemail:hover {
            background-color: #000000;
            user-select: none;
        }

        #cuenta small:hover {
            color: #ccc;
            user-select: none;
        }

        .avwrap {
            position: relative;
            width: 44px;
            height: 44px;
            user-select: none;
        }

        .av {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background: #444;
            object-fit: cover;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.1em;
            overflow: hidden;
            user-select: none;
        }

        .av img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            user-select: none;
        }

        .lapiz {
            position: absolute;
            right: -9px;
            bottom: -7px;
            background: none;
            border: 0;
            color: #ddd;
            cursor: pointer;
            font-size: 15px;
            padding: 0;
            line-height: 1;
            user-select: none;
        }

        .lapiz:hover {
            color: #fff;
            user-select: none;
        }

        .ov {
            position: fixed;
            inset: 0;
            background: #000;
            z-index: 100;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: auto;
            padding: 16px;
            box-sizing: border-box;
            user-select: none;
        }

        .ov.sem {
            background: rgba(0, 0, 0, .85);
            z-index: 110;
            user-select: none;
        }

        .ov.sem2 {
            z-index: 120;
            user-select: none;
        }

        .box {
            max-width: 560px;
            width: 100%;
            margin: auto;
            color: whitesmoke;
            background: #000;
            user-select: none;
        }

        .ov.sem .box,
        .ov.sem2 .box {
            background: #111;
            padding: 22px;
            border-radius: 12px;
            border: 1px solid #333;
            user-select: none;
        }

        .t {
            font-family: "Times New Roman", Times, serif;
            font-weight: bold;
            font-size: 1.7em;
            margin: 0 0 12px;
            user-select: none;
        }

        .g {
            font-family: Georgia, serif;
            user-select: none;
        }

        .peq {
            font-size: .72em;
            color: #999;
            line-height: 1.5;
            user-select: none;
        }

        .opt {
            display: block;
            width: 100%;
            background: none;
            border: 0;
            color: whitesmoke;
            font-family: "Times New Roman", Times, serif;
            font-size: 1.5em;
            text-align: left;
            padding: 10px 4px;
            cursor: pointer;
            margin-top: 4px;
            user-select: none;
        }

        .opt:hover {
            background: whitesmoke;
            color: #222;
            user-select: none;
        }

        .box label {
            display: block;
            margin: 14px 0 4px;
            font-size: .85em;
            user-select: none;
        }

        .box input[type=text],
        .box input[type=email],
        .box input[type=password] {
            width: 100%;
            box-sizing: border-box;
            background: #222;
            border: 1px solid #555;
            color: whitesmoke;
            padding: 9px;
            font-size: .9em;
            border-radius: 6px;
            font-family: inherit;
            user-select: none;
        }

        .btn {
            background: #333;
            color: whitesmoke;
            border: 1px solid #666;
            border-radius: 6px;
            padding: 9px 14px;
            font-size: .85em;
            cursor: pointer;
            margin: 12px 8px 0 0;
            font-family: inherit;
            user-select: none;
        }

        .btn:hover {
            background: whitesmoke;
            color: #222;
            user-select: none;
        }

        .lnk {
            color: #999;
            font-size: .75em;
            cursor: pointer;
            text-decoration: underline;
            margin-top: 14px;
            display: inline-block;
            user-select: none;
        }

        .err {
            color: #ff7b7b;
            font-size: .8em;
            min-height: 1.2em;
            margin-top: 10px;
            user-select: none;
        }

        .circ {
            width: 110px;
            height: 110px;
            border-radius: 50%;
            border: 2px dashed #666;
            margin: 8px auto;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background: none;
            color: whitesmoke;
            font-size: 2.4em;
            cursor: pointer;
            padding: 0;
            user-select: none;
        }

        .circ img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            user-select: none;
        }

        .codigo {
            font-size: 2.4em;
            letter-spacing: .3em;
            text-align: center;
            font-family: monospace;
            margin: 14px 0;
            user-select: all;
            user-select: none;
        }

        .cropw {
            position: relative;
            width: 300px;
            height: 300px;
            margin: 10px auto;
            overflow: hidden;
            touch-action: none;
            cursor: grab;
            background: #222;
            user-select: none;
        }

        .cropw canvas {
            display: block;
            user-select: none;
        }

        .cropw .mask {
            position: absolute;
            inset: 0;
            border-radius: 50%;
            box-shadow: 0 0 0 999px rgba(0, 0, 0, .65);
            pointer-events: none;
            user-select: none;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
            gap: 6px;
            margin-top: 12px;
            max-height: 45vh;
            overflow: auto;
            user-select: none;
        }

        .grid img {
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            cursor: pointer;
            border-radius: 6px;
            user-select: none;
        }

        .grid img:hover {
            outline: 2px solid #fff;
            user-select: none;
        }

        .c {
            text-align: center;
            user-select: none;
        }

        /* Confirmación de cierre de sesión */
        .confirmacion-texto {
            font-family: Georgia, serif;
            font-size: 1em;
            line-height: 1.5;
            margin: 16px 0 22px;
            user-select: none;
        }

        .confirmacion-opcion {
            display: block;
            width: 100%;
            padding: 12px;
            margin-top: 8px;
            border: 1px solid #444;
            border-radius: 7px;
            font-family: Georgia, serif;
            font-size: 1em;
            cursor: pointer;
            user-select: none;
        }

        .confirmacion-no {
            background: #292929;
            color: whitesmoke;
            user-select: none;
        }

        .confirmacion-si {
            background: #000;
            color: whitesmoke;
            user-select: none;
        }

        .confirmacion-no:hover {
            background: #444;
            user-select: none;
        }

        .confirmacion-si:hover {
            background: #ffffff;
            color: rgb(0, 0, 0);
            user-select: none;
        }

        @media (max-width: 480px) {
            .confirmacion-opcion {
                font-size: .95em;
                padding: 11px;
                user-select: none;
            }
        }

        /* Evitar seleccionar texto en la confirmación */
        .ov.sem.sem2 .box {
            user-select: none;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
        }

        .verificacion-info {
            font-family: Georgia, serif;
            font-size: 1em;
            font-weight: normal;
            line-height: 1.5;
            margin: 12px 0 18px;
            user-select: none;
        }

        /* ===== PichonApps en celular (solo hasta 600px: la PC no cambia) ===== */
        @media (max-width: 600px) {
            html {
                font-size: 16px;
                user-select: none;
            }

            body {
                padding-top: 56px;
                user-select: none;
            }

            /* Cuenta: arriba a la derecha, en su propia franja, y se va con el scroll */
            #cuenta {
                position: absolute;
                top: 8px;
                right: 10px;
                gap: 8px;
                user-select: none;
            }

            #cuenta .nom {
                font-size: .85rem;
                max-width: 42vw;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                user-select: none;
            }

            #cuenta .cuenta-accion,
            #cuenta small {
                font-size: .7rem;
                user-select: none;
            }

            .avwrap,
            .av {
                width: 38px;
                height: 38px;
                user-select: none;
            }

            .av {
                font-size: 1rem;
                user-select: none;
            }

            /* Título más chico y el "- By Pichisoft -" en su propio renglón */
            .titulo {
                font-size: 1.5rem;
                line-height: 1.2;
                margin: .3em 0 .2em;
                user-select: none;
            }

            .by {
                display: block;
                font-size: .78rem;
                margin-top: 3px;
                user-select: none;
            }

            h3 {
                font-size: 1.05rem;
                user-select: none;
            }

            /* Lista de apps y etiquetas más chicas (entran varias por renglón) */
            li {
                font-size: .92rem;
                line-height: 2;
                margin-bottom: 8px;
                user-select: none;
            }

            .nuevo::after,
            .actualizado::after,
            .eliminadas::after,
            .proximo::after {
                display: inline-block;
                user-select: none;
            }

            .nuevo::after,
            .actualizado::after,
            .eliminadas::after,
            .proximo::after,
            .etiqueta {
                font-size: .62em;
                padding: 2px 6px;
                margin-left: 5px;
                white-space: nowrap;
                user-select: none;
            }

            /* Paneles (registro, perfil, etc.) */
            .t {
                font-size: 1.4rem;
                user-select: none;
            }

            .opt {
                font-size: 1.25rem;
                user-select: none;
            }

            .codigo {
                font-size: 2rem;
                user-select: none;
            }
        }

        /* --- PANEL SUPERIOR PREMIUM MINIMALISTA --- */
        #pichisoft-topbar {
            position: absolute;
            top: 5px;
            left: 60%;
            transform: translateX(-50%);
            display: flex;
            align-items: center;
            gap: 15px;
            background: rgba(20, 20, 20, 0.9);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            padding: 6px 16px;
            border: 1px solid rgba(212, 175, 55, 0.4);
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
            z-index: 999999;
            user-select: none;

            /* NUEVO: Arranca invisible y aparece suavemente */
            opacity: 0;
            transition: opacity 0.3s ease,
                transform 0.2s ease;
        }

        /* El panel superior solo existe para usuarios con cuenta */
        body:not(.prem) #pichisoft-topbar {
            display: none !important;
        }

        /* NUEVO: Cuando tiene la clase "ready", se hace visible */
        #pichisoft-topbar.ready {
            opacity: 1;
        }

        /* Ocultar el panel cuando haya un modal abierto */
        body:has(.psi-ov) #pichisoft-topbar,
        body:has(.pcm-ov) #pichisoft-topbar,
        body:has(.pm-ov) #pichisoft-topbar,
        body:has(.pcm-dov) #pichisoft-topbar,
        body:has(.ov) #pichisoft-topbar {
            opacity: 0;
            pointer-events: none;
            transform: translate(-50%, -10px);
        }

        /* Estilo de texto premium para los botones */
        #pichisoft-topbar>* {
            background: transparent !important;
            border: none !important;
            color: #b38b27 !important;
            font-family: "Times New Roman", Times, serif !important;
            font-size: 0.9rem !important;
            font-weight: bold !important;
            letter-spacing: 0.5px !important;
            cursor: pointer;
            padding: 2px 8px !important;
            margin: 0 !important;
            text-transform: uppercase;
            white-space: nowrap;
            height: auto !important;
            width: auto !important;
            box-shadow: none !important;
            transition: all 0.2s !important;
            position: static !important;
        }

        #pichisoft-topbar>*:hover {
            color: #ffffff !important;
            text-shadow: 0 0 8px rgba(241, 217, 138, 0.8);
        }

        /* Ocultar íconos de los botones */
        #pichisoft-topbar svg,
        #pichisoft-topbar .pcm-ic,
        #pichisoft-topbar .psi-label {
            display: none !important;
        }

        /* ===== TOPBAR RESPONSIVE ===== */
        @media (max-width: 900px) {
            body {
                padding-top: 70px;
            }

            #pichisoft-topbar {
                position: relative;
                top: auto;
                left: auto;
                transform: none;
                width: fit-content;
                max-width: calc(100% - 20px);
                margin: 0 auto 14px;
                flex-wrap: wrap;
                justify-content: center;
                gap: 4px 10px;
                padding: 6px 12px;
            }

            body:has(.psi-ov) #pichisoft-topbar,
            body:has(.pcm-ov) #pichisoft-topbar,
            body:has(.pm-ov) #pichisoft-topbar,
            body:has(.pcm-dov) #pichisoft-topbar,
            body:has(.ov) #pichisoft-topbar {
                transform: translateY(-10px);
            }
        }

        @media (max-width: 480px) {
            #pichisoft-topbar {
                gap: 2px 6px;
                padding: 5px 8px;
            }

            #pichisoft-topbar>* {
                font-size: .74rem !important;
                padding: 6px 6px !important;
                /* zona táctil más cómoda */
                letter-spacing: 0 !important;
            }
        }

        /* ===== ARREGLOS GENERALES PARA CELULAR ===== */

        /* En Safari/iOS, user-select:none en inputs impide escribir */
        .box input,
        .box textarea {
            -webkit-user-select: text;
            user-select: text;
        }

        @media (max-width: 600px) {

            /* 16px evita el zoom automático de iOS al enfocar un campo */
            .box input[type=text],
            .box input[type=email],
            .box input[type=password] {
                font-size: 16px;
            }

            /* Las etiquetas largas (ej. "DISPONIBLE HASTA EL 10 DE NOVIEMBRE...") deben poder bajar de renglón */
            .etiqueta {
                white-space: normal;
                display: inline-block;
                line-height: 1.3;
            }

            .ov {
                padding: 10px;
                align-items: flex-start;
            }

            .box {
                margin: 0 auto;
            }

            .btn {
                padding: 11px 14px;
            }

            .lnk {
                padding: 6px 0;
            }

            .opt {
                padding: 12px 4px;
            }

            /* Pie de página y modales */
            .pf-footer {
                margin: 40px auto 60px;
            }

            .pf-btn {
                padding: 8px 0;
            }

            .pf-modal {
                padding: 10px;
            }

            .pf-body {
                padding: 16px;
            }

            .pf-body p {
                font-size: .95rem;
            }

            .pf-header {
                padding: 14px 16px;
            }

            .pf-header h2 {
                font-size: 1.3rem;
            }
        }

        @supports (height: 100dvh) {
            .ov {
                min-height: 100dvh;
            }

            .pf-card {
                max-height: 88dvh;
            }
        }

        .box input[type=text],
        .box input[type=email],
        .box input[type=password],
        .box textarea {
            -webkit-user-select: text !important;
            user-select: text !important;
        }

        /* ===================== FIX MÓVIL ===================== */

        /* 1) Modales: el padding/borde ya no agranda la caja */
        .box {
            box-sizing: border-box;
            /* sin tocar max-width: queda el 560px original */
        }

        /* 2) Evitar que la página sea más ancha que el celular (adiós al zoom out) */
        html {
            -webkit-text-size-adjust: 100%;
            text-size-adjust: 100%;
        }

        html,
        body {
            max-width: 100%;
            overflow-x: hidden;
        }

        @media (max-width: 600px) {
            .ov {
                padding: 10px;
            }

            .ov.sem .box,
            .ov.sem2 .box {
                padding: 18px;
            }

            #cuenta {
                right: 14px;
            }
        }

        /* 3) Barra superior: TODOS los botones iguales */
        @media (max-width: 900px) {

            html body #pichisoft-topbar>*,
            html body #pichisoft-topbar>* * {
                font-family: "Times New Roman", Times, serif !important;
                font-size: .8rem !important;
                font-weight: bold !important;
                line-height: 1.2 !important;
                letter-spacing: 0 !important;
                text-transform: uppercase !important;
                transform: none !important;
                zoom: 1 !important;
            }
        }

        @media (max-width: 480px) {

            html body #pichisoft-topbar>*,
            html body #pichisoft-topbar>* * {
                font-size: .74rem !important;
            }
        }

        /* =========================================
           REGLAS GLOBALES DE SELECCIÓN DE TEXTO 
           (Anula el user-select: none del CSS viejo)
           ========================================= */

        /* 1. TEXTOS QUE SÍ SE PUEDEN SELECCIONAR (Contenido) */
        /* Forzamos que todo lo que sea texto pueda copiarse */
        p,
        h1,
        h2,
        h3,
        h4,
        span,
        li,
        a,
        .box,
        .pf-body,
        .peq,
        .err,
        .verificacion-info,
        .confirmacion-texto,
        .pf-share-row,
        #pf-share-link,
        .ps-cb-text,
        .codigo {
            user-select: text !important;
            -webkit-user-select: text !important;
        }

        /* 2. INPUTS Y TEXTAREAS (Siempre seleccionables) */
        input,
        textarea {
            user-select: text !important;
            -webkit-user-select: text !important;
        }

        /* 3. LA INTERFAZ NO ES SELECCIONABLE (Botones, menús, carteles) */
        /* Esto evita que el usuario seleccione cosas sin querer al hacer clic */
        button,
        .btn,
        .opt,
        .pf-btn,
        .pf-close,
        .cuenta-accion,
        .lapiz,
        .etiqueta,
        .titulo,
        .by,
        .nav-marco,
        .nav-nombre,
        .nav-arbol,
        #pichisoft-topbar,
        #cuenta,
        .ps-cb-btn,
        .pf-footer,
        .pf-header,
        .nuevo::after,
        .actualizado::after,
        .eliminadas::after,
        .proximo::after {
            user-select: none !important;
            -webkit-user-select: none !important;
        }

        .nav-marco {
            position: relative;
            display: inline-flex;
            align-items: flex-end;
            gap: 16px;
            padding: 12px 16px 8px;
            vertical-align: middle;
        }

        /* aro completo: franjas rojas y verdes que giran alrededor del título y los arbolitos */
        .nav-marco::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 16px;
            padding: 3px;
            background: conic-gradient(from var(--nav-ang, 0deg),
                    #c0392b 0 14%,
                    #f4efe4 14% 18%,
                    #1e8f4a 18% 32%,
                    #f4efe4 32% 36%,
                    #c0392b 36% 50%,
                    #f4efe4 50% 54%,
                    #1e8f4a 54% 68%,
                    #f4efe4 68% 72%,
                    #c0392b 72% 86%,
                    #f4efe4 86% 90%,
                    #1e8f4a 90% 100%);
            -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            -webkit-mask-composite: xor;
            mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            mask-composite: exclude;
            animation: cintaGira 9s linear infinite;
            pointer-events: none;
        }

        @property --nav-ang {
            syntax: "<angle>";
            inherits: false;
            initial-value: 0deg;
        }

        @keyframes cintaGira {
            to {
                --nav-ang: 360deg;
            }
        }

        .nav-nombre {
            position: relative;
            z-index: 1;
            padding-bottom: 4px;
        }

        .nav-arbol {
            position: relative;
            z-index: 1;
            width: 34px;
            height: 46px;
            flex: none;
        }

        .nav-arbol .estrella {
            position: absolute;
            left: 50%;
            top: 0;
            width: 10px;
            height: 10px;
            transform: translateX(-50%);
            background: #f6d365;
            clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
            filter: drop-shadow(0 0 3px rgba(246, 211, 101, .8));
        }

        .nav-arbol .copa {
            position: absolute;
            left: 50%;
            bottom: 0;
            width: 4px;
            height: 6px;
            transform: translateX(-50%);
            background: #6b4423;
            border-radius: 1px;
        }

        .nav-arbol .copa::before,
        .nav-arbol .copa::after {
            content: "";
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 0;
            border-left: 17px solid transparent;
            border-right: 17px solid transparent;
        }

        .nav-arbol .copa::before {
            bottom: 5px;
            border-bottom: 16px solid #157a3e;
        }

        .nav-arbol .copa::after {
            bottom: 16px;
            border-left-width: 12px;
            border-right-width: 12px;
            border-bottom: 13px solid #1e9a4e;
            filter: drop-shadow(0 -10px 0 #146b36);
        }

        .nav-arbol i {
            position: absolute;
            z-index: 2;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            box-shadow: inset 0 1px 1px rgba(255, 255, 255, .7);
        }

        .nav-arbol i:nth-child(3) {
            background: #e74c3c;
            left: 6px;
            bottom: 14px;
        }

        .nav-arbol i:nth-child(4) {
            background: #f4d03f;
            right: 6px;
            bottom: 18px;
        }

        .nav-arbol i:nth-child(5) {
            background: #5dade2;
            left: 14px;
            bottom: 24px;
        }

        .nav-arbol i:nth-child(6) {
            background: #f5b7b1;
            left: 10px;
            bottom: 11px;
        }

        @media (prefers-reduced-motion: reduce) {
            .nav-marco::before {
                animation: none;
            }
        }

        @media (max-width: 380px) {
            .nav-marco {
                gap: 8px;
                padding: 10px 10px 6px;
            }

            .nav-arbol {
                transform: scale(.8);
                transform-origin: bottom center;
                width: 28px;
            }
        }

        /* ===== Marco navideño: solo del 10/11 al 31/12 ===== */
        html:not(.navidad) .nav-marco {
            display: inline;
            padding: 0;
            gap: 0;
        }

        html:not(.navidad) .nav-marco::before,
        html:not(.navidad) .nav-arbol {
            display: none;
        }

        html:not(.navidad) .nav-nombre {
            padding-bottom: 0;
        }
    </style>
</head>

<body>
    <style>
        #ps-load {
            position: fixed;
            left: 12px;
            bottom: calc(12px + env(safe-area-inset-bottom, 0px));
            z-index: 2147483000;
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 8px 14px 8px 10px;
            background: rgba(12, 12, 12, .94);
            border: 1px solid color-mix(in srgb, var(--gold, #d4af37) 40%, transparent);
            border-radius: 30px;
            font: .75rem Verdana, sans-serif;
            color: #fff;
            pointer-events: none;
            transition: opacity .4s, transform .4s;
        }

        #ps-load.fuera {
            opacity: 0;
            transform: translateY(12px);
        }

        #ps-load svg {
            width: 20px;
            height: 20px;
            fill: none;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        #ps-load circle {
            stroke: var(--gold, #d4af37);
            stroke-width: 2.5;
            stroke-dasharray: 20 37;
            transform-origin: center;
            animation: psl-gira .8s linear infinite;
            transition: stroke-dasharray .4s;
        }

        #ps-load path {
            stroke: var(--gold2, #f1d98a);
            stroke-width: 3;
            stroke-dasharray: 20;
            stroke-dashoffset: 20;
        }

        #ps-load-txt {
            background: linear-gradient(100deg, #fff 35%, #666 50%, #fff 65%);
            background-size: 250% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: psl-brillo 1.4s linear infinite;
        }

        /* Cargó bien */
        #ps-load.ok circle {
            stroke-dasharray: 57 0;
            animation: none;
        }

        #ps-load.ok path {
            animation: psl-tilde .35s .2s ease forwards;
        }

        #ps-load.ok svg {
            animation: psl-salto .45s .4s ease;
        }

        #ps-load.ok #ps-load-txt,
        #ps-load.error #ps-load-txt {
            animation: none;
            background: none;
            color: #fff;
        }

        /* Falló */
        #ps-load.error {
            pointer-events: auto;
            border-color: #ff7b7b;
        }

        #ps-load.error svg {
            display: none;
        }

        #ps-load button {
            background: none;
            border: 1px solid #ff7b7b;
            border-radius: 20px;
            color: #fff;
            font: inherit;
            padding: 3px 10px;
            cursor: pointer;
        }

        @keyframes psl-gira {
            to {
                transform: rotate(360deg);
            }
        }

        @keyframes psl-brillo {
            from {
                background-position: 100% 0;
            }

            to {
                background-position: -50% 0;
            }
        }

        @keyframes psl-tilde {
            to {
                stroke-dashoffset: 0;
            }
        }

        @keyframes psl-salto {
            50% {
                transform: scale(1.3);
                filter: drop-shadow(0 0 6px var(--gold, #d4af37));
            }
        }

        @media (prefers-reduced-motion: reduce) {

            #ps-load circle,
            #ps-load-txt,
            #ps-load.ok svg {
                animation: none;
            }

            #ps-load-txt {
                background: none;
                color: #fff;
            }

            #ps-load.ok path {
                animation-duration: .01s;
            }
        }
    </style>

    <div id="ps-load" role="status">
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M8 12.5l3 3 5.5-6.5" />
        </svg>
        <span id="ps-load-txt">Cargando...</span>
    </div>

    <script>
        (function () {
            const caja = document.getElementById('ps-load');
            const txt = document.getElementById('ps-load-txt');
            const inicio = Date.now();
            let cargado = false;
            addEventListener('load', () => cargado = true);

            /* Qué tiene que existir para considerar que todo está listo */
            const pruebas = {
                Firebase: () => window.PichisoftFirebase,
                Premium: () => document.getElementById('pPremium'),
                PichiCoins: () => window.PichiCoins && document.getElementById('psc-btn') && PichiCoins.modo() !== 'cargando',
                Idiomas: () => window.PichisoftIdiomas
            };

            const reloj = setInterval(() => {
                const faltan = Object.keys(pruebas).filter(k => !pruebas[k]());
                const tarde = Date.now() - inicio > 15000;

                if (psFallos.length || tarde) {
                    clearInterval(reloj);
                    console.warn('Carga incompleta:', psFallos, faltan);
                    caja.className = 'error';
                    txt.textContent = 'No se pudo cargar todo';
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.textContent = 'Reintentar';
                    b.onclick = () => location.reload();
                    caja.appendChild(b);
                } else if (cargado && !faltan.length && Date.now() - inicio > 600) {
                    clearInterval(reloj);
                    caja.className = 'ok';
                    txt.textContent = 'Listo';
                    setTimeout(() => caja.classList.add('fuera'), 1600);
                    setTimeout(() => caja.remove(), 2100);
                }
            }, 100);
        })();
    </script>
    <noscript>
        <div
            style="position:fixed;inset:0;background:#111;color:white;z-index:9999999;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:Verdana,sans-serif;">
            <div>
                <h2 style="color:#d4af37;font-family:'Times New Roman',serif;">JavaScript está desactivado</h2>
                <p>Para usar PichonApps, necesitas activar JavaScript en tu navegador.</p>
            </div>
        </div>
    </noscript>
    <div id="pichisoft-topbar"></div>
    <div id="cuenta"></div>


    <h1 class="titulo">
        <span class="nav-marco">
            <span class="nav-arbol" aria-hidden="true">
                <span class="estrella"></span>
                <span class="copa"></span>
                <i></i><i></i><i></i><i></i>
            </span>
            <span class="nav-nombre">PichonApps</span>
            <span class="nav-arbol" aria-hidden="true">
                <span class="estrella"></span>
                <span class="copa"></span>
                <i></i><i></i><i></i><i></i>
            </span>
        </span>
        <span class="by">- By Pichisoft -</span>
    </h1>
    <ul>
        <li>
            <a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonalarm.html">PichonAlarm</a>
        </li>
        <li><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/pichonbirthday.html">PichonBirthday</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichoncalc.html">PichonCalc</a></li>
        <li><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/pichoncalendar.html">PichonCalendar</a></li>
        <li>
            <a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonchess.html">PichonChess</a>
        </li>
        <li>
            <a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichoncode.html">PichonCode</a>
        </li>
        <li><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/pichondestiny.html">PichonDestiny</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichondocs.html">PichonDocs</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonfood.html">PichonFood</a></li>

        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonlist.html">PichonList</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichman.html">PichMan</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonmorse.html">PichonMorse</a>
        </li>
        <li class="proximo"><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/#.html">PichonOlympus</a></li>
        <li><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/pichonopinion.html">PichonOpinion</a></li>

        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonpaint.html">PichonPaint</a>
        </li>
        <li>
            <a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonpass.html">PichonPass</a>
        </li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonpush.html">PichonPush</a>
        </li>

        <li>
            <a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonrandom.html">PichonRandom</a>
        </li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonsnake.html">PichonSnake</a>
        </li>
        <li><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/pichontraffic.html">PichonTraffic</a></li>
        <li><a target="_blank" rel="noopener noreferrer" href="https://pichisoft.cc/pichonwatch.html">PichonWatch</a>
        </li>
        <li><a target="_blank" rel="noopener noreferrer"
                href="https://pichisoft.cc/pichonweather.html">PichonWeather</a>
        </li>
    </ul>
    <script>
        (function () {
            /* ---------- Toasts: reemplaza TODOS los alert() (también los de otros .js) ---------- */
            let box;
            function getBox() {
                if (!box || !box.isConnected) {
                    box = document.createElement('div'); box.id = 'ps-toasts';
                    box.setAttribute('aria-live', 'polite'); document.body.appendChild(box);
                }
                return box;
            }
            function toast(msg, tipo, ms) {
                const t = document.createElement('div');
                t.className = 'ps-toast' + (tipo ? ' ' + tipo : ''); t.setAttribute('role', 'status');
                t.textContent = String(msg);
                const x = document.createElement('button');
                x.type = 'button'; x.className = 'ps-toast-x'; x.setAttribute('aria-label', 'Cerrar'); x.textContent = '✕';
                t.appendChild(x);
                let timer;
                const cerrar = () => { clearTimeout(timer); t.classList.remove('on'); setTimeout(() => t.remove(), 250); };
                x.onclick = cerrar;
                getBox().appendChild(t);
                requestAnimationFrame(() => t.classList.add('on'));
                timer = setTimeout(cerrar, ms || Math.min(12000, 3500 + String(msg).length * 60));
            }
            window.psToast = toast;
            window.alert = m => toast(m);

            /* ---------- Diálogos con botones (promesas) ---------- */
            function dialogo({ titulo, texto, si, no }) {
                return new Promise(res => {
                    const o = document.createElement('div'); o.className = 'ps-dlg-ov';
                    const c = document.createElement('div'); c.className = 'ps-dlg';
                    c.setAttribute('role', 'alertdialog'); c.setAttribute('aria-modal', 'true');
                    const h = document.createElement('h3'); h.textContent = titulo;
                    const p = document.createElement('p'); p.textContent = texto;
                    c.append(h, p);
                    const kd = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); fin(false); } };
                    const fin = v => { document.removeEventListener('keydown', kd, true); o.remove(); res(v); };
                    const mk = (txt, cls, v) => {
                        const b = document.createElement('button');
                        b.type = 'button'; b.className = 'ps-dlg-btn ' + cls; b.textContent = txt;
                        b.onclick = () => fin(v); return b;
                    };
                    const bNo = no ? mk(no, 'ps-dlg-no', false) : null;
                    const bSi = mk(si, no ? 'ps-dlg-no' : 'ps-dlg-si', true);
                    if (no) { bSi.className = 'ps-dlg-btn ps-dlg-si'; c.append(bNo, bSi); } else c.append(bSi);
                    o.append(c);
                    o.onclick = e => { if (e.target === o) fin(false); };
                    document.addEventListener('keydown', kd, true);
                    document.body.appendChild(o);
                    (bNo || bSi).focus();
                });
            }
            window.psAlert = (texto, titulo) => dialogo({ titulo: titulo || 'Aviso', texto, si: 'Entendido' });
            window.psConfirm = (texto, o = {}) => dialogo({ titulo: o.titulo || 'Confirmar', texto, si: o.si || 'Aceptar', no: o.no || 'Cancelar' });

            /* ---------- Onboarding "Empezá por acá" (15 pasos) ---------- */
            window.psOnboarding = function (onDone) {
                if (document.getElementById('ps-onb')) return;
                const P = [
                    { t: '¿Qué es PichonApps?', x: 'Es el directorio de apps y juegos gratis de Pichisoft: calculadora, ajedrez, notas, clima y mucho más. Todo funciona en tu navegador, sin instalar nada.' },
                    { t: 'Abrí una app', x: 'Tocá el nombre o la tarjeta de cualquier app para abrirla. Podés volver a PichonApps cuando quieras desde la propia app.' },
                    { t: 'Las etiquetas', x: 'NUEVO es una app recién llegada, ACTUALIZADO recibió mejoras y PRÓXIMAMENTE todavía no está disponible.' },
                    { t: 'Reportar un problema', x: 'Si algo falla en una app, tocá "Reportar" debajo de ella. Se abre un mail con los datos ya cargados para que nos cuentes qué pasó.' },
                    { t: 'Calificá las apps', x: 'Con una cuenta podés tocar las estrellas de cada app y dejar tu opinión. Nos ayuda muchísimo a mejorar.' },
                    { t: 'Creá tu cuenta (es opcional)', x: 'Tocá "Ingresar" arriba a la derecha y elegí "Crearse una cuenta". Es gratis y sirve para todas las apps de Pichisoft: solo necesitás usuario, email y contraseña.' },
                    { t: 'Verificá tu email', x: 'Después de registrarte te enviamos un link. Abrilo para verificar tu cuenta y recién ahí podés iniciar sesión.' },
                    { t: 'Iniciar sesión y recuperar contraseña', x: 'Entrá con tu email y contraseña. Si la olvidaste, tocá "Olvidé mi contraseña" y te llega un mail para elegir una nueva.' },
                    { t: 'Tus datos, en todos tus dispositivos', x: 'Con sesión iniciada, lo que guardás en las apps (notas, contraseñas, listas) se sincroniza entre tu celular y tu PC. Sin cuenta, se guarda solo en este dispositivo.' },
                    { t: 'Buscador y categorías', x: 'Con cuenta tenés una barra de búsqueda: escribí solo lo que va después de "Pichon" (por ejemplo "Chess"). Las apps también se agrupan por categorías.' },
                    { t: 'Configuración y vistas', x: 'En "Configuración" elegís la vista (tarjetas, lista, clásica u optimizada), cuántas apps por fila, si se abren en otra pestaña y más.' },
                    { t: 'Ordená a tu gusto', x: 'En las vistas con cuenta, arrastrá el puntito de cada tarjeta para reordenar tus apps. Se guarda solo.' },
                    { t: 'Mensajería y amigos', x: 'Con cuenta podés usar el chat global, agregar amigos y chatear en privado desde el botón de Mensajería.' },
                    { t: 'PichiCoins', x: 'Es nuestro sistema de recompensas: ganás monedas usando las apps y completando acciones, y las canjeás por personalizaciones.' },
                    { t: 'Atajos, ayuda y más', x: 'Ctrl+H abre la ayuda con todos los atajos de teclado. También tenés Compartir, Preguntas frecuentes, Reglas y la Consola abajo de todo. Y podés instalar PichonApps como app desde Configuración.' }
                ];
                const N = P.length, COL = ['#f1d98a', '#d4af37', '#ffffff', '#b8901f'];
                const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
                let i = 0, busy = false, closed = false, body = null;

                const o = document.createElement('div'); o.id = 'ps-onb'; o.className = 'ps-dlg-ov';
                const c = document.createElement('div'); c.className = 'ps-dlg ps-onb-card';
                c.setAttribute('role', 'dialog'); c.setAttribute('aria-modal', 'true');
                const bar = document.createElement('div'); bar.className = 'ps-onb-bar';
                const fill = document.createElement('b'); bar.append(fill); c.append(bar);
                const fx = document.createElement('div'); fx.className = 'ps-fx';
                o.append(c, fx);

                const kd = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); fin(); } };
                function fin() {
                    if (closed) return; closed = true;
                    try { localStorage.setItem('ps_onb', '1'); } catch { }
                    document.removeEventListener('keydown', kd, true);
                    o.remove();
                    if (typeof onDone === 'function') onDone();
                }

                function burst(x, y, n, dist) {
                    for (let k = 0; k < n; k++) {
                        const s = document.createElement('i'); s.className = 'ps-spark';
                        const a = Math.random() * Math.PI * 2, d = dist * (.35 + Math.random() * .65);
                        s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--dx:' + Math.cos(a) * d + 'px;--dy:' + Math.sin(a) * d + 'px;--c:' + COL[k % COL.length];
                        fx.append(s); setTimeout(() => s.remove(), 900);
                    }
                }
                function ring(x, y, delay) {
                    setTimeout(() => {
                        const r = document.createElement('i'); r.className = 'ps-ring';
                        r.style.left = x + 'px'; r.style.top = y + 'px'; fx.append(r); setTimeout(() => r.remove(), 1200);
                    }, delay);
                }
                function confetti(n) {
                    for (let k = 0; k < n; k++) {
                        const e = document.createElement('i'); e.className = 'ps-conf';
                        const t = 2 + Math.random() * 1.6;
                        e.style.cssText = 'left:' + Math.random() * 100 + '%;--x:' + (Math.random() * 160 - 80) + 'px;--r:' + (Math.random() * 900 - 450) + 'deg;--t:' + t + 's;--d:' + Math.random() * .6 + 's;--c:' + COL[k % COL.length];
                        fx.append(e); setTimeout(() => e.remove(), (t + .8) * 1000);
                    }
                }

                function pintar() {
                    if (body) body.remove();
                    body = document.createElement('div'); body.className = 'ps-onb-body';
                    fill.style.width = ((i + 1) / N * 100) + '%';
                    const k = document.createElement('div'); k.className = 'ps-onb-k'; k.textContent = 'Empezá por acá · ' + (i + 1) + '/' + N;
                    const n = document.createElement('div'); n.className = 'ps-onb-n'; n.textContent = String(i + 1).padStart(2, '0');
                    const h = document.createElement('h3'); h.textContent = P[i].t;
                    const p = document.createElement('p'); p.textContent = P[i].x;
                    const b = document.createElement('button'); b.type = 'button';
                    b.className = 'ps-dlg-btn ps-dlg-si ps-onb-btn'; b.textContent = i === N - 1 ? '¡Entendido!' : 'Entendido';
                    b.onclick = () => avanzar(b);
                    body.append(k, n, h, p, b);
                    if (i < N - 1) {
                        const s = document.createElement('button'); s.type = 'button'; s.className = 'ps-onb-skip'; s.textContent = 'Omitir tutorial'; s.onclick = fin;
                        body.append(s);
                    }
                    c.append(body); b.focus();
                }

                function avanzar(btn) {
                    if (busy) return; busy = true;
                    const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                    btn.classList.add('pop');
                    if (i < N - 1) {
                        if (!reduce) burst(cx, cy, 14, 90);
                        setTimeout(() => body.classList.add('out'), reduce ? 0 : 160);
                        setTimeout(() => { i++; pintar(); busy = false; }, reduce ? 0 : 400);
                        return;
                    }
                    /* ----- Final: explosión premium ----- */
                    fill.style.width = '100%';
                    if (!reduce) {
                        burst(cx, cy, 52, 280); ring(cx, cy, 0); ring(cx, cy, 180); ring(cx, cy, 360);
                        confetti(90); c.classList.add('win');
                    }
                    setTimeout(() => body.classList.add('out'), reduce ? 0 : 260);
                    setTimeout(() => {
                        body.remove();
                        const d = document.createElement('div'); d.className = 'ps-onb-done';
                        d.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><path d="M30 52 l14 14 l27 -30"/></svg><h3>¡Ya sabés todo!</h3><p>Disfrutá PichonApps.</p>';
                        c.append(d);
                    }, reduce ? 0 : 520);
                    setTimeout(() => o.classList.add('bye'), reduce ? 300 : 3000);
                    setTimeout(fin, reduce ? 900 : 3600);
                }

                document.addEventListener('keydown', kd, true);
                document.body.appendChild(o);
                pintar();
            };

            /* ---------- Contador de usuarios registrados ---------- */
            const KEY = 'ps_stats_users', TTL = 10 * 60 * 1000;
            function pintarN(n) {
                const e = document.getElementById('ps-stats'); if (!e) return;
                e.textContent = n.toLocaleString('es-AR') + (n === 1 ? ' usuario registrado' : ' usuarios registrados');
                e.hidden = false;
            }
            async function contar(fb) {
                try { const c = JSON.parse(sessionStorage.getItem(KEY)); if (c && Date.now() - c.t < TTL) { pintarN(c.n); return; } } catch { }
                try {
                    const s = await fb.getCountFromServer(fb.collection(fb.db, 'user_count'));
                    const n = s.data().count;
                    sessionStorage.setItem(KEY, JSON.stringify({ n, t: Date.now() }));
                    pintarN(n);
                } catch (e) { console.warn('contador:', e); }
            }
            async function marcar(fb, u) {
                try {
                    const r = fb.doc(fb.db, 'user_count', u.uid);
                    const s = await fb.getDoc(r);
                    if (!s.exists()) { await fb.setDoc(r, { ok: true }); sessionStorage.removeItem(KEY); }
                } catch (e) { console.warn('marcar usuario:', e); }
            }
            window.addEventListener('load', () => {
                const t = setInterval(() => {
                    const fb = window.PichisoftFirebase;
                    if (!fb || !fb.auth || !fb.getCountFromServer) return;
                    clearInterval(t);
                    fb.onAuthStateChanged(fb.auth, async u => {
                        if (u && u.emailVerified) await marcar(fb, u);
                        contar(fb);
                    });
                }, 150);
            });
        })();
    </script>
    <script>
        /* =====================================================================
           PICHISOFT CUENTAS
           La capa "API" es lo único que habla con el almacenamiento. Hoy usa
           localStorage (las cuentas viven en ESTE navegador). Para que funcione
           entre dispositivos hay que reemplazar los métodos de API por llamadas
           a un servidor (Firebase, Supabase, etc.). El resto de la interfaz no cambia.
           ===================================================================== */
        localStorage.removeItem('ps_codes');   // limpieza de la versión vieja
        const LS = {
            get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
            set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
        };

        const enc = new TextEncoder();
        const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
        const rand = n => hex(crypto.getRandomValues(new Uint8Array(n)));
        const sha = async t => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));
        async function pbkdf2(pass, saltHex) {
            const salt = Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16)));
            const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
            return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 310000, hash: 'SHA-256' }, key, 256));
        }
        function iguales(a, b) { // comparación en tiempo constante
            a = String(a); b = String(b);
            if (a.length !== b.length) return false;
            let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
            return r === 0;
        }
        const okFoto = f => (typeof f === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f)) ? f : '';

        /* ---------- Restablecer contraseña: cifrado para el equipo Pichisoft ----------
           Esta es la clave PÚBLICA del equipo (puede verla cualquiera). La privada la tenés solo vos. */
        const EQUIPO_PUB = { "kty": "EC", "crv": "P-256", "x": "zcIrDLZTuprDPAkRlyElRKgww1sYvR2urv0W6n_O5Us", "y": "ayPuqKOM2KShz_gFvnaq3SJAMyn0WvEk4OSG9VceWUM" };
        const B64 = {
            enc: b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
            dec: s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
        };
        async function cifrarParaEquipo(code) {
            const ec = { name: 'ECDH', namedCurve: 'P-256' };
            const pub = await crypto.subtle.importKey('jwk', { ...EQUIPO_PUB, ext: true }, ec, false, []);
            const eph = await crypto.subtle.generateKey(ec, true, ['deriveKey']);
            const aes = await crypto.subtle.deriveKey({ name: 'ECDH', public: pub }, eph.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, enc.encode(code)));
            const ep = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
            const out = new Uint8Array(65 + 12 + ct.length); out.set(ep, 0); out.set(iv, 65); out.set(ct, 77);
            return B64.enc(out);
        }
        function firebaseAuth() {
            if (!window.PichisoftFirebase || !window.PichisoftFirebase.auth) {
                throw new Error('Firebase todavía no está disponible.');
            }
            return window.PichisoftFirebase;
        }

        function traducirError(error) {
            const mensajes = {
                'auth/email-already-in-use': 'Este email ya está en uso.',
                'auth/invalid-email': 'La estructura del email no es válida.',
                'auth/weak-password': 'La contraseña es demasiado corta, debe ser de 8 caracteres como mínimo.',
                'auth/invalid-credential': 'El email o la contraseña son incorrectos.',
                'auth/wrong-password': 'La contraseña actual es incorrecta.',
                'auth/user-not-found': 'No existe una cuenta de Pichisoft con esos datos.',
                'auth/too-many-requests': 'Demasiados intentos. Espera un momento antes de volver a intentarlo.',
                'auth/network-request-failed': 'No se pudo conectar con Firebase. Revisa tu conexión a internet.',
                'auth/requires-recent-login': 'Por seguridad, tienes que volver a iniciar sesión antes de cambiar estos datos.',
                'auth/operation-not-allowed': 'Esta operación no está habilitada en Firebase.',
                'auth/credential-already-in-use': 'Estas credenciales ya están asociadas a otra cuenta.',
                'auth/username-already-exists': 'Este nombre de usuario ya está en uso.',
                'permission-denied': 'No tienes permiso para realizar esta operación.',
                'unavailable': 'El servicio no está disponible en este momento. Intenta de nuevo.',
                'deadline-exceeded': 'La operación tardó demasiado. Intenta de nuevo.'
            };

            if (!error) {
                return 'Ocurrió un error inesperado. Intentá de nuevo.';
            }

            if (mensajes[error.code]) {
                return mensajes[error.code];
            }

            if (!error.code) {
                return error.message || 'Ocurrió un error inesperado.';
            }

            console.error('Error no traducido:', error);

            return 'No se pudo completar la operación. Intentá de nuevo.';
        }
        // Códigos de verificación SOLO en memoria. Se pierden al recargar.
        const _codigosActivos = new Map(); // hash -> expira (ms)
        const API = {
            users() { return LS.get('ps_users', {}); },
            validar(name, pass) {
                if (!/^[A-Za-z0-9_.-]{3,20}$/.test(name)) throw new Error('El usuario debe tener de 3 a 20 caracteres: letras, números, _ . -');
                if (pass.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
                if (pass.toLowerCase() === name.toLowerCase()) throw new Error('La contraseña no puede ser igual al usuario.');
            },
            async register(name, email, pass, photo) {
                this.validar(name, pass);
                if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    throw new Error('Ingresá un email válido.');
                }

                // FIX: verificar nombre ANTES de tocar Firebase
                const u = this.users();
                const k = name.toLowerCase();
                if (u[k]) {
                    throw new Error('Ese nombre de usuario ya existe.');
                }

                const firebase = firebaseAuth();

                let credencial;
                try {
                    credencial = await firebase.createUserWithEmailAndPassword(firebase.auth, email, pass);
                } catch (error) {
                    if (error.code === 'auth/email-already-in-use') throw new Error('Ese email ya está registrado.');
                    if (error.code === 'auth/invalid-email') throw new Error('El email no es válido.');
                    if (error.code === 'auth/weak-password') throw new Error('La contraseña es demasiado débil.');
                    throw error;
                }

                try {
                    await firebase.setDoc(
                        firebase.doc(firebase.db, 'users', credencial.user.uid),
                        {
                            username: name,
                            email: email,
                            photo: okFoto(photo),
                            createdAt: new Date().toISOString()
                        }
                    );

                    // FIX: enviar email de verificación de Firebase
                    try {
                        await firebase.sendEmailVerification(credencial.user);
                    } catch (e) {
                        console.warn('No se pudo enviar el email de verificación:', e);
                    }

                    u[k] = {
                        name,
                        email,
                        photo: okFoto(photo),
                        data: {},
                        firebaseUid: credencial.user.uid
                    };
                    LS.set('ps_users', u);
                    return k;

                } catch (error) {
                    // FIX: si falla setDoc, hacer cleanup en Firebase
                    try {
                        if (firebase.auth.currentUser) {
                            await firebase.deleteUser(firebase.auth.currentUser);
                        }
                    } catch (e) {
                        console.error('No se pudo limpiar el usuario huérfano:', e);
                    }
                    throw new Error('No se pudo crear el perfil. Intentá de nuevo.');
                }
            },
            bloqueo(k) { const f = LS.get('ps_fails', {})[k]; return f && f.hasta > Date.now() ? Math.ceil((f.hasta - Date.now()) / 1000) : 0; },
            fallo(k) {
                const all = LS.get('ps_fails', {}), f = all[k] || { n: 0, hasta: 0 };
                f.n++; if (f.n >= 5) f.hasta = Date.now() + Math.min(900000, 60000 * 2 ** (f.n - 5));
                all[k] = f; LS.set('ps_fails', all);
            },
            async checkLogin(name, pass) {
                const k = name.toLowerCase(), w = this.bloqueo(k);
                if (w) throw new Error('Demasiados intentos. Esperá ' + w + ' segundos.');
                const users = this.users(), u = users[k];
                let ok = false;
                if (u && u.salt) ok = iguales(await pbkdf2(pass, u.salt), u.hash);
                else if (u) { // cuenta vieja (hash simple): se verifica y se actualiza
                    ok = iguales(await sha('pichisoft:' + pass), u.hash);
                    if (ok) { u.salt = rand(16); u.hash = await pbkdf2(pass, u.salt); LS.set('ps_users', users); }
                } else await pbkdf2(pass, rand(16)); // mismo tiempo si el usuario no existe
                if (!ok) { this.fallo(k); throw new Error('Usuario o contraseña incorrectos.'); }
                const f = LS.get('ps_fails', {}); delete f[k]; LS.set('ps_fails', f);
                return k;
            },
            async setPass(k, pass) {
                const u = this.users(); this.validar(u[k].name, pass);
                u[k].salt = rand(16); u[k].hash = await pbkdf2(pass, u[k].salt); delete u[k].tok;
                LS.set('ps_users', u);
                const f = LS.get('ps_fails', {}); delete f[k]; LS.set('ps_fails', f);
            },
            setPhoto(k, photo) {
                const u = this.users();
                if (!u[k]) return;
                u[k].photo = okFoto(photo);
                LS.set('ps_users', u);

                const uidFb = u[k].firebaseUid;
                if (uidFb && window.PichisoftFirebase) {
                    const fb = window.PichisoftFirebase;
                    fb.setDoc(
                        fb.doc(fb.db, 'users', uidFb),
                        { photo: u[k].photo },
                        { merge: true }
                    ).catch(error => console.error('Error sincronizando la foto:', error));
                }
            },
            async guardarPerfil(k, nuevoNombre, nuevoEmail, nuevaPass, passActual) {
                const users = this.users();
                const u = users[k];
                if (!u) throw new Error('No se encontró la cuenta.');

                nuevoNombre = nuevoNombre.trim();
                nuevoEmail = nuevoEmail.trim();

                if (!/^[A-Za-z0-9_.-]{3,20}$/.test(nuevoNombre)) {
                    throw new Error('El usuario debe tener de 3 a 20 caracteres: letras, números, _ . -');
                }
                if (!nuevoEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nuevoEmail)) {
                    throw new Error('Ingresá un email válido.');
                }

                const nuevaK = nuevoNombre.toLowerCase();
                if (nuevaK !== k && users[nuevaK]) {
                    throw new Error('Ese nombre de usuario ya existe.');
                }

                const cambioEmail = nuevoEmail.toLowerCase() !== u.email.toLowerCase();
                const cambioPass = !!nuevaPass;

                // FIX: si cambia email O contraseña, exigir contraseña actual
                if (cambioEmail || cambioPass) {
                    if (!passActual) {
                        throw new Error('Ingresá tu contraseña actual para cambiar el email o la contraseña.');
                    }
                    if (cambioPass) {
                        this.validar(nuevoNombre, nuevaPass);
                    }
                }

                const firebase = firebaseAuth();
                const usuarioFirebase = firebase.auth.currentUser;
                if (!usuarioFirebase) {
                    throw new Error('La sesión de Firebase no está disponible. Volvé a iniciar sesión.');
                }

                try {
                    // FIX: reautenticar SIEMPRE para cambios sensibles
                    if (cambioEmail || cambioPass) {
                        const credencial = firebase.EmailAuthProvider.credential(
                            usuarioFirebase.email,
                            passActual
                        );
                        await firebase.reauthenticateWithCredential(usuarioFirebase, credencial);
                    }

                    // Primero el doc (token todavía tiene email_verified = true)
                    await firebase.setDoc(
                        firebase.doc(firebase.db, 'users', u.firebaseUid),
                        { username: nuevoNombre, email: nuevoEmail, photo: u.photo || '', data: u.data || {} },
                        { merge: true }
                    );

                    // Después Firebase Auth
                    if (cambioEmail) {
                        await firebase.updateEmail(usuarioFirebase, nuevoEmail);
                        try {
                            await firebase.sendEmailVerification(usuarioFirebase);
                        } catch (e) { console.warn(e); }
                    }
                    if (cambioPass) await firebase.updatePassword(usuarioFirebase, nuevaPass);

                    const perfilActualizado = { ...u, name: nuevoNombre, email: nuevoEmail };
                    delete users[k];
                    users[nuevaK] = perfilActualizado;
                    LS.set('ps_users', users);

                    const sesion = LS.get('ps_session', null);
                    if (sesion && sesion.k === k) {
                        sesion.k = nuevaK;
                        LS.set('ps_session', sesion);
                    }
                    return nuevaK;

                } catch (error) {
                    console.error('Error actualizando perfil:', error);
                    if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                        throw new Error('La contraseña actual es incorrecta.');
                    }
                    if (error.code === 'auth/requires-recent-login') {
                        throw new Error('Por seguridad, necesitás volver a iniciar sesión antes de cambiar estos datos.');
                    }
                    if (error.code === 'auth/email-already-in-use') throw new Error('Ese email ya está registrado.');
                    if (error.code === 'auth/invalid-email') throw new Error('El email no es válido.');
                    if (error.code === 'auth/weak-password') throw new Error('La contraseña nueva es demasiado débil.');
                    throw error;
                }
            },
            crearSesion(k) {
                const u = this.users();
                if (!u[k]) throw new Error('No se encontró la cuenta.');
                const t = rand(32);
                u[k].tok = t;
                LS.set('ps_users', u);
                LS.set('ps_session', { k, t, exp: Date.now() + 30 * 24 * 60 * 60 * 1000 }); // 30 días
            },
            async cerrarSesion() {

                const k = sesionK();

                if (k) {
                    const u = this.users();
                    delete u[k].tok;
                    LS.set('ps_users', u);
                }

                const fb = firebaseAuth();
                await fb.signOut(fb.auth);

                localStorage.removeItem('ps_session');

            },
            async newCode() {
                const now = Date.now();

                for (const [h, exp] of _codigosActivos) {
                    if (exp < now) _codigosActivos.delete(h);
                }

                const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // 23 letras (sin I, L, O)
                const DIGITOS = '23456789';                // 8 dígitos (sin 0, 1)
                const LEN = 15;

                const rnd = max => {
                    const buf = new Uint8Array(1);
                    const limite = 256 - (256 % max);
                    let x;
                    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limite);
                    return x % max;
                };

                let c, h;

                do {
                    let s = '';
                    let letrasSeguidas = 0;

                    while (s.length < LEN) {
                        const esLetra = letrasSeguidas < 3 && rnd(2) === 0;
                        if (esLetra) {
                            s += LETRAS[rnd(LETRAS.length)];
                            letrasSeguidas++;
                        } else {
                            s += DIGITOS[rnd(DIGITOS.length)];
                            letrasSeguidas = 0;
                        }
                    }

                    c = s;
                    h = await sha('code:' + c);
                } while (_codigosActivos.has(h));

                _codigosActivos.set(h, now + 300000);   // 5 min
                return c;
            },

            async useCode(c) {
                const h = await sha('code:' + c);
                const exp = _codigosActivos.get(h);

                if (!exp || exp < Date.now()) {
                    return false;
                }

                _codigosActivos.delete(h);
                return true;
            },
        }

        function sesionK() {
            const s = LS.get('ps_session', null);
            if (!s || !s.k || s.exp < Date.now()) return null;
            const u = API.users()[s.k];
            return (u && u.tok && iguales(u.tok, s.t)) ? s.k : null;
        }

        /* ---------- Datos de las apps (para usar luego desde cada app) ----------
           Pichisoft.setData('PichonDocs','nota1', {...}) / Pichisoft.getData('PichonDocs','nota1')
           Con sesión iniciada se guarda en la cuenta; sin cuenta, en localStorage normal. */
        window.Pichisoft = {
            get user() { const k = sesionK(); return k ? API.users()[k] : null; },
            get uid() { const u = this.user; return u && u.firebaseUid ? u.firebaseUid : null; },

            /* NUEVO: preferencias POR DISPOSITIVO (no se sincronizan entre celular/PC). */
            getDeviceData(app, key, def) { return LS.get('dev:' + app + ':' + key, def); },
            setDeviceData(app, key, val) { LS.set('dev:' + app + ':' + key, val); },

            /* NUEVO: suscripción a cambios de sesión (sin polling). */
            _authSubs: [],
            onAuth(fn) {
                this._authSubs.push(fn);
                try { fn(this.user); } catch (e) { console.error(e); }
                return () => { this._authSubs = this._authSubs.filter(x => x !== fn); };
            },
            _emitAuth() {
                const u = this.user;
                this._authSubs.forEach(fn => { try { fn(u); } catch (e) { console.error(e); } });
            },

            getData(app, key, def) {
                const k = sesionK();
                if (k) { const v = API.users()[k].data[app + ':' + key]; return v === undefined ? def : v; }
                /* Invitado: leer del nuevo prefijo guest: y, si no existe, migrar desde el viejo path sin prefijo (una vez). */
                const nuevo = LS.get('guest:' + app + ':' + key, undefined);
                if (nuevo !== undefined) return nuevo;
                const viejo = LS.get(app + ':' + key, undefined);
                if (viejo !== undefined) { LS.set('guest:' + app + ':' + key, viejo); return viejo; }
                return def;
            },
            setData(app, key, val) {
                const k = sesionK();
                if (k) {
                    const u = API.users();
                    u[k].data[app + ':' + key] = val;
                    LS.set('ps_users', u);
                    const usuario = u[k];
                    if (usuario.firebaseUid && window.PichisoftFirebase) {
                        const fb = window.PichisoftFirebase;
                        fb.setDoc(
                            fb.doc(fb.db, 'users', usuario.firebaseUid),
                            { data: usuario.data },
                            { merge: true }
                        ).catch(error => console.error('Error sincronizando datos con Firestore:', error));
                    }
                } else {
                    /* Invitado: prefijo guest: para que nunca se mezcle con datos de cuenta. */
                    LS.set('guest:' + app + ':' + key, val);
                }
            }
        };



        /* ---------- Utilidades de UI ---------- */
        function modal(html, cls = '') {
            const o = document.createElement('div');
            o.className = 'ov ' + cls;
            o.setAttribute('role', 'dialog'); // Le dice al lector que es un diálogo
            o.setAttribute('aria-modal', 'true'); // Le dice que el fondo está bloqueado
            o.innerHTML = '<div class="box">' + html + '</div>';
            document.body.appendChild(o);
            o.close = () => o.remove();

            // A11Y: Enfocar el primer input o botón cuando se abre el modal
            setTimeout(() => {
                const focusable = o.querySelector('input, button, select, textarea');
                if (focusable) focusable.focus();
            }, 100);

            return o;
        }
        const q = (o, s) => o.querySelector(s);

        /* ---------- Recorte circular (responsive) ---------- */
        function cropper(src, cb) {
            // Tamaño del área de recorte según la pantalla: 300px máx., 200px mín.
            const S = Math.max(200, Math.min(300, window.innerWidth - 80));
            const H = S / 2;

            const m = modal(`<h2 class="t g c">Recortar foto</h2>
    <div class="cropw" id="cw" style="width:${S}px;height:${S}px"><canvas width="${S}" height="${S}"></canvas><div class="mask"></div></div>
    <div class="c"><input type="range" id="zm" min="1" max="3" step="0.01" value="1" style="width:${Math.min(260, S - 20)}px"></div>
    <div class="c"><button class="btn" id="ok">Usar esta foto</button><button class="btn" id="no">Cancelar</button></div>`, 'sem sem2');

            const cv = q(m, 'canvas'), ctx = cv.getContext('2d'), img = new Image();
            img.crossOrigin = 'anonymous';
            let z = 1, cx, cy;
            const base = () => S / Math.min(img.width, img.height);

            function draw(c = ctx, k = 1) {
                const s = base() * z;
                cx = Math.min(Math.max(cx, H / s), img.width - H / s);
                cy = Math.min(Math.max(cy, H / s), img.height - H / s);
                c.save(); c.scale(k, k); c.fillStyle = '#222'; c.fillRect(0, 0, S, S);
                c.drawImage(img, H - cx * s, H - cy * s, img.width * s, img.height * s); c.restore();
            }

            img.onload = () => { cx = img.width / 2; cy = img.height / 2; draw(); };
            img.onerror = () => { m.close(); alert('No se pudo cargar esa imagen.'); };
            img.src = src;

            q(m, '#zm').oninput = e => { z = +e.target.value; draw(); };

            let d = null;
            const w = q(m, '#cw');
            w.onpointerdown = e => { d = [e.clientX, e.clientY]; w.setPointerCapture(e.pointerId); };
            w.onpointermove = e => {
                if (!d) return;
                const s = base() * z;
                cx -= (e.clientX - d[0]) / s; cy -= (e.clientY - d[1]) / s;
                d = [e.clientX, e.clientY]; draw();
            };
            w.onpointerup = w.onpointercancel = () => d = null;

            q(m, '#no').onclick = () => m.close();
            q(m, '#ok').onclick = () => {
                const out = document.createElement('canvas'); out.width = out.height = 256;
                draw(out.getContext('2d'), 256 / S);
                try { cb(out.toDataURL('image/jpeg', .85)); m.close(); }
                catch { alert('Esa imagen no se puede usar (protegida). Probá con otra.'); }
            };
        }
        /* ---------- Elegir foto (galería / editar la actual / quitar) ---------- */
        function elegirFoto(cb, titulo, actual) {
            const hayActual = okFoto(actual);
            const m = modal((titulo ? `<h2 class="t g c" style="font-family:Georgia,serif">${titulo}</h2>` : '') +
                (hayActual ? `<button class="opt c" id="act" style="font-size:1.1em;text-align:center">Editar mi foto actual</button>` : '') +
                `<button class="opt c" id="gal" style="font-size:1.1em;text-align:center">Seleccionar foto de la galería</button>` +
                (hayActual ? `<button class="opt c" id="del" style="font-size:1.1em;text-align:center;color:#ff7b7b">Quitar foto de perfil</button>` : '') +
                `<input type="file" accept="image/*" id="fi" hidden>
     <div class="c"><button class="btn" id="no">Cancelar</button></div>`, 'sem');

            q(m, '#no').onclick = () => m.close();
            q(m, '#gal').onclick = () => q(m, '#fi').click();

            if (hayActual) {
                q(m, '#act').onclick = () => cropper(actual, x => { cb(x); m.close(); });
                q(m, '#del').onclick = async () => {
                    if (!await psConfirm('¿Querés quitar tu foto de perfil?', { titulo: 'Quitar foto', si: 'Quitar foto', no: 'Cancelar' })) return;
                    cb('');
                    m.close();
                };
            }

            q(m, '#fi').onchange = e => {
                const f = e.target.files[0]; if (!f) return;
                const r = new FileReader();
                r.onload = () => cropper(r.result, x => { cb(x); m.close(); });
                r.readAsDataURL(f);
            };
        }

        /* ---------- Código de verificación por email ----------
           El mail sale de pichisoft.cc@gmail.com usando EmailJS (gratis).
           Completá estos 3 datos desde tu panel de EmailJS. Mientras estén vacíos,
           funciona en MODO PRUEBA (el código se muestra en pantalla). */
        const EMAILJS = { serviceId: 'service_3ntarp6', templateId: 'template_39iipv1', publicKey: 'V7ABPJ0lcUYZiIAMV' };

        function explicarErrorEmail(st, t) {
            const x = String(t).toLowerCase();
            if (x.includes('public key')) return 'La Public Key de EmailJS es inválida. Copiala de EmailJS > Account > General.';
            if (x.includes('service id')) return 'El Service ID no existe. Revisalo en EmailJS > Email Services.';
            if (x.includes('template id')) return 'El Template ID no existe. Revisalo en EmailJS > Email Templates.';
            if (x.includes('recipients address is empty')) return 'El template no tiene destinatario: en EmailJS > Email Templates > Settings, poné {{to_email}} en el campo "To Email".';
            if (st === 412 || x.includes('insufficient authentication scopes')) return 'Gmail no dio permiso para enviar. En EmailJS > Email Services, reconectá el Gmail y aceptá el permiso de enviar mails.';
            if (st === 403) return 'EmailJS bloqueó el pedido (403). Revisá EmailJS > Account > Security (dominios permitidos / clave privada).';
            if (st === 429) return 'Demasiados pedidos a EmailJS. Esperá un momento e intentá de nuevo.';
            return 'EmailJS (' + st + '): ' + t;
        }

        async function enviarCodigo(email, code) {
            if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) return false;
            let r;
            try {
                r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        service_id: EMAILJS.serviceId, template_id: EMAILJS.templateId, user_id: EMAILJS.publicKey,
                        template_params: {
                            to_email: email, email: email, user_email: email, reply_to: email, code: code,
                            message: 'Este es tu código de verificación de Pichisoft:\n' + code
                        }
                    })
                });
            } catch { throw new Error('No se pudo conectar con EmailJS. Revisá tu internet o desactivá el bloqueador de anuncios en esta página.'); }
            const t = await r.text();
            if (!r.ok) { console.error('EmailJS', r.status, t); throw new Error(explicarErrorEmail(r.status, t)); }
            return true;
        }


        function ocultarEmail(email) {
            const [usuario, dominio] = email.split('@');
            return usuario.slice(0, 2) + '**@' + dominio;
        }

        async function verificar(email, onOk, onCancel) {
            const m = modal(`
        <h2 class="t">Código de verificación</h2>
        <div class="verificacion-info" id="inf">
            Enviando código de verificación...
        </div>
      <div class="err" id="er" aria-live="polite"></div>
        <button class="btn" id="no">Cancelar</button>
    `, 'sem sem2');

            q(m, '#no').onclick = () => {
                m.close();
                if (onCancel) onCancel();
            };

            try {
                const code = await API.newCode();
                await enviarCodigo(email, code);

                if (!m.isConnected) return;

                m.close();
                pasoCodigo(code, email, true, onOk, onCancel);

            } catch (error) {
                if (!m.isConnected) return;

                q(m, '#inf').textContent =
                    'No se pudo enviar el código de verificación.';
                q(m, '#er').textContent = error.message;

                const reintentar = document.createElement('button');
                reintentar.className = 'btn';
                reintentar.textContent = 'Reintentar';

                reintentar.onclick = () => {
                    m.close();
                    verificar(email, onOk, onCancel);
                };

                q(m, '.box').insertBefore(reintentar, q(m, '#no'));
            }
        }

        function pasoCodigo(code, email, enviado, onOk, onCancel) {
            const m = modal(`<h2 class="t">Código de verificación</h2>
    <div class="peq" id="inf"></div>
    <label>Escribí el código de ${code.length} caracteres:</label>
    <input type="text" id="cd" maxlength="20"
           autocomplete="one-time-code" autocapitalize="characters"
           spellcheck="false">
  <div class="peq" id="timer" aria-live="polite" style="margin-top:8px;text-align:center;"></div>
   <div class="err" id="er" aria-live="polite"></div>
    <button class="btn" id="ok">Verificar</button><button class="btn" id="no">Cancelar</button>`, 'sem sem2');

            q(m, '#inf').textContent =
                `Te enviamos un código de verificación a ${ocultarEmail(email)}. Si no lo ves, revisá la carpeta de spam.`;

            const MAX = 3;
            let intentos = 0;

            // ---- Temporizador de 5 minutos ----
            const DURACION = 5 * 60 * 1000;      // 5 min
            const inicio = Date.now();
            let expirado = false;
            const timerEl = q(m, '#timer');

            const actualizarTimer = () => {
                if (expirado) return;
                const restante = DURACION - (Date.now() - inicio);

                if (restante <= 0) {
                    expirado = true;
                    clearInterval(timerId);
                    API.useCode(code).catch(() => { });   // invalida el código
                    m.close();
                    alert('El tiempo para introducir el código expiró. Pedí uno nuevo.');
                    if (onCancel) onCancel();
                    return;
                }

                const seg = Math.floor(restante / 1000);
                const min = Math.floor(seg / 60);
                const s = seg % 60;
                timerEl.textContent =
                    `Tiempo restante: ${min}:${String(s).padStart(2, '0')}`;
            };

            const timerId = setInterval(actualizarTimer, 1000);
            actualizarTimer();

            const cerrar = () => {
                clearInterval(timerId);
                m.close();
            };

            q(m, '#no').onclick = () => {
                cerrar();
                if (onCancel) onCancel();
            };

            q(m, '#ok').onclick = async () => {
                if (expirado) return;

                const v = q(m, '#cd').value.trim().replace(/\s+/g, '').toUpperCase();

                // ---- Longitud incorrecta: ahora SÍ cuenta como intento ----
                if (v.length !== code.length) {
                    if (++intentos >= MAX) {
                        clearInterval(timerId);
                        await API.useCode(code);
                        m.close();
                        alert('Demasiados intentos fallidos. Pedí un código nuevo.');
                        return;
                    }
                    q(m, '#er').textContent =
                        `El código tiene ${code.length} caracteres y escribiste ${v.length}. Te quedan ${MAX - intentos} intentos.`;
                    return;
                }

                // ---- Código correcto ----
                if (iguales(v, code) && await API.useCode(code)) {
                    clearInterval(timerId);
                    m.close();
                    onOk();
                    return;
                }

                // ---- Código incorrecto ----
                if (++intentos >= MAX) {
                    clearInterval(timerId);
                    await API.useCode(code);
                    m.close();
                    alert('Demasiados intentos fallidos. Pedí un código nuevo.');
                    return;
                }

                q(m, '#er').textContent =
                    `Código incorrecto. Te quedan ${MAX - intentos} intentos.`;
            };
        }

        /* ---------- Pantallas ---------- */
        function iniciarSesionUI(k) {
            API.crearSesion(k);
            LS.set('ps_seen', 1);

            const usuario = API.users()[k];

            if (usuario && usuario.firebaseUid) {
                const firebase = firebaseAuth();

                firebase.getDoc(
                    firebase.doc(firebase.db, 'users', usuario.firebaseUid)
                ).then(snapshot => {
                    if (snapshot.exists()) {
                        const datos = snapshot.data();

                        const users = API.users();

                        users[k] = {
                            ...users[k],
                            ...datos,
                            firebaseUid: usuario.firebaseUid
                        };

                        LS.set('ps_users', users);
                    }

                    document.querySelectorAll('.ov').forEach(o => o.remove());
                    renderCuenta();
                    if (window.PichisoftCookies) window.PichisoftCookies.mostrarSiCorresponde();

                }).catch(error => {
                    console.error('Error cargando perfil desde Firestore:', error);

                    document.querySelectorAll('.ov').forEach(o => o.remove());
                    renderCuenta();
                    if (window.PichisoftCookies) window.PichisoftCookies.mostrarSiCorresponde();
                });

            } else {
                document.querySelectorAll('.ov').forEach(o => o.remove());
                renderCuenta();
                if (window.PichisoftCookies) window.PichisoftCookies.mostrarSiCorresponde();
            }
        }

        function pantallaBienvenida() {
            const m = modal(`<h1 class="t">Regístrate en Pichisoft*</h1>
    <div class="peq">*No es obligatorio crearse una cuenta en Pichisoft, pero, si lo hace, va a tener los siguientes beneficios:<br><br>
    <b>·Podrías conservar los datos de tus aplicaciones (por ejemplo, una nota de PichonDocs) y poder tenerlo en cualquier dispositivo en el que hayas iniciado sesión. De lo contrario, seguirá usando LocalStorage y tus datos se guardarán solo en el propio dispositivo.<br>
    ·Podrías usar funciones avanzadas para distintas aplicaciones, que sin tener una cuenta de Pichisoft tendrías funciones normales.<br>
    ·Evitarías tener anuncios en nuestras apps.<br>
    ·Podrías tener funciones avanzadas para los PichiCoins.<br>
    ·Crearse una cuenta de Pichisoft es totalmente gratuito, y además usarías automáticamente la misma cuenta para cada una de nuestras aplicaciones.</b></div>
    <div style="margin-top:22px">
    <button class="opt" id="reg">Crearse una cuenta de Pichisoft</button>
    <button class="opt" id="log">Iniciar sesión en mi cuenta de Pichisoft</button>
    <button class="opt" id="sin">Usar Pichisoft sin ninguna cuenta</button></div>`);
            q(m, '#reg').onclick = () => { m.close(); pantallaRegistro(); };
            q(m, '#log').onclick = () => { m.close(); pantallaLogin(); };
            q(m, '#sin').onclick = () => {
                LS.set('ps_seen', 1);
                m.close();
                renderCuenta();
                if (window.PichisoftCookies) window.PichisoftCookies.mostrarSiCorresponde();
            };
        }

        function pantallaRegistro() {
            let foto = '';
            const m = modal(`<h2 class="t">Crearse una cuenta de Pichisoft</h2>
            <label>Nombre de usuario (obligatorio):</label><input type="text" id="u" autocomplete="username" maxlength="20">
<label>Email (obligatorio):</label><input type="email" id="email" autocomplete="email">
<label>Contraseña (obligatorio, mínimo 8 caracteres):</label><input type="password" id="p" autocomplete="new-password">
    <label>Repetir contraseña:</label><input type="password" id="p2" autocomplete="new-password">
    <div class="peq" style="margin-top:8px">Si la olvidás, podés restablecerla pidiendo un código por email al equipo Pichisoft.</div>
    <label>Foto de perfil (opcional):</label>
    <div class="c"><button class="circ" id="ph">+</button></div>
   <div class="err" id="er" aria-live="polite"></div>
    <button class="btn" id="ok">Crear cuenta</button><button class="btn" id="vol">Volver</button>`);
            q(m, '#ph').onclick = () => elegirFoto(f => {
                foto = f; const i = document.createElement('img'); i.src = f; q(m, '#ph').textContent = ''; q(m, '#ph').appendChild(i);
            });
            q(m, '#vol').onclick = () => { m.close(); pantallaBienvenida(); };
            q(m, '#ok').onclick = async () => {
                const u = q(m, '#u').value.trim();
                const email = q(m, '#email').value.trim();
                const p = q(m, '#p').value;
                if (!u || !email || !p) {
                    q(m, '#er').textContent = 'Completá nombre de usuario, email y contraseña.';
                    return;
                }
                if (p !== q(m, '#p2').value) { q(m, '#er').textContent = 'Las contraseñas no coinciden.'; return; }
                try {
                    await API.register(u, email, p, foto);
                    const fb = firebaseAuth();
                    await fb.signOut(fb.auth);
                    m.close();
                    alert('Cuenta creada. Te enviamos un link a tu email: abrilo para verificarlo y después iniciá sesión.');
                    pantallaLogin();
                } catch (e) {
                    q(m, '#er').textContent = traducirError(e);
                }
            };
        }

        function pantallaLogin() {
            const m = modal(`<h2 class="t">Iniciar sesión en mi cuenta de Pichisoft</h2>
    <label>Email (obligatorio):</label><input type="email" id="email" autocomplete="email">
    <label>Contraseña:</label><input type="password" id="p" autocomplete="current-password">
 <div class="err" id="er" aria-live="polite"></div>
    <button class="btn" id="ok">Continuar</button><button class="btn" id="vol">Volver</button><br>
    <span class="lnk" id="olv">Olvidé mi contraseña</span>`);
            q(m, '#vol').onclick = () => { m.close(); pantallaBienvenida(); };
            q(m, '#olv').onclick = () => { m.close(); pantallaReset(); };
            q(m, '#ok').onclick = async e => {
                e.target.disabled = true; q(m, '#er').textContent = '';
                try {
                    const email = q(m, '#email').value.trim();
                    const p = q(m, '#p').value;

                    const firebase = firebaseAuth();

                    await firebase.signInWithEmailAndPassword(firebase.auth, email, p);

                    const u = firebase.auth.currentUser;
                    await u.reload();
                    await u.getIdToken(true);
                    if (!u.emailVerified) {
                        try { await firebase.sendEmailVerification(u); } catch (e) { }
                        await firebase.signOut(firebase.auth);
                        throw new Error('Tenés que verificar tu email. Te enviamos un link: abrilo y después iniciá sesión.');
                    }

                    const usuario = firebase.auth.currentUser;
                    const perfilSnap = await firebase.getDoc(
                        firebase.doc(firebase.db, 'users', usuario.uid)
                    );

                    if (!perfilSnap.exists()) {
                        throw new Error('No se encontró el perfil en Firestore.');
                    }

                    const perfil = perfilSnap.data();
                    const k = perfil.username.toLowerCase();

                    const users = API.users();

                    users[k] = {
                        ...(users[k] || {}),
                        name: perfil.username,
                        email: usuario.email,
                        photo: perfil.photo || '',
                        data: { ...(users[k]?.data || {}), ...(perfil.data || {}) },
                        firebaseUid: usuario.uid
                    };

                    LS.set('ps_users', users);

                    verificar(usuario.email, () => iniciarSesionUI(k), async () => {
                        const fb = firebaseAuth();
                        try { await fb.signOut(fb.auth); } catch (e) { }
                        q(m, '#er').textContent = 'Verificación cancelada. Volvé a intentarlo.';
                        e.target.disabled = false;
                    });
                } catch (x) {
                    q(m, '#er').textContent = traducirError(x);
                }
                e.target.disabled = false;
            };
        }

        /* ---------- Restablecer contraseña (código enviado a mano por el equipo) ---------- */
        const MAIL = 'contacto@pichisoft.cc';
        const MSG = 'Hola, Pichisoft. Solicito por favor el código de verificación para restablecer mi contraseña de Pichisoft.';
        const ASUNTO = 'Restablecer contraseña de Pichisoft';

        function pantallaReset() {
            const m = modal(`<h2 class="t">Restablecer contraseña</h2>
        <div class="peq">Ingresá tu email y te enviaremos un link de Firebase para restablecer tu contraseña.</div>
        <label>Email:</label><input type="email" id="email" autocomplete="email">
     <div class="err" id="er" aria-live="polite"></div>
        <button class="btn" id="ok">Enviar email</button><button class="btn" id="vol">Volver</button>`);
            q(m, '#vol').onclick = () => { m.close(); pantallaLogin(); };
            q(m, '#ok').onclick = async e => {
                const email = q(m, '#email').value.trim();
                if (!email) { q(m, '#er').textContent = 'Ingresá tu email.'; return; }
                e.target.disabled = true;
                try {
                    const firebase = firebaseAuth();
                    await firebase.sendPasswordResetEmail(firebase.auth, email);
                    m.close();
                    alert('Si el email está registrado, te va a llegar un mensaje de Firebase con instrucciones para restablecer tu contraseña. Revisá tu bandeja de entrada y la carpeta de spam.');
                    pantallaLogin();
                } catch (x) {
                    q(m, '#er').textContent = traducirError(x);
                    e.target.disabled = false;
                }
            };
        }


        /* ---------- Cabecera (arriba a la derecha) ---------- */
        function editarPerfil() {
            const k = sesionK();
            const usuario = k ? API.users()[k] : null;

            if (!usuario) return;

            const m = modal(`
        <h2 class="t">Editar perfil</h2>

        <label>Nombre de usuario:</label>
        <input
            type="text"
            id="ep-usuario"
            maxlength="20"
            autocomplete="username"
            value="${usuario.name.replace(/"/g, '&quot;')}"
        >

        <label>Email:</label>
        <input
            type="email"
            id="ep-email"
            autocomplete="email"
            value="${usuario.email.replace(/"/g, '&quot;')}"
        >
<div class="perfil-seccion">

    <button class="perfil-password-toggle" id="ep-toggle-foto">
        <span>Foto de perfil</span>
        <span class="perfil-password-flecha" id="ep-flecha-foto">→</span>
    </button>

    <div class="perfil-password-panel" id="ep-foto-panel">

        <div class="c">
            <button class="circ" id="ep-foto-btn" type="button">+</button>
        </div>

        <div class="peq" style="margin-top:8px;text-align:center">
            Tocá el círculo para cambiar, editar o quitar tu foto.
        </div>

    </div>

</div>
        <div class="perfil-seccion">

            <button class="perfil-password-toggle" id="ep-toggle-pass">
                <span>Contraseña</span>
                <span class="perfil-password-flecha" id="ep-flecha">→</span>
            </button>

            <div class="perfil-password-panel" id="ep-password-panel">

                <label>Contraseña actual:</label>
                <input
                    type="password"
                    id="ep-pass-actual"
                    autocomplete="current-password"
                >

                <label>Contraseña nueva:</label>
                <input
                    type="password"
                    id="ep-pass-nueva"
                    autocomplete="new-password"
                >

                <label>Repetir contraseña:</label>
                <input
                    type="password"
                    id="ep-pass-repetir"
                    autocomplete="new-password"
                >

                <div class="peq" style="margin-top:8px">
                    La contraseña debe tener al menos 8 caracteres.
                </div>

            </div>

        </div>

       <div class="err" id="ep-error" aria-live="polite"></div>

        <button class="btn" id="ep-guardar">Guardar</button>
        <button class="btn" id="ep-cancelar">Cancelar</button>
    `, 'sem');

            let passwordAbierta = false;

            q(m, '#ep-toggle-pass').onclick = () => {

                passwordAbierta = !passwordAbierta;

                const panel = q(m, '#ep-password-panel');
                const flecha = q(m, '#ep-flecha');

                if (passwordAbierta) {
                    panel.classList.add('abierto');
                    flecha.textContent = '↓';
                } else {
                    panel.classList.remove('abierto');
                    flecha.textContent = '→';
                }
            };

            q(m, '#ep-cancelar').onclick = () => {
                m.close();
            };
            let fotoAbierta = false;

            q(m, '#ep-toggle-foto').onclick = () => {
                fotoAbierta = !fotoAbierta;
                const panel = q(m, '#ep-foto-panel');
                const flecha = q(m, '#ep-flecha-foto');
                if (fotoAbierta) {
                    panel.classList.add('abierto');
                    flecha.textContent = '↓';
                } else {
                    panel.classList.remove('abierto');
                    flecha.textContent = '→';
                }
            };

            const fotoBtn = q(m, '#ep-foto-btn');
            const mostrarFoto = () => {
                const u = API.users()[sesionK()];
                fotoBtn.innerHTML = '';
                if (u && okFoto(u.photo)) {
                    const i = document.createElement('img');
                    i.src = u.photo;
                    fotoBtn.appendChild(i);
                } else {
                    fotoBtn.textContent = '+';
                }
            };
            mostrarFoto();

            fotoBtn.onclick = () => {
                const actual = API.users()[sesionK()]?.photo || '';
                elegirFoto(f => {
                    API.setPhoto(sesionK(), f);
                    mostrarFoto();
                    renderCuenta();
                    if (f !== actual) window.PichiCoins && window.PichiCoins.evento('perfil');
                }, 'Cambiar foto de perfil', actual);
            };
            q(m, '#ep-guardar').onclick = async e => {

                const boton = e.target;
                const error = q(m, '#ep-error');

                error.textContent = '';

                const nuevoNombre = q(m, '#ep-usuario').value.trim();
                const nuevoEmail = q(m, '#ep-email').value.trim();

                const passActual = q(m, '#ep-pass-actual').value;
                const passNueva = q(m, '#ep-pass-nueva').value;
                const passRepetida = q(m, '#ep-pass-repetir').value;

                if (!nuevoNombre || !nuevoEmail) {
                    error.textContent = 'Completá el nombre de usuario y el email.';
                    return;
                }

                const cambioEmail = nuevoEmail.toLowerCase() !== usuario.email.toLowerCase();

                if (passNueva || passRepetida) {
                    if (!passNueva) { error.textContent = 'Ingresá una contraseña nueva.'; return; }
                    if (passNueva !== passRepetida) { error.textContent = 'Las contraseñas no coinciden.'; return; }
                    if (passNueva.length < 8) { error.textContent = 'La contraseña debe tener al menos 8 caracteres.'; return; }
                }

                if ((cambioEmail || passNueva) && !passActual) {
                    error.textContent = 'Ingresá tu contraseña actual (en la sección "Contraseña") para cambiar el email o la contraseña.';
                    if (!passwordAbierta) q(m, '#ep-toggle-pass').click();
                    return;
                }

                boton.disabled = true;

                const guardar = async () => {
                    try {
                        await API.guardarPerfil(k, nuevoNombre, nuevoEmail, passNueva, passActual);
                        m.close();
                        renderCuenta();
                        if (nuevoNombre !== usuario.name || cambioEmail || passNueva) window.PichiCoins && window.PichiCoins.evento('perfil');
                        alert(cambioEmail
                            ? 'Perfil actualizado. Te enviamos un link al email nuevo: abrilo para verificar y poder usar todas las funciones.'
                            : 'Perfil actualizado correctamente.');
                    } catch (x) {
                        error.textContent = traducirError(x);
                        boton.disabled = false;
                    }
                };

                if (cambioEmail) {
                    verificar(nuevoEmail, guardar, () => { boton.disabled = false; });
                } else {
                    guardar();
                }
            };
        }
        function confirmarCerrarSesion() {
            const m = modal(`
        <h2 class="t">Cerrar sesión</h2>

        <div class="confirmacion-texto">
            ¿Estás seguro de que querés cerrar tu sesión de Pichisoft?
        </div>

        <button class="confirmacion-opcion confirmacion-no" id="cancelar">
            No cerrar sesión
        </button>

        <button class="confirmacion-opcion confirmacion-si" id="confirmar">
            Cerrar sesión
        </button>
    `, 'sem sem2');

            q(m, '#cancelar').onclick = () => {
                m.close();
            };

            q(m, '#confirmar').onclick = () => {
                m.close();

                API.cerrarSesion();
                renderCuenta();
            };
        }
        function renderCuenta() {
            const box = document.getElementById('cuenta'), u = Pichisoft.user;
            box.innerHTML = '';
            if (!u) {
                const b = document.createElement('button');
                b.className = 'btn'; b.style.margin = 0; b.textContent = 'Ingresar';
                b.setAttribute('data-sin-anuncio', '');
                b.onclick = pantallaBienvenida; box.appendChild(b); Pichisoft._emitAuth(); return;
            }
            const t = document.createElement('div');
            t.style.textAlign = 'right';

            const n = document.createElement('div');
            n.className = 'nom';
            n.textContent = u.name;

            const acciones = document.createElement('div');
            acciones.className = 'cuenta-acciones';

            const editar = document.createElement('button');
            editar.className = 'cuenta-accion';
            editar.textContent = 'Editar perfil';
            editar.onclick = editarPerfil;

            const s = document.createElement('button');
            s.className = 'cuenta-accion';
            s.textContent = 'Cerrar sesión';
            s.onclick = confirmarCerrarSesion;

            acciones.append(editar, s);
            t.append(n, acciones);
            const w = document.createElement('div'); w.className = 'avwrap';
            const a = document.createElement('div'); a.className = 'av';
            if (okFoto(u.photo)) { const i = document.createElement('img'); i.src = u.photo; a.appendChild(i); }
            else a.textContent = u.name[0].toUpperCase();
            w.append(a);
            box.append(t, w);
            Pichisoft._emitAuth();
        }

        /* ============== Inicio ============*/
        renderCuenta();
        if (!Pichisoft.user && !LS.get('ps_seen', 0)) {
            // Primera visita: primero el tutorial y, al terminar, la pantalla de bienvenida
            if (!LS.get('ps_onb', 0)) psOnboarding(pantallaBienvenida);
            else pantallaBienvenida();
        }
        window.addEventListener('load', () => {
            if (window.PichisoftCookies) window.PichisoftCookies.mostrarSiCorresponde();
        });
    </script>
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
        import {
            getAuth,
            createUserWithEmailAndPassword,
            signInWithEmailAndPassword,
            signOut,
            onAuthStateChanged,
            updateEmail,
            updatePassword,
            reauthenticateWithCredential,
            EmailAuthProvider,
            sendEmailVerification,
            sendPasswordResetEmail,
            deleteUser
        } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
        import {
            getFirestore,
            doc,
            setDoc,
            getDoc,
            collection,
            addDoc,
            deleteDoc,
            updateDoc,
            getDocs,
            query,
            where,
            orderBy,
            limit,
            getCountFromServer
        } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
        const firebaseConfig = {
            apiKey: "AIzaSyCf_P8qp9nBUnsVe3qsTAtZJjZHOktKf-8",
            authDomain: "pichisoft.firebaseapp.com",
            projectId: "pichisoft",
            storageBucket: "pichisoft.firebasestorage.app",
            messagingSenderId: "690032082295",
            appId: "1:690032082295:web:b7f0e8cb8fcceb26e9b572",
            measurementId: "G-K7HRKR8BJ1"

        };

        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);
        const db = getFirestore(app);

        window.PichisoftFirebase = {
            auth,
            db,
            createUserWithEmailAndPassword,
            signInWithEmailAndPassword,
            signOut,
            onAuthStateChanged,
            updateEmail,
            updatePassword,
            reauthenticateWithCredential,
            EmailAuthProvider,
            sendEmailVerification,
            sendPasswordResetEmail,
            deleteUser,
            doc,
            setDoc,
            getDoc,
            collection,
            addDoc,
            deleteDoc,
            updateDoc,
            getDocs,
            query,
            where,
            orderBy,
            limit,
            getCountFromServer,
            app
        };
    </script>
    <script type="module">
        import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app-check.js";

        const checkFirebase = setInterval(() => {
            if (window.PichisoftFirebase && window.PichisoftFirebase.app) {
                clearInterval(checkFirebase);

                initializeAppCheck(window.PichisoftFirebase.app, {
                    provider: new ReCaptchaEnterpriseProvider('6LfrFRouAAAAAMRBX9ZCD88NSFlGb-wdHKMdoCaS'),
                    isTokenAutoRefreshEnabled: true
                });
            }
        }, 100);
    </script>

    <style>
        /* ===== Botón "?" ===== */
        .ps-ay {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex: none;
            width: 22px;
            height: 22px;
            padding: 0;
            margin-left: 8px;
            vertical-align: middle;
            border-radius: 50%;
            border: 1.5px solid var(--gold, #d4af37);
            background: color-mix(in srgb, var(--gold, #d4af37) 12%, transparent);
            color: var(--gold2, #f1d98a);
            font: bold 13px/1 "Times New Roman", Times, serif;
            cursor: pointer;
            user-select: none;
            transition: background .15s, color .15s, box-shadow .15s;
        }

        .ps-ay::before {
            content: "?";
        }

        /* Cartelito "Ayuda" */
        .ps-ay::after {
            content: "Ayuda";
            position: absolute;
            top: calc(100% + 6px);
            right: 0;
            padding: 4px 8px;
            background: #111;
            color: var(--gold2, #f1d98a);
            border: 1px solid var(--gold, #d4af37);
            border-radius: 6px;
            font: bold 11px Verdana, sans-serif;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transition: opacity .15s;
            z-index: 80;
        }

        .ps-ay:hover,
        .ps-ay:focus-visible {
            background: var(--gold, #d4af37);
            color: var(--on-gold, #111);
            box-shadow: 0 0 10px color-mix(in srgb, var(--gold, #d4af37) 60%, transparent);
            z-index: 5;
        }

        .ps-ay:hover::after,
        .ps-ay:focus-visible::after {
            opacity: 1;
        }

        /* En la grilla: esquina superior derecha */
        .app .ps-ay-card {
            position: absolute;
            top: 6px;
            right: 6px;
            margin: 0;
            z-index: 3;
        }

        /* En la vista premium en lista: en la fila */
        body.vista-lista .app .ps-ay-card {
            position: relative;
            top: auto;
            right: auto;
        }

        @media (max-width: 600px) {
            body:not(.vista-lista) .app .ps-ay-card {
                top: 3px;
                right: 3px;
                width: 17px;
                height: 17px;
                font-size: 11px;
            }
        }

        /* ===== Panel de ayuda ===== */
        .ps-ay-ov {
            position: fixed;
            inset: 0;
            z-index: 100002;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            box-sizing: border-box;
            background: rgba(0, 0, 0, .8);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        }

        .ps-ay-card-panel {
            position: relative;
            width: min(520px, 100%);
            max-height: 85vh;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 26px 24px;
            background: linear-gradient(180deg, #161616, #0a0a0a);
            border: 2px solid var(--gold, #d4af37);
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, .9),
                0 0 30px color-mix(in srgb, var(--gold, #d4af37) 25%, transparent);
        }

        .ps-ay-card-panel h2 {
            margin: 0 0 16px;
            padding: 0 42px 12px 0;
            font: bold 1.7rem "Times New Roman", Times, serif;
            color: var(--gold2, #f1d98a);
            border-bottom: 1px solid color-mix(in srgb, var(--gold, #d4af37) 40%, transparent);
        }

        .ps-ay-texto {
            color: #fff;
            font: normal .9rem/1.65 Verdana, sans-serif;
            /* "bold" si lo querés en negrita */
            white-space: pre-line;
        }

        /* Botón cerrar, dibujado con CSS */
        .ps-ay-x {
            position: absolute;
            top: 20px;
            right: 18px;
            width: 30px;
            height: 30px;
            padding: 0;
            border-radius: 50%;
            border: 1.5px solid var(--gold, #d4af37);
            background: transparent;
            color: var(--gold2, #f1d98a);
            cursor: pointer;
        }

        .ps-ay-x::before,
        .ps-ay-x::after {
            content: "";
            position: absolute;
            left: 50%;
            top: 50%;
            width: 12px;
            height: 2px;
            margin: -1px 0 0 -6px;
            background: currentColor;
            transform: rotate(45deg);
        }

        .ps-ay-x::after {
            transform: rotate(-45deg);
        }

        .ps-ay-x:hover {
            background: var(--gold, #d4af37);
            color: var(--on-gold, #111);
        }

        body:has(.ps-ay-ov) #pichisoft-topbar {
            visibility: hidden;
        }

        /* Tema claro */
        body.psc-claro .ps-ay,
        body.psc-claro .ps-ay-card-panel {
            background: #fff;
        }

        body.psc-claro .ps-ay:hover {
            background: var(--gold);
            color: #fff;
        }

        body.psc-claro .ps-ay::after {
            background: #fff;
        }

        body.psc-claro .ps-ay-texto {
            color: #111;
        }
    </style>

    <script>
        (function () {
            /* ===== ESCRIBÍ ACÁ TUS TEXTOS (entre las comillas invertidas) ===== */
            const AYUDAS = {
                PichonAlarm: `Alarmas, cronómetro y temporizador. Creá alarmas con tono y repetición por días, usá el cronómetro con vueltas y el temporizador con cuenta regresiva. Podés posponer alarmas y activar notificaciones. Siguen funcionando al recargar, pero si cerrás la pestaña por completo solo suenan al volver a abrir la app.`,
                PichonBirthday: `Editor de regalos digitales interactivos. Agregá texto, imágenes, videos, audio, chips (caja/torta) y efectos. Guardá como borrador o publicá el regalo para compartir el link.`,
                PichonCalc: `Calculadora con vista previa del resultado en tiempo real. Podés copiar el resultado con el botón de la pantalla. Soporta paréntesis y las operaciones básicas.`,
                PichonCalendar: `Calendario con vistas de años, meses y días. Agregá eventos (nombre + descripción) tocando un día o desde la sección Eventos. Los días con eventos se marcan con un punto. También podés cambiar el fondo.`,
                PichonChess: `Ajedrez local (vs CPU o entrenamiento) y online. Incluye partidas privadas, torneos (Swiss y Arena), chat, espectadores y personalización de piezas/tablero.`,
                PichonCode: `Editor de código en el navegador. Creá proyectos con varios archivos, ejecutá HTML/JS/CSS o Python, usá Go Live y exportá en ZIP.`,
                PichonDestiny: `Tocá cualquier parte de la pantalla para obtener una respuesta al azar. Ideal para preguntas de sí/no o decisiones rápidas.`,
                PichonDocs: `Notas con formato (fuente, tamaño, negrita, cursiva, subrayado y color). Búsqueda global y dentro de la nota, deshacer/rehacer, importar y exportar TXT.`,
                PichonFood: `Comunidad de recetas. Publicá con ingredientes, pasos y foto; calificá, comentá y compartí. Hay desafío diario, puntos y perfiles.`,
                PichonList: `Organizá listas dentro de temas (o sueltas). Cada lista admite ítems marcables y fotos adjuntas. Todo se guarda en el dispositivo.`,
                PichMan: `Juego de sigilo y acción. Eliminá al objetivo, recolectá 8 documentos, tomá la bandera y rescatá al Pichón en 10 minutos. Caminá con WASD (sigiloso), corré con Shift, usá cuchillo, piedras, granadas, minas, auto RC y más. Comprá equipo en la PichShop.`,
                PichonMorse: `Tres modos: tocá el botón (o la barra espaciadora) para transmitir y decodificar; escribí texto y reproducilo en morse; o pegá morse y convertílo a texto. Velocidad y frecuencia ajustables.`,
                PichonOlympus: `Esta app todavía no está disponible. Tratará sobre Mitología griega. Como nos estamos concentrando en agregar más funciones para Pichisoft y PichonApps, no nos estamos enfoncando demasiado en crear más aplicaciones, por lo tanto, lo más probable es que PichonOlympus esté disponible para 2027, ya que además, es una app que será bastante avanzada porque tendremos que recopilar información sobre libros de Mitología Griega.`,
                PichonOpinion: `Reseñas de películas, series, libros, juegos y más. Calificá con estrellas, comentá, respondé y dale like. Requiere cuenta de Pichisoft verificada para participar.`,
                PichonPaint: `Lienzo para dibujar con pincel, goma, formas, relleno, texto y cuentagotas. Zoom, deshacer/rehacer, importar imagen y guardar dibujos (en el dispositivo o en tu cuenta).`,
                PichonPass: `Gestor de contraseñas cifrado de extremo a extremo (AES-256).
Classic: para usar sin cuenta de Pichisoft; datos solo en este dispositivo.
Premium (con cuenta): misma protección + interfaz mejorada, carpetas, favoritos, tipos de registro (login, tarjeta, identidad, nota), generador de frases y más opciones de exportación/importación.
La contraseña maestra no se puede recuperar: si la olvidás, se pierden los datos.`,
                PichonPush: `Juego 1v1 en tiempo real: tocá la pantalla o apretá espacio lo más rápido posible para empujar la bola al lado del rival. Primero en 5 puntos gana. Partidas públicas o privadas por link.`,
                PichonRandom: `Generador al azar: números (con cifras y par/impar), dado visual o letras (vocales/consonantes).`,
                PichonSnake: `Snake clásico (solo o 1v1). En 1v1 podés disparar. Controles por teclado o pantalla táctil. Ajustes de dificultad, cuenta regresiva y emblema de la serpiente.`,
                PichonTraffic: `Esquivá el tráfico. Movete con ← → o A/D, dispará con Espacio. Cada 5 autos que esquivás ganás +1 bala. Superá tu récord.`,
                PichonWatch: `Reloj analógico en una habitación 3D. Tocá “Editar” para arrastrar las agujas y fijar la hora. Tocá objetos de la habitación para acercarte.`,
                PichonWeather: `Clima por ciudad o ubicación actual. Pronóstico por hora y por día, métricas (viento, UV, calidad del aire, etc.), favoritos y cambio °C/°F. Fondo animado según el tiempo.`
            };

            /* En la grilla figura como "PichonMan" */
            const real = n => n === 'PichonMan' ? 'PichMan' : n;

            function abrir(nombre, origen) {
                const o = document.createElement('div');
                o.className = 'ps-ay-ov';
                o.innerHTML = '<div class="ps-ay-card-panel" role="dialog" aria-modal="true">' +
                    '<button type="button" class="ps-ay-x" aria-label="Cerrar"></button>' +
                    '<h2></h2><div class="ps-ay-texto"></div></div>';
                o.querySelector('h2').textContent = 'Ayuda para ' + nombre;
                o.querySelector('.ps-ay-texto').innerHTML = AYUDAS[nombre] || '';

                const esc = e => {
                    if (e.key === 'Escape') { e.stopImmediatePropagation(); cerrar(); }
                };
                const cerrar = () => {
                    document.removeEventListener('keydown', esc, true);
                    o.remove();
                    origen.focus({ preventScroll: true });
                };
                document.addEventListener('keydown', esc, true);
                o.onclick = e => { if (e.target === o) cerrar(); };
                o.querySelector('.ps-ay-x').onclick = cerrar;
                document.body.appendChild(o);
                o.querySelector('.ps-ay-x').focus();
            }

            window.psBotonAyuda = function (n, clase) {
                const nombre = real(n);
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'ps-ay ' + (clase || '');
                b.setAttribute('aria-label', 'Ayuda para ' + nombre);
                b.onclick = e => {
                    e.preventDefault();
                    e.stopPropagation();
                    abrir(nombre, b);
                };
                return b;
            };

            /* Vista clásica (la de usuarios sin cuenta) */
            document.querySelectorAll('body > ul > li').forEach(li => {
                const a = li.querySelector('a');
                if (a) a.after(psBotonAyuda(a.textContent.trim()));
            });
        })();
    </script>

    <script src="pichisoft-premium.js?v=01102026"></script>

    <script type="module" src="pichisoft-community.js?v=01102026"></script>
    <script type="module" src="pichisoft-messages.js?v=01102026"></script>
    <script src="pichisoft-carteles.js?v=01102026"></script>
    <script src="pichisoft-idiomas.js?v=01102026"></script>
    <script type="module" src="pichisoft-coins.js?v=01102026"></script>
    <!-- ============================================================ -->
    <!-- PIE DE PÁGINA Y MODALES INFORMATIVOS (ESTILO PREMIUM)        -->
    <!-- ============================================================ -->
    <style>
        /* --- Barra de navegación que envuelve a los botones perfectamente --- */
        .pf-footer {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            /* Permite bajar a la siguiente línea si la pantalla es chica */
            gap: 35px;
            /* Separación perfecta entre botones */
            width: max-content;
            /* La caja se ajusta justo al tamaño de los 4 botones */
            max-width: calc(100% - 40px);
            /* Evita que se salga de la pantalla en celulares */
            margin: 60px auto 80px auto;
            padding: 20px 40px;
            background: linear-gradient(180deg, #161616, #0a0a0a);
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 16px;
            box-shadow: inset 0 0 25px rgba(0, 0, 0, 0.6), 0 10px 30px rgba(0, 0, 0, 0.4);
            box-sizing: border-box;
            user-select: none;
            -webkit-user-select: none;
        }

        /* --- Opciones (sin fondos blancos, elegantes) --- */
        .pf-btn {
            background: transparent;
            color: #b38b27;
            /* Dorado apagado */
            border: none;
            padding: 5px 0;
            font-family: "Times New Roman", Times, serif;
            font-size: 1.15rem;
            font-weight: bold;
            letter-spacing: 0.5px;
            cursor: pointer;
            position: relative;
            transition: all 0.3s ease;
            text-transform: uppercase;
            white-space: nowrap;
            /* Evita que el texto se rompa en dos líneas */
            text-align: center;
            user-select: none;
            -webkit-user-select: none;
        }

        /* Línea inferior animada */
        .pf-btn::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: 0;
            left: 50%;
            background-color: #f1d98a;
            transition: all 0.3s ease;
            transform: translateX(-50%);
            box-shadow: 0 0 8px #f1d98a;
        }

        /* Hover Premium: Forzamos que NO haya fondo blanco y que el texto brille */
        .pf-btn:hover {
            background-color: transparent !important;
            /* Anula el fondo de PichonApps */
            color: #ffffff !important;
            /* Blanco puro para máximo contraste */
            text-shadow: 0 0 12px rgba(241, 217, 138, 0.8);
        }

        .pf-btn:hover::after {
            width: 80%;
        }

        /* --- Modal --- */
        .pf-modal {
            position: fixed;
            inset: 0;
            z-index: 100000;
            background: rgba(0, 0, 0, 0.85);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            user-select: none;
            -webkit-user-select: none;
        }

        .pf-modal.open {
            opacity: 1;
            pointer-events: auto;
        }

        .pf-card {
            background: linear-gradient(180deg, #141414, #0a0a0a);
            border: 2px solid #d4af37;
            border-radius: 16px;
            width: 100%;
            max-width: 720px;
            max-height: 85vh;
            display: flex;
            flex-direction: column;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.9), 0 0 30px rgba(212, 175, 55, 0.15);
            transform: translateY(20px) scale(0.98);
            transition: transform 0.3s cubic-bezier(0.2, 0.9, 0.3, 1);
            user-select: none;
            -webkit-user-select: none;
        }

        .pf-modal.open .pf-card {
            transform: translateY(0) scale(1);
        }

        .pf-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px;
            border-bottom: 1px solid rgba(212, 175, 55, 0.3);
            background: rgba(212, 175, 55, 0.03);
            border-radius: 14px 14px 0 0;
        }

        .pf-header h2 {
            margin: 0;
            font-family: "Times New Roman", Times, serif;
            font-size: 1.8rem;
            color: #f1d98a;
            font-weight: bold;
            text-shadow: 0 0 10px rgba(241, 217, 138, 0.3);
        }

        .pf-close {
            background: transparent;
            border: 1.5px solid #d4af37;
            color: #d4af37;
            border-radius: 50%;
            width: 34px;
            height: 34px;
            font-size: 1.1rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            user-select: none;
            -webkit-user-select: none;
        }

        .pf-close:hover {
            background: #d4af37 !important;
            /* Forzamos el dorado */
            color: #111 !important;
            transform: rotate(90deg);
            box-shadow: 0 0 15px rgba(212, 175, 55, 0.6);
        }

        .pf-body {
            padding: 24px;
            overflow-y: auto;
            color: #d4d4d4;
            user-select: none;
            -webkit-user-select: none;
        }

        /* Scrollbar premium */
        .pf-body::-webkit-scrollbar {
            width: 8px;
        }

        .pf-body::-webkit-scrollbar-track {
            background: #0a0a0a;
        }

        .pf-body::-webkit-scrollbar-thumb {
            background: #b38b27;
            border-radius: 4px;
        }

        .pf-body::-webkit-scrollbar-thumb:hover {
            background: #d4af37;
        }

        /* Estilos de los textos (Sin blanco) */
        .pf-body h3 {
            font-family: "Times New Roman", Times, serif;
            font-size: 1.5rem;
            color: #f1d98a;
            font-weight: bold;
            margin: 28px 0 12px 0;
            border-bottom: 1px dashed rgba(212, 175, 55, 0.2);
            padding-bottom: 6px;
        }

        .pf-body h3:first-child {
            margin-top: 0;
        }

        .pf-body p {
            font-family: Arial, sans-serif;
            font-weight: bold;
            font-size: 1rem;
            color: #c9c9c9;
            line-height: 1.6;
            margin: 0 0 16px 0;
        }

        .pf-body p strong {
            color: #f1d98a;
        }

        /* Links dentro del texto: anulamos el fondo blanco global */
        .pf-body a {
            color: #d4af37;
            text-decoration: underline;
            transition: all 0.2s;
        }

        .pf-body a:hover {
            background-color: transparent !important;
            /* Evita que se vuelva blanco */
            color: #ffffff !important;
            /* Texto blanco puro */
            text-shadow: 0 0 8px rgba(212, 175, 55, 0.8);
            /* Halo dorado */
        }

        /* --- RESPONSIVE (En celulares pasa a columna) --- */
        @media (max-width: 750px) {
            .pf-footer {
                width: calc(100% - 40px);
                flex-direction: column;
                gap: 15px;
                padding: 20px;
            }

            .pf-btn {
                font-size: 1rem;
            }

            .pf-header h2 {
                font-size: 1.5rem;
            }

            .pf-card {
                max-height: 90vh;
            }
        }
    </style>
    <style>
        /* ===== Botón Compartir ===== */
        #pf-share-btn {
            position: absolute;
            top: 100px;
            right: 16px;
            z-index: 60;
            background-color: #2ecc71;
            color: #000;
            border: 1px solid #1f9d55;
            border-radius: 8px;
            padding: 7px 16px;
            font-family: "Times New Roman", Times, serif;
            font-weight: bold;
            font-size: .95rem;
            cursor: pointer;
            transition: background-color .2s, transform .15s;
        }

        #pf-share-btn:hover {
            background-color: #27ae60 !important;
            color: #000 !important;
            transform: scale(1.05);
        }

        /* ===== Cartel Compartir ===== */
        #pf-share-ov {
            position: fixed;
            inset: 0;
            z-index: 100001;
            background: rgba(0, 0, 0, .85);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 16px;
            box-sizing: border-box;
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
        }

        #pf-share-ov.open {
            display: flex;
        }

        #pf-share-box {
            width: 100%;
            max-width: 440px;
            background: linear-gradient(180deg, #141414, #0a0a0a);
            border: 2px solid #d4af37;
            border-radius: 16px;
            padding: 22px;
            box-sizing: border-box;
            color: whitesmoke;
            box-shadow: 0 20px 60px rgba(0, 0, 0, .9);
        }

        #pf-share-box h2 {
            margin: 0 0 12px;
            font-family: "Times New Roman", Times, serif;
            font-size: 1.7rem;
            color: #f1d98a;
            text-align: center;
        }

        .pf-share-row {
            display: flex;
            gap: 8px;
            align-items: stretch;
        }

        #pf-share-link {
            flex: 1;
            min-width: 0;
            background: #222;
            border: 1px solid #555;
            border-radius: 6px;
            padding: 9px;
            font-size: .85rem;
            color: #7fdcff;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            user-select: all;
            -webkit-user-select: all;
        }

        #pf-share-copy {
            background: #2ecc71;
            color: #000;
            border: 0;
            border-radius: 6px;
            padding: 0 14px;
            font-family: "Times New Roman", Times, serif;
            font-weight: bold;
            cursor: pointer;
        }

        #pf-share-copy:hover {
            background: #27ae60;
        }

        .pf-share-sub {
            margin: 18px 0 8px;
            font-size: .85rem;
            color: #bbb;
            text-align: center;
        }

        #pf-share-apps {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
        }

        #pf-share-apps a,
        #pf-share-native {
            display: block;
            padding: 10px 6px !important;
            background: #222;
            color: whitesmoke !important;
            border: 1px solid #555;
            border-radius: 8px;
            font-family: "Times New Roman", Times, serif;
            font-weight: bold;
            font-size: .95rem;
            text-align: center;
            text-decoration: none;
            cursor: pointer;
            transition: all .2s;
        }

        #pf-share-apps a:hover,
        #pf-share-native:hover {
            background: #2ecc71 !important;
            color: #000 !important;
            border-color: #2ecc71;
        }

        #pf-share-native {
            width: 100%;
            margin-top: 8px;
            display: none;
        }

        #pf-share-close {
            display: block;
            margin: 18px auto 0;
            background: #333;
            color: whitesmoke;
            border: 1px solid #666;
            border-radius: 6px;
            padding: 9px 18px;
            font-family: inherit;
            cursor: pointer;
        }

        #pf-share-close:hover {
            background: whitesmoke;
            color: #222;
        }

        /* Ocultar el botón si hay otro modal abierto */
        body:has(.ov) #pf-share-btn {
            display: none;
        }

        @media (max-width: 600px) {
            #pf-share-btn {
                top: 144px;
                right: 10px;
                font-size: .85rem;
                padding: 6px 12px;
            }

            #pf-share-apps {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        /* ===== Banner de Cookies ===== */
        #ps-cookie-banner {
            position: fixed;
            left: 16px;
            right: 16px;
            bottom: 16px;
            z-index: 500;
            max-width: 900px;
            margin: 0 auto;
            background: linear-gradient(180deg, #141414, #0a0a0a);
            border: 1px solid rgba(212, 175, 55, .5);
            border-radius: 14px;
            padding: 14px 18px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, .6), 0 0 20px rgba(212, 175, 55, .08);
            display: none;
            color: #d4d4d4;
            font-family: Verdana, sans-serif;
            animation: ps-cb-in .3s ease;
        }

        #ps-cookie-banner.open {
            display: block;
        }

        @keyframes ps-cb-in {
            from {
                transform: translateY(20px);
                opacity: 0;
            }

            to {
                transform: translateY(0);
                opacity: 1;
            }
        }

        .ps-cb-inner {
            display: flex;
            gap: 18px;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
        }

        .ps-cb-text {
            margin: 0;
            font-size: .85rem;
            line-height: 1.55;
            flex: 1 1 320px;
            color: #c9c9c9;
        }

        .ps-cb-text a {
            color: #f1d98a !important;
            text-decoration: underline;
        }

        .ps-cb-text a:hover {
            background: transparent !important;
            color: #fff !important;
            text-shadow: 0 0 8px rgba(241, 217, 138, .7);
        }

        .ps-cb-actions {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .ps-cb-btn {
            border: 1.5px solid #d4af37;
            border-radius: 8px;
            padding: 9px 16px;
            font-family: "Times New Roman", Times, serif;
            font-size: .95rem;
            font-weight: bold;
            cursor: pointer;
            transition: all .2s;
            text-transform: uppercase;
            letter-spacing: .5px;
            white-space: nowrap;
        }

        .ps-cb-btn-sec {
            background: transparent;
            color: #d4af37;
        }

        .ps-cb-btn-sec:hover {
            background: #d4af37 !important;
            color: #111 !important;
        }

        .ps-cb-btn-pri {
            background: #d4af37;
            color: #111;
        }

        .ps-cb-btn-pri:hover {
            background: #f1d98a !important;
            color: #000 !important;
            box-shadow: 0 0 12px rgba(241, 217, 138, .6);
        }

        @media (max-width: 600px) {
            #ps-cookie-banner {
                left: 8px;
                right: 8px;
                bottom: 8px;
                padding: 12px 14px;
            }

            .ps-cb-text {
                font-size: .78rem;
            }

            .ps-cb-actions {
                width: 100%;
            }

            .ps-cb-btn {
                flex: 1;
                font-size: .82rem;
                padding: 8px 12px;
            }
        }

        /* ===== Toasts ===== */
        #ps-toasts {
            position: fixed;
            top: 16px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2147483000;
            display: flex;
            flex-direction: column;
            gap: 8px;
            align-items: center;
            width: min(440px, calc(100% - 24px));
            pointer-events: none
        }

        .ps-toast {
            pointer-events: auto;
            position: relative;
            box-sizing: border-box;
            width: 100%;
            padding: 12px 40px 12px 16px;
            background: rgba(20, 20, 20, .97);
            border: 1px solid rgba(212, 175, 55, .45);
            border-left: 4px solid #d4af37;
            border-radius: 12px;
            color: #fff;
            font: .85rem/1.5 Verdana, "Open Sans", sans-serif;
            box-shadow: 0 10px 30px rgba(0, 0, 0, .6);
            opacity: 0;
            transform: translateY(-12px);
            transition: opacity .25s, transform .25s;
            white-space: pre-line
        }

        .ps-toast.on {
            opacity: 1;
            transform: none
        }

        .ps-toast.err {
            border-left-color: #ff7b7b
        }

        .ps-toast.ok {
            border-left-color: #2ecc71
        }

        .ps-toast-x {
            position: absolute;
            top: 6px;
            right: 8px;
            background: none;
            border: 0;
            color: #d4af37;
            font-size: 1rem;
            cursor: pointer;
            padding: 4px 6px;
            line-height: 1
        }

        .ps-toast-x:hover {
            color: #fff
        }

        /* ===== Diálogos (alert/confirm/onboarding) ===== */
        .ps-dlg-ov {
            position: fixed;
            inset: 0;
            z-index: 2147482000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            box-sizing: border-box;
            background: rgba(0, 0, 0, .75);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px)
        }

        .ps-dlg {
            width: min(420px, 100%);
            box-sizing: border-box;
            background: linear-gradient(180deg, #161616, #0a0a0a);
            border: 1px solid #3a3a3a;
            border-top: 3px solid #d4af37;
            border-radius: 14px;
            padding: 26px 22px 20px;
            box-shadow: 0 26px 70px rgba(0, 0, 0, .8);
            color: #fff;
            animation: ps-dlg-in .2s ease
        }

        @keyframes ps-dlg-in {
            from {
                opacity: 0;
                transform: translateY(12px) scale(.97)
            }

            to {
                opacity: 1;
                transform: none
            }
        }

        .ps-dlg h3 {
            margin: 0 0 10px;
            font: bold 1.5rem "Times New Roman", Times, serif;
            color: #fff
        }

        .ps-dlg p {
            margin: 0 0 20px;
            font: .88rem/1.6 Verdana, "Open Sans", sans-serif;
            color: #c9c9c9;
            white-space: pre-line
        }

        .ps-dlg-btn {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 13px 12px;
            margin-top: 8px;
            border-radius: 8px;
            font: 1rem Georgia, "Times New Roman", serif;
            cursor: pointer;
            transition: background-color .15s, color .15s
        }

        .ps-dlg-si {
            background: #d4af37;
            color: #111;
            border: 1px solid #d4af37
        }

        .ps-dlg-si:hover {
            background: #f1d98a;
            color: #000
        }

        .ps-dlg-no {
            background: #000;
            color: #fff;
            border: 1px solid #4a4a4a
        }

        .ps-dlg-no:hover {
            background: #fff;
            color: #000
        }

        .ps-dlg-btn:focus-visible {
            outline: 2px solid #f1d98a;
            outline-offset: 2px
        }

        /* ===== Onboarding ===== */
        .ps-onb-k {
            font: bold .7rem Verdana, sans-serif;
            letter-spacing: .14em;
            text-transform: uppercase;
            color: #d4af37;
            margin-bottom: 8px
        }

        .ps-onb-dots {
            display: flex;
            gap: 6px;
            justify-content: center;
            margin: 0 0 18px
        }

        .ps-onb-dots i {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #444
        }

        .ps-onb-dots i.on {
            background: #d4af37
        }

        .ps-onb-row {
            display: flex;
            gap: 8px
        }

        .ps-onb-row .ps-dlg-btn {
            margin-top: 0;
            flex: 1
        }

        /* ===== Contador + "Empezá por acá" ===== */
        .ps-info {
            text-align: center;
            margin: 40px 16px 0
        }

        #ps-stats {
            margin: 0;
            color: var(--gold, #d4af37);
            font: bold .85rem Verdana, sans-serif;
            transition: color .3s
        }

        #ps-onb-btn {
            background: none;
            border: 1px solid rgba(212, 175, 55, .4);
            color: #f1d98a;
            border-radius: 8px;
            padding: 8px 14px;
            margin-top: 10px;
            cursor: pointer;
            font: bold .85rem "Times New Roman", Times, serif;
            transition: all .2s
        }

        #ps-onb-btn:hover {
            background: #d4af37;
            color: #111
        }

        /* ===== Onboarding premium (15 pasos) ===== */
        .ps-onb-card {
            position: relative;
            width: min(460px, 100%);
            overflow: hidden
        }

        .ps-onb-bar {
            height: 4px;
            background: #2a2a2a;
            border-radius: 4px;
            margin: 0 0 18px;
            overflow: hidden
        }

        .ps-onb-bar b {
            display: block;
            height: 100%;
            width: 0;
            border-radius: 4px;
            background: linear-gradient(90deg, #b8901f, #f1d98a, #d4af37);
            box-shadow: 0 0 10px rgba(212, 175, 55, .7);
            transition: width .6s cubic-bezier(.2, .9, .25, 1.1)
        }

        .ps-onb-body {
            min-height: 215px;
            display: flex;
            flex-direction: column;
            animation: ps-onb-in .45s cubic-bezier(.2, .9, .25, 1) both
        }

        .ps-onb-body.out {
            animation: ps-onb-out .22s ease-in both
        }

        @keyframes ps-onb-in {
            from {
                opacity: 0;
                transform: translateX(34px)
            }

            to {
                opacity: 1;
                transform: none
            }
        }

        @keyframes ps-onb-out {
            to {
                opacity: 0;
                transform: translateX(-34px) scale(.98)
            }
        }

        .ps-onb-n {
            font: bold 2.6rem/1 "Times New Roman", Times, serif;
            color: rgba(212, 175, 55, .28);
            margin: 0 0 4px
        }

        .ps-onb-body p {
            flex: 1
        }

        .ps-onb-btn {
            position: relative;
            overflow: hidden
        }

        .ps-onb-btn::after {
            content: "";
            position: absolute;
            top: 0;
            left: -60%;
            width: 40%;
            height: 100%;
            background: linear-gradient(100deg, transparent, rgba(255, 255, 255, .75), transparent);
            transform: skewX(-20deg);
            opacity: 0
        }

        .ps-onb-btn.pop {
            animation: ps-pop .4s ease
        }

        .ps-onb-btn.pop::after {
            animation: ps-shine .5s ease
        }

        @keyframes ps-pop {
            40% {
                transform: scale(.94)
            }

            100% {
                transform: scale(1)
            }
        }

        @keyframes ps-shine {
            0% {
                left: -60%;
                opacity: 1
            }

            100% {
                left: 130%;
                opacity: 1
            }
        }

        .ps-onb-skip {
            background: none;
            border: 0;
            color: #888;
            font: .75rem Verdana, sans-serif;
            text-decoration: underline;
            cursor: pointer;
            margin: 12px auto 0;
            display: block
        }

        .ps-onb-skip:hover {
            color: #ddd
        }

        /* Efectos */
        .ps-fx {
            position: absolute;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 5
        }

        .ps-spark {
            position: absolute;
            width: 6px;
            height: 6px;
            margin: -3px;
            border-radius: 50%;
            background: var(--c);
            box-shadow: 0 0 8px var(--c);
            animation: ps-spark .85s cubic-bezier(.1, .7, .3, 1) forwards
        }

        @keyframes ps-spark {
            from {
                transform: translate(0, 0) scale(1);
                opacity: 1
            }

            to {
                transform: translate(var(--dx), var(--dy)) scale(0);
                opacity: 0
            }
        }

        .ps-ring {
            position: absolute;
            width: 20px;
            height: 20px;
            margin: -10px;
            border: 2px solid #f1d98a;
            border-radius: 50%;
            animation: ps-ring 1.1s ease-out forwards
        }

        @keyframes ps-ring {
            from {
                transform: scale(1);
                opacity: .9
            }

            to {
                transform: scale(30);
                opacity: 0;
                border-width: 1px
            }
        }

        .ps-conf {
            position: absolute;
            top: -16px;
            width: 8px;
            height: 14px;
            background: var(--c);
            opacity: 0;
            animation: ps-conf var(--t) linear var(--d) forwards
        }

        @keyframes ps-conf {
            0% {
                opacity: 1;
                transform: translate(0, 0) rotate(0)
            }

            100% {
                opacity: 1;
                transform: translate(var(--x), 108vh) rotate(var(--r))
            }
        }

        /* Final */
        .ps-onb-card.win {
            animation: ps-win 1.2s ease both
        }

        @keyframes ps-win {
            0% {
                box-shadow: 0 26px 70px rgba(0, 0, 0, .8)
            }

            30% {
                transform: scale(1.05);
                box-shadow: 0 0 0 2px #f1d98a, 0 0 90px rgba(241, 217, 138, .85)
            }

            100% {
                transform: scale(1);
                box-shadow: 0 0 0 1px #d4af37, 0 0 50px rgba(212, 175, 55, .5)
            }
        }

        .ps-onb-done {
            text-align: center;
            padding: 14px 0 6px;
            animation: ps-onb-in .5s both
        }

        .ps-onb-done svg {
            width: 96px;
            height: 96px;
            filter: drop-shadow(0 0 14px rgba(212, 175, 55, .7))
        }

        .ps-onb-done circle {
            stroke: #d4af37;
            stroke-width: 3;
            fill: none;
            stroke-dasharray: 289;
            stroke-dashoffset: 289;
            animation: ps-draw .7s .1s ease forwards
        }

        .ps-onb-done path {
            stroke: #f1d98a;
            stroke-width: 5;
            fill: none;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-dasharray: 60;
            stroke-dashoffset: 60;
            animation: ps-draw .45s .7s ease forwards
        }

        @keyframes ps-draw {
            to {
                stroke-dashoffset: 0
            }
        }

        .ps-onb-done h3 {
            margin: 12px 0 6px;
            font-size: 1.7rem;
            background: linear-gradient(100deg, #d4af37, #f1d98a, #fff, #f1d98a, #d4af37);
            background-size: 220% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: ps-brillo 2.2s linear infinite
        }

        .ps-onb-done p {
            margin: 0;
            text-align: center
        }

        .ps-dlg-ov.bye {
            animation: ps-bye .6s ease forwards
        }

        @keyframes ps-bye {
            to {
                opacity: 0
            }
        }

        @media (prefers-reduced-motion:reduce) {

            .ps-onb-body,
            .ps-onb-card.win,
            .ps-spark,
            .ps-ring,
            .ps-conf {
                animation: none !important
            }
        }
    </style>
    <button id="pf-share-btn">Compartir</button>
    <div id="pf-share-ov">
        <div id="pf-share-box">
            <h2>Compartir</h2>

            <div class="pf-share-row">
                <div id="pf-share-link">https://pichisoft.cc</div>
                <button id="pf-share-copy">Copiar</button>
            </div>

            <div class="pf-share-sub">O compartilo en:</div>
            <div id="pf-share-apps">
                <a id="sh-wsp" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a id="sh-tg" target="_blank" rel="noopener noreferrer">Telegram</a>
                <a id="sh-x" target="_blank" rel="noopener noreferrer">X</a>
                <a id="sh-fb" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a id="sh-rd" target="_blank" rel="noopener noreferrer">Reddit</a>
                <a id="sh-mail" rel="noopener noreferrer">Email</a>
            </div>
            <button id="pf-share-native">Más opciones…</button>

            <button id="pf-share-close">Cerrar</button>
        </div>
    </div>
    <div class="ps-info">
        <p id="ps-stats" hidden></p>
    </div>
    <div class="pf-footer">
        <button class="pf-btn" data-pf="sobre">Sobre nosotros</button>
        <button class="pf-btn" data-pf="faq">Preguntas frecuentes</button>
        <button class="pf-btn" data-pf="info">Información general</button>
        <button class="pf-btn" data-pf="reglas">Nuestras reglas</button>
        <button class="pf-btn" data-pf="privacidad">Privacidad</button>
        <button class="pf-btn" data-pf="cookies">Cookies</button>
        <button class="pf-btn" data-pf="terminos">Términos de uso</button>
        <button class="pf-btn" data-pf="ayuda">Ayuda</button>
        <button class="pf-btn" id="pf-consola" type="button">Consola</button>
    </div>
    <div id="ps-cookie-banner" role="dialog" aria-modal="false" aria-label="Aviso de cookies">
        <div class="ps-cb-inner">
            <p class="ps-cb-text">
                Usamos almacenamiento local y cookies para mantener tu sesión, recordar tus preferencias y que las apps
                funcionen.
                Podés leer el detalle en nuestra <a href="#" id="ps-cb-link">política de cookies</a>.
            </p>
            <div class="ps-cb-actions">
                <button class="ps-cb-btn ps-cb-btn-sec" id="ps-cb-essential" type="button">Solo esenciales</button>
                <button class="ps-cb-btn ps-cb-btn-pri" id="ps-cb-all" type="button">Aceptar todo</button>
            </div>
        </div>
    </div>
    <p style="text-align:center; font-size:.75rem; color:#888; margin:24px 0; user-select:text;">
        © <span id="ps-year"></span> Pichisoft Dev., — todos los derechos reservados.
    </p>
    <script>document.getElementById('ps-year').textContent = new Date().getFullYear();</script>
    <div class="pf-modal" id="pf-modal">
        <div class="pf-card">
            <div class="pf-header">
                <h2 id="pf-title"></h2>
                <button class="pf-close" id="pf-close" aria-label="Cerrar ventana">✕</button>
            </div>
            <div class="pf-body" id="pf-body"></div>
        </div>
    </div>
    <script>
        (function () {
            const URL_PA = 'https://pichisoft.cc';
            const TEXTO = 'Mirá PichonApps, el ecosistema de apps y juegos de Pichisoft:';
            const u = encodeURIComponent(URL_PA);
            const t = encodeURIComponent(TEXTO);

            const $ = id => document.getElementById(id);
            const btn = $('pf-share-btn'), ov = $('pf-share-ov'), link = $('pf-share-link');
            const copy = $('pf-share-copy'), close = $('pf-share-close'), native = $('pf-share-native');

            $('sh-wsp').href = 'https://wa.me/?text=' + encodeURIComponent(TEXTO + ' ' + URL_PA);
            $('sh-tg').href = 'https://t.me/share/url?url=' + u + '&text=' + t;
            $('sh-x').href = 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u;
            $('sh-fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + u;
            $('sh-rd').href = 'https://www.reddit.com/submit?url=' + u + '&title=' + encodeURIComponent('PichonApps - By Pichisoft');
            $('sh-mail').href = 'mailto:?subject=' + encodeURIComponent('PichonApps - By Pichisoft') +
                '&body=' + encodeURIComponent(TEXTO + '\n' + URL_PA);

            // Menú nativo del sistema (celular y algunos navegadores de PC)
            if (navigator.share) {
                native.style.display = 'block';
                native.addEventListener('click', () => {
                    navigator.share({ title: 'PichonApps', text: TEXTO, url: URL_PA }).catch(() => { });
                });
            }

            const cerrar = () => ov.classList.remove('open');
            btn.addEventListener('click', () => { copy.textContent = 'Copiar'; ov.classList.add('open'); });
            close.addEventListener('click', cerrar);
            ov.addEventListener('click', e => { if (e.target === ov) cerrar(); });
            document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });

            copy.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(URL_PA);
                } catch {
                    const r = document.createRange();
                    r.selectNodeContents(link);
                    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
                    document.execCommand('copy');
                }
                copy.textContent = '¡Copiado!';
                setTimeout(() => copy.textContent = 'Copiar', 1800);
            });
        })();
    </script>
    <script>
        (function () {
            // Contenido limpiado y estructurado
            const pfData = {
                'sobre': {
                    title: 'Sobre nosotros',
                    html: `
                        <p>Un tiempo atrás, decidimos crear lo que en principio pensábamos que sería un "Proyecto de GitHub", llamado Pichisoft. Fuimos creando aplicaciones que ni siquiera están (ni estuvieron nunca) en el repositorio de apps, como por ejemplo: "PichonAsteroids", "PichonBowman", "PichonTanks", "PichonTetris", etc. Pero todo empezó cuando dijimos: "¿Y si hacemos una aplicación de calculadora?". Hicimos el proyecto y estábamos pensando qué nombre ponerle... Y nos decidimos por "PichonCalc", tan solo porque nos parecía divertido combinar "Pichon" con una palabra que le diera significado a la app.</p>
                        <p>Desde entonces, al crear PichonCalc, surgió otra idea más: "Podríamos hacer una app para que le preguntes algo y, al tocar la pantalla, te dé una respuesta al azar". Las primeras respuestas fueron las más obvias, como "Sí", "No", "Tal vez"... Pero luego fuimos añadiendo respuestas muy divertidas, volviendo a usar la palabra "Pichón": ¿Qué puedo hacer ahora? → "PREGUNTALE AL PICHÓN". Y se nos ocurrieron más ideas, tanto respuestas exageradas como "Preguntame de nuevo en 40 días", respuestas que parecían saber lo que alguien preguntaba, como "Sí, definitivamente", respuestas donde incluso PichonDestiny... espera, ¿qué? ¿¡PichonDestiny!? Entonces allí nació el nombre de la segunda app: PichonDestiny.</p>
                        <p>Ahora sí, ¿en qué estábamos? Ah, en respuestas donde incluso PichonDestiny se sentía mal al responder. Por ejemplo, decía: "ESTOY NERVIOSO PARA RESPONDER A ESA PREGUNTA :(". Y fueron surgiendo más apps, algunas que no están, otras que pasaron todas las pruebas, y otras que se siguen actualizando más y más para estar en PichonApps. Entre las que pasaron las pruebas, están exactamente las que están en PichonApps: Primero y segundo, como ya sabemos, PichonCalc y PichonDestiny, respectivamente. Luego se creó PichonPass, PichonDocs (que era una simple aplicación sin fuentes, tamaños ni nada; solo para crear notas, pero eso fue hasta que llegó la actualización...), PichonCalendar... PichonList (diría que la más exitosa de las primeras 8)... PichonSnake y PichonWatch. Esa fue la primera etapa.</p>
                        <p>Después aparecieron las aplicaciones más modernas: PichonTutorial; PichonAlarm y PichonRandom (es que las dos fueron creadas el mismo día), PichonBirthday; PichonFood; PichonMorse, PichonPaint y la más nueva de todas (pero que se estaba haciendo incluso antes de empezar con PichonCalc)... ¡PichonChess! Esas son las 16 apps actuales, en ese orden. Pronto se creará la aplicación PichonOpinion, pero antes queremos dejar PichonPaint y PichonChess ya listos para usar sin errores.</p>
                        <p>Todo eso fue lo relacionado con las apps. Ahora, vamos a ver cómo fue nuestro crecimiento y cómo pensamos ahora: Se empezó a pensar en hacer apps públicas precisamente el 10 de mayo de este año, con nuestra ex-cuenta de GitHub llamada "Pichisama". Allí nacieron las primeras 8 apps, usando como siempre (y al igual que ahora) VS Code para programar, haciendo todo en apps de un solo archivo HTML Vanilla. ¡Al igual que ahora! Pero lamentablemente perdimos la cuenta (polémicamente, nos olvidamos los datos de Pichisama XD). Entonces creamos la nueva y definitiva cuenta de GitHub: Pichisoft. Desde que fue creada (el 25 de julio de este año) hasta ahora, es la cuenta que usamos para subir nuestros proyectos. Y desde el 07 de octubre de 2026, Pichisoft tiene su propio dominio: <a href="https://pichisoft.cc" target="_blank" rel="noopener">pichisoft.cc</a></p>
                        <p>Somos un pequeño grupo (pero grande por el resultado) que hizo una <i>gran</i> "empresa" en poco tiempo.</p>
                    `
                },
                'faq': {
                    title: 'Preguntas frecuentes',
                    html: `

                    <h3>¿Pichisoft.cc tiene relación con Pichisoft.com?</h3>
 
                   <p>No. Somos proyectos completamente independientes. Mientras que el sitio .com se enfoca en módulos de software empresarial para Dolibarr y WordPress en Europa, pichisoft.cc (PichonApps) es un ecosistema independiente creado en Latinoamérica dedicado exclusivamente al desarrollo de aplicaciones, utilidades web y videojuegos gratuitos. No compartimos ninguna relación comercial, legal ni de marca con ellos.
</p>

                    <h3>¿Me puedo unir al Equipo Pichisoft?</h3>
                        <p>¡Sí, por supuesto! Hemos añadido esta función. Para unirte al Equipo Pichisoft, pídele a la rAI que te haga un formulario para postularte al Equipo Pichisoft.</p>
                        
                        <h3>¿Cómo programa Pichisoft?</h3>
                        <p>Usamos HTML, CSS, JS y LocalStorage. Para enviar emails automáticos y personalizados usamos EmailJS; para que se sincronicen los datos de tus apps en cualquier dispositivo con la misma cuenta usamos Firebase, y tenemos, también, nuestras propias reglas de Firestore.</p>
                        
                        <h3>¿Qué datos guardan ustedes cuando me creo una cuenta?</h3>
                        <p>Nosotros guardamos tu email, tu UID generada automáticamente por Firebase Authentication, tu nombre de usuario y tu foto de perfil; por eso es recomendado <strong>no usar nombres de usuario ni fotos de perfil <i>inapropiadas o con contenido ofensivo</i></strong>.</p>
                        
                        <h3>¿Quiénes ven mis datos de Firebase?</h3>
                        <p>Solo nosotros. Firebase no tiene acceso a tus datos, nosotros lo tenemos, y nadie más puede verlos. 
                            <i>Nota</i>: nosotros vemos solamente estos datos tuyos: tu email, tu UID de Firebase, tu nombre de usuario y tu foto de perfil.</p>
                        
                        <h3>¿Qué datos ven los usuarios de Pichisoft?</h3>
                        <p>Solo ven tu nombre de usuario y tu foto de perfil: no tienen acceso a tu email, contraseña, ni a tu UID.</p>
                        
                        <h3>Los datos que tengo en mis apps, ¿se suben a algún lado?</h3>
                        <p>No. Tus datos que tengas en nuestras apps los ves tú y solo tú: por ejemplo, si guardas una nota de PichonDocs o una contraseña de PichonPass, se guarda en tu almacenamiento local y en la nube (la app donde hayas guardado cada dato).</p>
                        
                        <h3>¿Qué pueden hacer con mi cuenta?</h3>
                        <p>Con tu cuenta podemos hacer las siguientes 3 cosas: Restablecer tu contraseña, Inhabilitar tu cuenta y Borrar tu cuenta. (<i>Nota: solo realizaremos estas acciones si detectamos alguna infracción de nuestras normas [para ver nuestras normas, vaya al panel de abajo "Nuestras reglas"</i>]).</p>
                        
                        <h3>¿Qué es Firebase?</h3>
                        <p>Firebase es la aplicación que usamos para que se sincronicen los datos de tus apps en cualquier dispositivo con la misma cuenta, para poder proteger tu cuenta de Pichisoft, y, además, para poder usar apps online, como jugar PichonChess.</p>
                        
                        <h3>Para que se sincronicen los datos de mis apps en cualquier dispositivo con mi misma cuenta, ¿qué tengo que hacer?</h3>
                        <p>Lo único que debes hacer es crearte la cuenta de Pichisoft, poniendo un email, un nombre de usuario y una contraseña. Si ya tienes cuenta pero no la tienes iniciada, debes iniciar sesión poniendo tu email y contraseña. Si olvidaste tu contraseña, debes poner "Olvidé mi contraseña", ingresar tu nombre de usuario y el código de verificación que le llegará a tu email. Si ya tienes cuenta, no tienes que hacer nada; tus datos en las apps de Pichisoft se sincronizarán automáticamente en todos tus dispositivos en los que tengas la misma cuenta.</p>
                        
                        <h3>¿Cuál es el motivo de todo esto?</h3>
                        <p>Queremos lograr que Pichisoft sea una empresa gigante donde, al tener semejante cantidad de apps, la gente vaya específicamente a <a href="https://pichisoft.cc" target="_blank" rel="noopener">PichonApps</a> a usar cada una de las que tenemos, con el propósito de facilitar las cosas. (<i>Y no estamos lejos de lograrlo...</i>).</p>
                        
                        <h3>¿A dónde vamos ahora?</h3>
                        <p>Tenemos muchos proyectos guardados para continuar cuando queramos, ya que los dejamos listos para seguir en el futuro. Además, estamos pensando en hacer más versiones premium para usar con cuenta de Pichisoft, y estamos haciendo la nueva app PichonOpinion.</p>
                        
                        <h3>¿Qué computadora usan para programar?</h3>
                        <p>Esta respuesta te va a sorprender: ¡Usamos una de las computadoras lanzadas en 2010! ¡Sí! ¡Así es! Usamos la más fiel y linda ASUS K52F, y encima, ¡anda perfectamente bien!</p>
                        
                        <h3>¿No has encontrado lo que buscabas?</h3>
                        <p><a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">Comuníquese con nosotros</a> para decirnos cualquier cosa que quiera consultar.</p>
                    `
                },
                'info': {
                    title: 'Información general',
                    html: `

                        <h3>Horario de atención:</h3>
                        <p><strong>¡24/7!</strong></p>

                        <h3>Pichisoft - Desde:</h3>
                        <p>10 de mayo de 2026</p>
                        
                        <h3>Link del perfil de Github:</h3>
                        <p><a href="https://github.com/pichisoft" target="_blank" rel="noopener">https://github.com/pichisoft</a></p>
                        
                        <h3>Email de Pichisoft:</h3>
                        <p><a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">contacto@pichisoft.cc</a></p>
                        
                        <h3>Link de PichonApps:</h3>
                        <p><a href="https://pichisoft.cc" target="_blank" rel="noopener">pichisoft.cc</a></p>
                    `
                },
                'reglas': {
                    title: 'Nuestras reglas',
                    html: `
                        <h3>1. Cuenta y registro</h3>
                        <p><strong>Tu email:</strong> El email que uses para tu cuenta debe ser <i>tuyo</i>: si pusiste un email que no sea tuyo, no podrás crearte la cuenta; pero si lo haces, ten en cuenta que podríamos banearte por <i>spam</i>.</p>
                        <p><strong>Tu nombre de usuario:</strong> Que tu nombre de usuario sea <i>único</i>: evita usar un nombre de usuario que tenga contenido ofensivo. Además, evita usar nombres de usuario similares al de un administrador del equipo.</p>
                        <p><strong>Tu foto de perfil:</strong> Evita usar una foto de perfil que tenga contenido ofensivo o que vaya en contra de uno o más usuarios. Además, no uses la foto de perfil del <a href="https://github.com/pichisoft" target="_blank" rel="noopener">administrador de Pichisoft</a>.</p>
                        <p><strong>Tu contraseña:</strong> No compartas tu contraseña con <strong>ninguna</strong> persona, es recomendable tampoco hacerlo con personas de confianza, ya que es posible que vean datos personales o incluso contraseñas que tienes almacenadas en tu cuenta de Pichisoft. Si lo hizo por error, no se preocupe: puede restablecerla por la fuerza: cierre sesión, e inicie de vuelta, donde le pida poner su contraseña, apriete en el botón "Olvidé mi contraseña", diríjase al link que le llegue por email, complete el paso pedido y ya podrá elegirse una nueva contraseña.</p>
                        <h3>2. Contacto</h3>
                        <p><strong>Spam:</strong> Al contactar al <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">Equipo Pichisoft</a>, no envíes mensajes que no tengan significado o que tengan contenido ofensivo.</p>
                        <p><strong>Emails:</strong> Evita enviar emails repetitivos, como por ejemplo, preguntar una y otra vez algo que ya fue explicado por nuestro equipo.</p>

                        <h3>3. Tus derechos</h3>
                        <p><strong>Modificación de normas:</strong> Si hiciste algo en contra de una norma que fue modificada, eliminada o agregada, no haremos nada al respecto: las normas no son retroactivas, y no te banearíamos si cometiste algo en contra de una norma modificada, eliminada o agregada. ¿Fuiste baneado por cometer algo que no estaba en las normas actuales antes de que fueras baneado? <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">Comuníquese con nosotros.</a></p>
                        <p><strong>Infracción de normas de otros usuarios:</strong> Si viste a un usuario cometer una infracción, sin importar si te afectó a ti o no, tienes todo el derecho a comunicarte con nosotros, decirnos su nombre de usuario, y nuestro equipo verá qué hacer al respecto.</p>
                        <p><strong>Baneo:</strong> No te quedes de brazos cruzados si fuiste baneado sin alguna razón o por algo que no hayas hecho: <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">Infórmanos</a>.</p>

                        <h3>4. Acoso de infracción</h3>
                        <p><strong>Si fuiste acosado:</strong> Si fuiste acosado por un usuario, no dudes en <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">comunicarte con nosotros</a>, para que podamos banear al otro usuario.</p>
                        <p><strong>Acoso a otros usuarios:</strong> Si viste a un usuario cometer una infracción, no va a servir de nada si lo acosas: simplemente infórmanos de que un usuario está rompiendo las reglas.</p>

                        <h3>5. Juegos y aplicaciones online</h3>
                        <p><strong>Juego limpio:</strong> Al jugar en nuestros juegos online, recuerda jugar limpio: no hagas tiempo, no te burles del otro jugador, y no juegues partidas que no sean privadas contra el mismo jugador, porque podría ser una forma de farmear puntos de experiencia.</p>
                        <p><strong>Aplicaciones:</strong> Por favor, al usar aplicaciones donde se permitan comentar (por ejemplo, PichonFood) evita hacer comentarios ofensivos.</p>

                        <h3>6. Identidad</h3>
                        <p><strong>Identidad y seguridad:</strong> No te hagas pasar por otro usuario, administrador o representante del Equipo Pichisoft.</p>
                        <p>Tu cuenta es <i>tuya</i>: no dejes tu sesión abierta cuando otras personas tengan acceso a tu dispositivo o cuenta de Pichisoft.</p>

                        <h3>7. Hacks</h3>
                        <p><strong>Hacks:</strong> Evita hacer trampa en los juegos online como PichonChess, además de juegos locales como PichonSnake.</p>

                        <h3>8. Seguridad y contenido</h3>
                        <p><strong>Enlaces y archivos maliciosos:</strong> Evita compartir enlaces o archivos que contengan virus, estafas (phishing) o cualquier tipo de software malicioso. Nuestra prioridad es mantener segura a la comunidad.</p>
                        <p><strong>Respeto a los derechos de autor:</strong> No subas ni compartas material (imágenes, textos, etc.) que tenga derechos de autor sin el permiso correspondiente. Respeta el trabajo de los demás.</p>
                        <p><strong>Privacidad de la información:</strong> Por tu propia seguridad, evita compartir información personal sensible (como direcciones, teléfonos o datos bancarios) en nuestras apps públicas. Protege tu privacidad.</p>
                    `
                }
                ,
                'privacidad': {
                    title: 'Política de Privacidad',
                    html: `
                        <p><strong>Última actualización:</strong> 10 de noviembre de 2026</p>
                        <h3>1. Responsable del tratamiento</h3>
                        <p>Pichisoft ("nosotros", "nuestro") opera el sitio <a href="https://pichisoft.cc" target="_blank" rel="noopener">pichisoft.cc</a> y sus aplicaciones (PichonApps). Para cualquier consulta de privacidad podés escribirnos a <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">contacto@pichisoft.cc</a>.</p>
                        <h3>2. Qué datos recolectamos</h3>
                        <p><strong>Si te creás una cuenta de Pichisoft:</strong></p>
                        <p>· <strong>Email</strong>: para identificarte y verificar tu cuenta.<br>
                        · <strong>Nombre de usuario</strong>: público, visible para otros usuarios.<br>
                        · <strong>Contraseña</strong>: cifrada en Firebase Authentication; nosotros <em>nunca</em> la vemos.<br>
                        · <strong>Foto de perfil (opcional)</strong>: pública, junto con tu nombre de usuario.<br>
                        · <strong>UID de Firebase</strong>: identificador aleatorio generado automáticamente.<br>
                        · <strong>Datos de tus apps</strong> (notas, contraseñas, partidas): solo si tenés sesión iniciada.</p>
                        <p><strong>Si NO te creás una cuenta:</strong> no recolectamos nada en nuestros servidores. Tus datos quedan únicamente en tu navegador (localStorage).</p>
                        <h3>3. Para qué usamos tus datos</h3>
                        <p>· Autenticar tu cuenta y mantener tu sesión.<br>
                        · Sincronizar los datos de tus apps entre dispositivos (solo con sesión).<br>
                        · Enviarte códigos de verificación y avisos de cuenta.<br>
                        · Moderar infracciones de nuestras reglas.</p>
                        <p>No usamos tus datos para publicidad, no los vendemos y no hacemos perfilado comercial.</p>
                        <h3>4. Con quién los compartimos</h3>
                        <p>· <strong>Firebase (Google)</strong>: autenticación, base de datos (Firestore) y almacenamiento. <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Política de Firebase</a>.<br>
                        · <strong>EmailJS</strong>: envío de emails transaccionales (códigos de verificación). <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noopener">Política de EmailJS</a>.</p>
                        <p>No compartimos datos con terceros para publicidad.</p>
                        <h3>5. Cuánto tiempo los conservamos</h3>
                        <p>· Datos de cuenta: mientras tu cuenta exista.<br>
                        · Si pedís eliminar tu cuenta: se borran definitivamente.<br>
                        · Datos locales (sin cuenta): hasta que los borres desde tu navegador.</p>
                        <h3>6. Tus derechos</h3>
                        <p>Podés solicitar en cualquier momento <strong>acceso</strong>, <strong>rectificación</strong>, <strong>eliminación</strong>, <strong>portabilidad</strong> y <strong>oposición</strong>. Escribinos a <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">contacto@pichisoft.cc</a> y respondemos dentro de 30 días.</p>
                        <h3>7. Seguridad</h3>
                        <p>Contraseñas cifradas con Firebase Authentication, comunicaciones por HTTPS, y códigos de verificación con expiración de 5 minutos.</p>
                        <h3>8. Menores de edad</h3>
                        <p>PichonApps no está dirigido a menores de 10 años. Si detectamos una cuenta de un menor de esa edad sin consentimiento parental, la eliminaremos.</p>
                        <h3>9. Cambios</h3>
                        <p>La fecha de "Última actualización" al inicio refleja siempre la versión vigente. Si hay cambios importantes te avisamos por email o en la app.</p>
                        <h3>10. Contacto</h3>
                        <p><a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">contacto@pichisoft.cc</a></p>
                    `
                },
                'cookies': {
                    title: 'Política de Cookies',
                    html: `
                        <p>Usamos lo mínimo indispensable. <strong>No usamos cookies publicitarias ni de seguimiento de terceros.</strong></p>
                        <h3>Qué guardamos en tu navegador</h3>
                        <p><strong>Esenciales (siempre activas):</strong></p>
                        <p>· <code>ps_cookie_consent</code> — tu elección de cookies (para no volver a mostrarte el aviso).<br>
                        · <code>ps_seen</code> — ya viste la pantalla de bienvenida.<br>
                        · <code>ps_session</code> — sesión local (cache de tu cuenta).<br>
                        · <code>ps_users</code> — cache de datos de tu cuenta.<br>
                        · <code>ps_fails</code> — control de intentos fallidos de login.<br>
                        · <code>firebase:*</code> + <code>firebaseLocalStorageDb</code> (IndexedDB) — token de sesión y cache de Firestore.<br>
                        · <code>Pichon*</code> — datos de tus apps si no tenés cuenta.</p>
                        <p><strong>Funcionales:</strong> preferencias de idioma/tema (si las hubiera).</p>
                        <p><strong>De terceros:</strong> no usamos cookies de publicidad. Firebase (Google) puede establecer cookies técnicas de autenticación.</p>
                        <h3>Base legal</h3>
                        <p>· Esenciales: interés legítimo (necesarias para el servicio).<br>
                        · No esenciales: tu consentimiento (el que das en el banner).</p>
                        <h3>Cambiar tu elección</h3>
                        <p><button class="btn" type="button" onclick="window.PichisoftCookies && window.PichisoftCookies.reabrir()" style="background: #333; color: #fff; border: 1px solid #666; padding: 9px 14px; border-radius: 6px; cursor: pointer;">Volver a mostrar el aviso de cookies</button></p>
                        <h3>Cómo borrar tus datos</h3>
                        <p>Desde tu navegador: Configuración → Privacidad → Borrar datos de navegación → Cookies y almacenamiento local. O con DevTools (F12 → Application → Storage).</p>
                        <p>Ojo: si borrás el almacenamiento local, perdés las notas guardadas sin cuenta, tu sesión iniciada y tus preferencias.</p>
                        <p>Más información en nuestra <a href="#" data-pf-link="privacidad">Política de Privacidad</a>.</p>
                    `
                }

                ,

                'terminos': {
                    title: 'Términos de uso',
                    html: `
        <p><strong>Última actualización:</strong> 6 de diciembre de 2026</p>
        <h3>1. Aceptación</h3>
        <p>Al usar pichisoft.cc y sus aplicaciones (PichonApps) aceptás estos términos. Si no estás de acuerdo, no uses el sitio.</p>
        <h3>2. Uso del servicio</h3>
        <p>Las apps son gratuitas y se ofrecen para uso personal. No las uses para actividades ilegales, para dañar el servicio ni para atacar a otros usuarios. Respetá <a href="#" data-pf-link="reglas">Nuestras reglas</a>.</p>
        <h3>3. Cuentas</h3>
        <p>Crear una cuenta es opcional. Sos responsable de tu contraseña y de lo que se haga con tu cuenta. Podemos inhabilitar o eliminar cuentas que infrinjan las reglas.</p>
        <h3>4. Contenido de usuarios</h3>
        <p>Sos responsable de lo que publicás (opiniones, recetas, mensajes, fotos). No subas contenido ofensivo, ilegal ni con derechos de autor ajenos. Podemos eliminar contenido que incumpla las reglas.</p>
        <h3>5. Propiedad intelectual</h3>
        <p>PichonApps, su diseño y su código pertenecen a Pichisoft. No podés copiarlos ni redistribuirlos como propios sin permiso.</p>
        <h3>6. Disponibilidad y garantías</h3>
        <p>Las apps se ofrecen "tal cual", sin garantía de funcionamiento continuo ni libre de errores. Pueden cambiar, pausarse o eliminarse. Te recomendamos no guardar como único respaldo datos importantes.</p>
        <h3>7. Privacidad</h3>
        <p>El tratamiento de tus datos se explica en la <a href="#" data-pf-link="privacidad">Política de Privacidad</a> y en la <a href="#" data-pf-link="cookies">Política de Cookies</a>.</p>
        <h3>8. Menores</h3>
        <p>PichonApps no está dirigido a menores de 10 años.</p>
        <h3>9. Cambios</h3>
        <p>Podemos actualizar estos términos. La fecha de arriba indica la versión vigente.</p>
        <h3>10. Contacto</h3>
        <p><a href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">contacto@pichisoft.cc</a></p>
    `
                },
                'ayuda': {
                    title: 'Ayuda',
                    html: `
                        <h3>Atajos con cuenta</h3>
                        <p><strong>Ctrl+K</strong> — Buscar apps</p>
                        <p><strong>Ctrl+S</strong> — Configuración</p>
                        <p><strong>Ctrl+T</strong> — Traducir (en el navegador usá Alt+T)</p>
                        <p><strong>Ctrl+M</strong> — Mensajería (Chat)</p>
                        <p><strong>Ctrl+M y luego F</strong> — Mensajería (Amigos)</p>
                        <p><strong>Ctrl+P</strong> — Editar perfil</p>
                        <h3>Atajos para todos</h3>
                        <p><strong>Ctrl+S</strong> — Compartir (sin cuenta) · <strong>Ctrl+Shift+S</strong> — Compartir (con cuenta)</p>
                        <p><strong>Ctrl+C</strong> — PichiCoins (sin texto seleccionado)</p>
                        <p><strong>Ctrl+U</strong> — Sobre nosotros</p>
                        <p><strong>Ctrl+A</strong> — Preguntas frecuentes (sin texto seleccionado)</p>
                        <p><strong>Ctrl+I</strong> — Información general</p>
                        <p><strong>Ctrl+R</strong> — Nuestras reglas</p>
                        <p><strong>Ctrl+P y luego P</strong> — Política de Privacidad</p>
                        <p><strong>Ctrl+P y luego C</strong> — Política de Cookies</p>
                        <p><strong>Ctrl+H</strong> — Esta ayuda</p>
                        <p><strong>Ctrl+/</strong> — Consola</p>
                        <h3>Notas</h3>
                        <p>En todos los atajos podés usar <strong>Alt</strong> en lugar de Ctrl (en Mac también Cmd). Algunos navegadores se reservan ciertos atajos (por ejemplo Ctrl+T); con Alt funcionan siempre. Los atajos no actúan mientras escribís en un campo o hay un panel abierto.</p>
                        <p>Para más opciones abrí la <strong>Consola</strong> y escribí <strong>/commands</strong>.</p>
                        <p><button class="btn" type="button" onclick="document.getElementById('pf-close').click(); psOnboarding();">Volver a ver el tutorial «Empezá por acá»</button></p>
                    `
                }





            };

            const modal = document.getElementById('pf-modal');
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            const titleEl = document.getElementById('pf-title');
            const bodyEl = document.getElementById('pf-body');
            const closeBtn = document.getElementById('pf-close');

            function abrirModal(key) {
                if (!pfData[key]) return;
                titleEl.textContent = pfData[key].title;
                bodyEl.innerHTML = pfData[key].html;
                modal.classList.add('open');
                document.documentElement.style.overflow = 'hidden'; // Evita scroll de fondo
            }

            function cerrarModal() {
                modal.classList.remove('open');
                document.documentElement.style.overflow = '';
            }

            document.querySelectorAll('.pf-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    abrirModal(e.target.dataset.pf);
                });
            });

            closeBtn.addEventListener('click', cerrarModal);

            // Cerrar haciendo click en el fondo oscuro
            modal.addEventListener('click', (e) => {
                if (e.target === modal) cerrarModal();
            });

            // Cerrar con la tecla Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.classList.contains('open')) cerrarModal();
            });
        })();
    </script>

    <script>
        // ERROR BOUNDARY GLOBAL (Versión definitiva: solo atrapa fallos de internet)
        function mostrarErrorGlobal(mensaje) {
            if (document.getElementById('error-global-ov')) return;

            const ov = document.createElement('div');
            ov.id = 'error-global-ov';
            ov.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px);font-family:Verdana,sans-serif;';

            ov.innerHTML = `
                <div style="background:#141414;border:2px solid #8e3030;border-radius:16px;padding:30px 24px;max-width:400px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.8);">
                    <h2 style="font-family:'Times New Roman',serif;color:#ff7b7b;margin:0 0 15px;font-size:1.8rem;">Ups, algo salió mal</h2>
                    <p style="color:#ccc;font-size:0.9rem;line-height:1.5;margin-bottom:20px;">${mensaje}</p>
                    <button onclick="location.reload()" style="background:#8e3030;color:#fff;border:0;border-radius:8px;padding:12px 20px;font-family:Verdana,sans-serif;font-size:0.9rem;cursor:pointer;width:100%;">Recargar Página</button>
                </div>
            `;
            document.body.appendChild(ov);
        }

        // 1. Si no hay internet al cargar la página
        if (!navigator.onLine) {
            mostrarErrorGlobal('Parece que no tenés conexión a internet. Revisá tu red y recargá la página.');
        }

        // 2. Si se corta el internet en vivo
        window.addEventListener('offline', () => {
            mostrarErrorGlobal('Te quedaste sin conexión a internet.');
        });

        // 3. IGNORAR TODOS LOS ERRORES DE JAVASCRIPT Y FIREBASE
        // (Así el chat puede fallar internamente sin romper toda la pantalla)
        window.addEventListener('error', (e) => {
            console.warn('Error de JS ignorado por el boundary:', e.message);
            e.preventDefault(); // Evita que se propague
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.warn('Promesa rechazada (Firebase) ignorada:', e.reason);
            e.preventDefault(); // Evita que salte el cartel
        });
    </script>
    <script>
        // Espera 200ms (o a que carguen los scripts) y muestra el panel de golpe
        window.addEventListener('load', () => {
            setTimeout(() => {
                const topbar = document.getElementById('pichisoft-topbar');
                if (topbar) topbar.classList.add('ready');
            }, 150);
        });
    </script>
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js').catch(err => console.warn('SW no registrado:', err));
            });
        }
    </script>
    <script>
        (function () {
            const KEY = 'ps_cookie_consent';
            const VERSION = 1;
            const banner = document.getElementById('ps-cookie-banner');
            if (!banner) return;

            const getConsent = () => {
                try {
                    const raw = localStorage.getItem(KEY);
                    if (!raw) return null;
                    const d = JSON.parse(raw);
                    return (d && d.version === VERSION) ? d : null;
                } catch { return null; }
            };
            const setConsent = (tipo) => {
                const data = { tipo, version: VERSION, fecha: new Date().toISOString() };
                localStorage.setItem(KEY, JSON.stringify(data));
                banner.classList.remove('open');
                window.dispatchEvent(new CustomEvent('ps:cookie-consent', { detail: data }));
            };

            document.getElementById('ps-cb-all').addEventListener('click', () => setConsent('todas'));
            document.getElementById('ps-cb-essential').addEventListener('click', () => setConsent('esenciales'));

            document.getElementById('ps-cb-link').addEventListener('click', (e) => {
                e.preventDefault();
                const btn = document.querySelector('.pf-btn[data-pf="cookies"]');
                if (btn) btn.click();
            });

            // Delegado para links entre modales (ej: ir a privacidad desde cookies)
            document.addEventListener('click', (e) => {
                const link = e.target.closest('[data-pf-link]');
                if (!link) return;
                e.preventDefault();
                const btn = document.querySelector('.pf-btn[data-pf="' + link.dataset.pfLink + '"]');
                if (btn) btn.click();
            });

            window.PichisoftCookies = {
                reabrir: () => banner.classList.add('open'),
                get: getConsent,
                set: setConsent,
                mostrarSiCorresponde: () => {
                    if (!getConsent()) banner.classList.add('open');
                },
                borrar: () => {
                    localStorage.removeItem(KEY);
                    banner.classList.add('open');
                }
            };
        })();
    </script>
    <script>
        // Hacer que la tecla "Enter" haga clic en el botón de enviar
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
                const modal = e.target.closest('.ov');
                if (!modal) return;

                // Busca el botón de "OK", "Continuar" o "Verificar" dentro de ese modal
                const submitBtn = modal.querySelector('#ok') || modal.querySelector('#confirmar') || modal.querySelector('#ep-guardar');
                if (submitBtn && !submitBtn.disabled) {
                    e.preventDefault(); // Evita que la página se recargue
                    submitBtn.click();
                }
            }
        });
    </script>
    <script src="pichisoft-atajos.js?v=02112026"></script>
    <script src="pichisoft-paneles.js?v=28112026"></script>
    <script src="pichisoft-ai.js?v=03122026"></script>
    <script>
        (function () {
            const MAIL = 'contacto@pichisoft.cc';
            const st = document.createElement('style');
            const ETQ = { nuevo: ['NUEVO', 'et-nuevo'], actualizado: ['ACTUALIZADO', 'et-actualizado'], eliminadas: ['ÚLTIMOS 10 DÍAS', 'et-ultimos'] };
            const hide = document.createElement('style');
            hide.textContent = '#dirClasico li.nuevo::after,#dirClasico li.actualizado::after,#dirClasico li.eliminadas::after{content:none!important}';
            document.head.appendChild(hide);
            st.textContent = '#dirClasico .rep-btn{background:none;border:1px solid #555;color:#aaa;border-radius:6px;padding:2px 8px;font:.62rem Verdana,sans-serif;cursor:pointer;margin-left:10px;vertical-align:middle}#dirClasico .rep-btn:hover{background:whitesmoke;color:#222}';
            document.head.appendChild(st);
            document.querySelectorAll('#dirClasico li').forEach(li => {
                const a = li.querySelector('a');
                if (!a || /#\.html/.test(a.href)) return;      // salta PichonOlympus (próximamente)
                const nombre = a.textContent.trim();
                const b = document.createElement('button');
                b.type = 'button'; b.className = 'rep-btn'; b.textContent = 'Reportar';
                b.onclick = () => {
                    const user = (window.Pichisoft && Pichisoft.user && Pichisoft.user.name) || 'Usuario sin cuenta';
                    const cuerpo = 'Hola, Equipo Pichisoft. Quiero reportar un problema en ' + nombre + '.\n\nQué pasó:\n\n\nQué esperaba que pasara:\n\n\n---\nApp: ' + nombre + '\nUsuario: ' + user + '\nNavegador: ' + navigator.userAgent;
                    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + MAIL + '&su=' + encodeURIComponent('Problema en ' + nombre) + '&body=' + encodeURIComponent(cuerpo), '_blank', 'noopener');
                };
                Object.keys(ETQ).forEach(k => {
                    if (!li.classList.contains(k)) return;
                    const s = document.createElement('span');
                    s.className = 'etiqueta ' + ETQ[k][1]; s.textContent = ETQ[k][0];
                    li.appendChild(s);
                });
                li.appendChild(b);
            });
        })();
    </script>
</body>

</html>
