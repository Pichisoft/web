/* =====================================================================
   PICHONAPPS PREMIUM  ·  by Pichisoft
   Se carga con UNA línea al final del <body> de PichonApps:
       <script src="pichisoft-premium.js"></script>
   Con cuenta: versión premium completa. Sin cuenta: la página queda
   como estaba, más los carteles de aviso (registro y contacto).
   Todos los íconos están dibujados con CSS (no hay emojis).
   ===================================================================== */
(function () {
    'use strict';
    const $ = s => document.querySelector(s);
    const tint = s => s
        .replace(/#d4af37/gi, 'var(--gold,#d4af37)')
        .replace(/#f1d98a/gi, 'var(--gold2,#f1d98a)')
        .replace(/#(?:b38b27|a67c12|a67c10|caa016|b8901f|c9a227|8a6a10)\b/gi, 'var(--gold,#d4af37)')
        .replace(/rgba\(\s*212\s*,\s*175\s*,\s*55\s*,/g, 'rgba(var(--gold-rgb,212,175,55),')
        .replace(/#2b2107/gi, 'color-mix(in srgb,var(--gold,#d4af37) 22%,#000)')
        .replace(/#100c02/gi, 'color-mix(in srgb,var(--gold,#d4af37) 7%,#000)')
        .replace(/(--gold2?\s*:\s*)var\(--gold2?,(#[0-9a-f]{6})\)/gi, '$1$2');   // no tocar las definiciones de :root

    /* ------------------------------ ESTILOS ------------------------------ */
    const CSS = `
:root {
    --gold: #d4af37;
    --gold2: #f1d98a;
    --line: rgba(212, 175, 55, .26);
    user-select: none;
}

[hidden] {
    display: none !important;
    user-select: none;
}

.badge-prem {
    display: none;
    vertical-align: middle;
    margin-left: 10px;
    padding: 4px 10px;
    border-radius: 6px;
    font: bold 13px Verdana, "Open Sans", sans-serif;
    letter-spacing: .06em;
    color: #ffe08a;
    text-shadow: 0 1px 1px rgba(0, 0, 0, .55);
    background: linear-gradient(135deg, #b9bec3, #7c8288 55%, #aeb3b8);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .35);
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;

}

body.prem .badge-prem {
    display: inline-block;
    user-select: none;
}

body.prem:not(.vista-orig) #dirClasico {
    display: none;
    user-select: none;
}

#pPremium {
    display: none;
    max-width: 840px;
    padding-bottom: 50px;
    user-select: none;
}

body.prem #pPremium {
    display: block;
    user-select: none;
}

body.prem.vista-orig #pPremium {
    display: none;
    user-select: none;
}

.bienvenida {
    font-family: Verdana, "Open Sans", sans-serif;
    color: #fff;
    font-size: 1em;
    line-height: 1.65;
    margin: .4em 0 1.4em;
    max-width: 760px;
    user-select: none;
}

.p-search {
    display: flex;
    align-items: center;
    background: linear-gradient(#1c1c1c, #141414);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 0 16px;
    margin: 0 0 18px;
    transition: border-color .2s, box-shadow .2s;
    user-select: none;
}

.p-search:focus-within {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(212, 175, 55, .16);
    user-select: none;
}

.p-search svg {
    width: 18px;
    height: 18px;
    stroke: var(--gold);
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    flex: none;
    margin-right: 10px;
    user-select: none;
}

.p-pre {
    color: var(--gold2);
    font-weight: bold;
    font-size: 16px;
    user-select: none;
}

.p-search input {
    flex: 1;
    min-width: 0;
    background: none;
    border: 0;
    outline: 0;
    color: #fff;
    font: inherit;
    font-size: 16px;
    padding: 15px 0 15px 1px;
    user-select: none;
}

.p-search input::placeholder {
    color: #6d6d6d;
    user-select: none;
}

.p-clear {
    display: none;
    background: none;
    border: 0;
    color: #6d6d6d;
    cursor: pointer;
    font-size: 18px;
    padding: 4px 8px;
    line-height: 1;
    transition: color .15s;
    user-select: none;
}

.p-clear:hover {
    color: var(--gold);
    user-select: none;
}

.p-clear.on {
    display: inline-block;
    user-select: none;
}

.acc {
    background: linear-gradient(180deg, #1b1b1b, #131313);
    border: 1px solid var(--line);
    border-radius: 16px;
    overflow: hidden;
    margin-bottom: 14px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, .4);
    user-select: none;
}

.acc-h {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    background: none;
    border: 0;
    color: #fff;
    font: bold 1.05rem Verdana, "Open Sans", sans-serif;
    padding: 17px 18px;
    cursor: pointer;
    text-align: left;
    user-select: none;
}

.acc-h:hover {
    background: rgba(212, 175, 55, .07);
    user-select: none;
}

.acc-h:focus-visible,
.pm-back:focus-visible,
.p-gear:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: -2px;
    user-select: none;
}

.chev {
    margin-left: auto;
    flex: none;
    width: 9px;
    height: 9px;
    border: solid var(--gold);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
    margin-top: -4px;
    transition: transform .25s, margin .25s;
    user-select: none;
}

.acc.open>.acc-h .chev {
    transform: rotate(225deg);
    margin-top: 4px;
    user-select: none;
}

.acc-b {
    display: none;
    padding: 2px 16px 18px;
    user-select: none;
}

.acc.open>.acc-b,
.buscando .acc>.acc-b {
    display: block;
    animation: pIn .25s ease;
    user-select: none;
}

@keyframes pIn {
    from {
        opacity: 0;
        transform: translateY(-6px);
        user-select: none;
    }

    to {
        opacity: 1;
        transform: none;
        user-select: none;
    }
}

.acc.sub {
    background: #0f0f0f;
    border-radius: 12px;
    margin: 18px 0 0;
    box-shadow: none;
    user-select: none;
}

.acc.sub .acc-h {
    font-size: .95rem;
    padding: 14px 16px;
    user-select: none;
}

.buscando .acc.sub {
    display: none;
    user-select: none;

}

/* Íconos de los títulos de los paneles (dibujados con CSS) */
.acc>.acc-h>span:first-child {
    width: 20px;
    height: 20px;
    flex: none;
    position: relative;
    user-select: none;
}

.acc:not(.sub)>.acc-h>span:first-child {
    background: linear-gradient(var(--gold), var(--gold)) 0 3px/100% 3px no-repeat, linear-gradient(var(--gold), var(--gold)) 0 9px/70% 3px no-repeat, linear-gradient(var(--gold), var(--gold)) 0 15px/40% 3px no-repeat;
    user-select: none;
}

.acc.sub>.acc-h>span:first-child::before {
    content: "";
    position: absolute;
    inset: 3px;
    border: 2px solid var(--gold);
    border-radius: 3px;
    transform: rotate(45deg) scale(.8);
    user-select: none;
}

.cat {
    margin-top: 16px;
    user-select: none;
}

.cat-h {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: bold;
    font-size: .95rem;
    color: var(--gold2);
    margin: 0 0 9px;
    padding-bottom: 7px;
    border-bottom: 1px solid var(--line);
    user-select: none;
}

.flat {
    background: linear-gradient(180deg, #1b1b1b, #131313);
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 6px 16px 18px;
    margin: 0;
    box-shadow: 0 10px 28px rgba(0, 0, 0, .4);
    user-select: none;
}

.flat>.cat-h::before {
    content: "";
    flex: none;
    width: 20px;
    height: 20px;
    background: linear-gradient(var(--gold), var(--gold)) 0 3px/100% 3px no-repeat, linear-gradient(var(--gold), var(--gold)) 0 9px/70% 3px no-repeat, linear-gradient(var(--gold), var(--gold)) 0 15px/40% 3px no-repeat;
    user-select: none;
}

/* Íconos de las categorías */
.ci {
    display: inline-block;
    position: relative;
    flex: none;
    width: 22px;
    height: 22px;
    user-select: none;
}

.ci::before,
.ci::after {
    content: "";
    position: absolute;
    user-select: none;
}

.ci-utiles::before {
    inset: 1px;
    border: 2px solid var(--gold);
    border-radius: 6px;
    user-select: none;
}

.ci-utiles::after {
    left: 8px;
    top: 4px;
    width: 5px;
    height: 10px;
    border: solid var(--gold);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
    user-select: none;
}

.ci-juegos::before {
    left: 0;
    top: 5px;
    width: 18px;
    height: 11px;
    border: 2px solid var(--gold);
    border-radius: 8px;
    user-select: none;
}

.ci-juegos::after {
    left: 2px;
    top: 7px;
    width: 18px;
    height: 9px;
    background: linear-gradient(var(--gold), var(--gold)) 1px 3px/6px 2px no-repeat, linear-gradient(var(--gold), var(--gold)) 3px 1px/2px 6px no-repeat, radial-gradient(circle, var(--gold) 2px, transparent 2.6px) 11px 1px/6px 6px no-repeat;
    user-select: none;
}

.ci-azar::before {
    inset: 1px;
    border: 2px solid var(--gold);
    border-radius: 5px;
    user-select: none;
}

.ci-azar::after {
    inset: 5px;
    background: radial-gradient(circle, var(--gold) 1.7px, transparent 2.2px) 0 0/6px 6px no-repeat, radial-gradient(circle, var(--gold) 1.7px, transparent 2.2px) 50% 50%/6px 6px no-repeat, radial-gradient(circle, var(--gold) 1.7px, transparent 2.2px) 100% 100%/6px 6px no-repeat;
    user-select: none;
}

.ci-divertidas::before {
    inset: 1px;
    border: 2px solid var(--gold);
    border-radius: 50%;
    background: radial-gradient(circle, var(--gold) 1.5px, transparent 2px) 3px 4px/5px 5px no-repeat, radial-gradient(circle, var(--gold) 1.5px, transparent 2px) 9px 4px/5px 5px no-repeat;
    user-select: none;
}

.ci-divertidas::after {
    left: 6px;
    top: 11px;
    width: 6px;
    height: 3px;
    border: 2px solid var(--gold);
    border-top: 0;
    border-radius: 0 0 8px 8px;
    user-select: none;
}

.lista,
.lista-p {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
    gap: 10px;
    user-select: none;
}

.lista:empty {
    display: flex;
    min-height: 80px;
    border: 1px dashed #4a4326;
    border-radius: 14px;
    align-items: center;
    justify-content: center;
    user-select: none;
}

.lista:empty::after {
    content: "Soltá una app acá";
    color: #7a7355;
    font-size: .78rem;
    user-select: none;
}

.app {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 7px;
    background: linear-gradient(180deg, #232323, #191919);
    border: 1px solid #2d2d2d;
    border-radius: 16px;
    padding: 16px 8px 10px;
    user-select: none;
    -webkit-user-select: none;
    transition: border-color .15s, transform .15s, box-shadow .15s
}

.app:hover {
    border-color: var(--gold);
    transform: translateY(-3px);
    box-shadow: 0 10px 22px rgba(0, 0, 0, .45);
    user-select: none;
}

.app.moviendo {
    opacity: .3;
    user-select: none;
}

.app.ghost {
    position: fixed;
    z-index: 200;
    pointer-events: none;
    border-color: var(--gold);
    box-shadow: 0 16px 34px rgba(0, 0, 0, .65);
    margin: 0;
    transform: none;
    user-select: none;
}

body.arrastrando {
    cursor: grabbing;
    user-select: none;
    -webkit-user-select: none
}

.grip {
    position: absolute;
    top: 7px;
    left: 7px;
    width: 12px;
    height: 12px;
    cursor: grab;
    touch-action: none;
    color: #8a7a3c;
    opacity: .75;
    z-index: 2;
    background: radial-gradient(circle, currentColor 1.3px, transparent 1.8px) 0 0/6px 6px;
    user-select: none;
}

.grip::before {
    content: "";
    position: absolute;
    inset: -9px;
    user-select: none;
}

.grip:hover {
    color: var(--gold2);
    opacity: 1;
    user-select: none;
}

.app .app-l,
.app .app-l:visited {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 0;
    color: #f5f5f5;
    text-align: center;
    text-decoration: none;
    user-select: none;
}

.app a.app-l:hover {
    background: none;
    color: var(--gold2);
    user-select: none;
}

.app .app-l.off {
    color: #8d8d8d;
    user-select: none;
}

.app .app-l.off .ico {
    filter: grayscale(1);
    opacity: .55;
    user-select: none;
}

.ico {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 56px;
    height: 56px;
    border-radius: 16px;
    overflow: hidden;
    font: bold 1.7rem Georgia, "Times New Roman", serif;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, .35);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .28), 0 6px 14px rgba(0, 0, 0, .4);
    user-select: none;
}

.ico img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    -webkit-user-drag: none;
    user-select: none;
}

.nm {
    display: block;
    font-size: .78rem;
    line-height: 1.2;
    font-weight: bold;
    word-break: break-word;
    user-select: none;
}

.nm small {
    display: block;
    font-size: .62rem;
    font-weight: normal;
    color: #9a9a9a;
    user-select: none;
}

.tags {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 3px;
    user-select: none;
}

.tags .etiqueta {
    margin: 0;
    font-size: .52rem;
    padding: 2px 5px;
    white-space: nowrap;
    border-radius: 5px;
    user-select: none;
}

/* Vista en lista (la de antes de las tarjetas): mismas categorías y paneles, sin grillas */
body.vista-lista .lista,
body.vista-lista .lista-p {
    display: flex;
    flex-direction: column;
    gap: 7px;
    user-select: none;
}

body.vista-lista .lista:empty {
    min-height: 46px;
    border-radius: 10px;
    user-select: none;
}

body.vista-lista .app {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    gap: 6px 10px;
    background: #202020;
    border-radius: 10px;
    padding: 11px 12px;
    font-size: .95rem;
    user-select: none;
}

body.vista-lista .app:hover {
    transform: none;
    box-shadow: none;
    background: #242220;
    user-select: none;
}

body.vista-lista .grip {
    position: relative;
    top: auto;
    left: auto;
    flex: none;
    width: 14px;
    height: 21px;
    margin-right: 4px;
    opacity: 1;
    background: radial-gradient(circle, currentColor 1.6px, transparent 2.1px) 0 0/7px 7px;
    user-select: none;
}

body.vista-lista .acc-b {
    padding: 2px 16px 18px;
    user-select: none;
}

body.vista-lista .flat {
    padding: 6px 16px 18px;
    user-select: none;
}

body.vista-lista .grip::before {
    inset: -8px -6px;
    user-select: none;
}

body.vista-lista .app .app-l,
body.vista-lista .app .app-l:visited {
    flex: 1 1 auto;
    width: auto;
    flex-direction: row;
    align-items: center;
    gap: 0;
    text-align: left;
    user-select: none;

}

body.vista-lista .ico {
    display: none;
    user-select: none;
}

body.vista-lista .nm {
    font-size: .95rem;
    font-weight: normal;
    user-select: none;
}

body.vista-lista .nm small {
    display: inline;
    font-size: inherit;
    font-weight: inherit;
    color: inherit;
    user-select: none;
}

body.vista-lista .tags {
    justify-content: flex-start;
    gap: 4px;
    user-select: none;
}

body.vista-lista .tags .etiqueta {
    font-size: .62rem;
    padding: 3px 7px;
    user-select: none;
}
.rep-btn {
    background: none;
    border: 1px solid #3a3a3a;
    color: #9a9a9a;
    border-radius: 6px;
    padding: 2px 8px;
    font: .6rem Verdana, sans-serif;
    cursor: pointer;
    margin-top: 4px;
}

.rep-btn:hover {
    border-color: var(--gold);
    color: var(--gold2);
}

body.vista-lista .rep-btn {
    margin: 0 0 0 auto;
    font-size: .7rem;
    padding: 4px 10px;
}
.et-proximo {
    background: rgb(28, 65, 167);
    user-select: none;
}

.grp {
    margin-top: 16px;
    user-select: none;
}

.grp-h {
    margin: 0 0 8px;
    user-select: none;
}

.grp-h .etiqueta {
    margin: 0 6px 0 0;
    font-size: .74rem;
    user-select: none;
}

.grp-h.txt {
    font-size: .85rem;
    color: #aaa;
    user-select: none;
}

.p-no {
    color: #bbb;
    font-family: Verdana, sans-serif;
    font-size: .9rem;
    padding: 20px 4px;
    user-select: none;
}

.linkdemail {
    color: rgb(0, 247, 255) !important;
    text-decoration: underline !important;
    user-select: none;
}

.linkdemail:hover {
    color: rgb(0, 183, 255) !important;
    background-color: #000000 !important;
    user-select: none;
}

.p-gear {
    display: none;
    position: fixed;
    top: 82px;
    right: 16px;
    z-index: 50;
    width: 42px;
    height: 42px;
    padding: 0;
    border-radius: 50%;
    background: #1c1c1c;
    border: 1px solid var(--line);
    color: var(--gold2);
    cursor: pointer;
    align-items: center;
    justify-content: center;
    transition: transform .3s, border-color .2s;
    user-select: none;
}

body.prem .p-gear {
    display: flex;
    user-select: none;
}

.p-gear:hover {
    border-color: var(--gold);
    transform: rotate(60deg);
    user-select: none;
}

.p-gear svg {
    width: 22px;
    height: 22px;
    stroke: currentColor;
    fill: none;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    user-select: none;
}

.pm-ov {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(0, 0, 0, .62);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    display: flex;
    justify-content: flex-end;
    opacity: 0;
    transition: opacity .2s;
    user-select: none;
}

.pm-ov.on {
    opacity: 1;
    user-select: none;
}

.pm-panel {
    width: min(410px, 100%);
    height: 100%;
    box-sizing: border-box;
    overflow: auto;
    background: linear-gradient(180deg, #1a1a1a, #0e0e0e);
    border-left: 1px solid var(--line);
    padding: 16px 22px 30px;
    font-family: Verdana, "Open Sans", sans-serif;
    color: #fff;
    transform: translateX(40px);
    transition: transform .25s;
    user-select: none;
}

.pm-ov.on .pm-panel {
    transform: none;
    user-select: none;
}

.pm-back {
    background: none;
    border: 0;
    color: var(--gold2);
    font: inherit;
    font-size: .9rem;
    cursor: pointer;
    padding: 8px 0;
    user-select: none;
}

.pm-back:hover {
    color: #fff;
    user-select: none;
}

.pm-arr {
    display: inline-block;
    width: 8px;
    height: 8px;
    border: solid currentColor;
    border-width: 0 0 2px 2px;
    transform: rotate(45deg);
    margin-right: 10px;
    vertical-align: 1px;
    user-select: none;
}

.pm-panel h2 {
    font-family: "Times New Roman", Times, serif;
    font-size: 1.7rem;
    margin: 10px 0 6px;
    color: #fff;
    user-select: none;
}

.pm-row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 17px 0;
    border-bottom: 1px solid #272727;
    cursor: pointer;
    user-select: none;
}

.pm-row b {
    font-size: .92rem
}

.pm-row small {
    display: block;
    color: #9a9a9a;
    font-size: .72rem;
    line-height: 1.45;
    margin-top: 4px;
    font-weight: normal;
    user-select: none;
}

.sw {
    -webkit-appearance: none;
    appearance: none;
    flex: none;
    margin: 0 0 0 auto;
    width: 46px;
    height: 26px;
    border-radius: 13px;
    background: #3b3b3b;
    position: relative;
    cursor: pointer;
    border: 0;
    transition: background .2s;
    user-select: none;
}

.sw::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #d8d8d8;
    transition: left .2s;
    user-select: none;
}

.sw:checked {
    background: linear-gradient(135deg, #f1d98a, #b8901f);
    user-select: none;
}

.sw:checked::after {
    left: 23px;
    background: #fff;
    user-select: none;
}

.sw:focus-visible {
    outline: 2px solid var(--gold2);
    outline-offset: 2px;
    user-select: none;
}

.pm-view {
    padding: 17px 0;
    border-bottom: 1px solid #272727;
    user-select: none;
}

.pm-view>b {
    font-size: .92rem;
    user-select: none;
}

.pm-view>small {
    display: block;
    color: #9a9a9a;
    font-size: .72rem;
    line-height: 1.45;
    margin: 4px 0 6px;
    font-weight: normal;
    user-select: none;
}

.pm-opt {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    box-sizing: border-box;
    text-align: left;
    background: #161616;
    border: 1px solid #2b2b2b;
    border-radius: 10px;
    padding: 11px 12px;
    margin-top: 8px;
    color: #fff;
    font: inherit;
    cursor: pointer;
    transition: border-color .15s, background .15s;
    user-select: none;
}

.pm-opt:hover {
    border-color: #4a4326;
    user-select: none;
}

.pm-opt b {
    font-size: .84rem;
    user-select: none;
}

.pm-opt small {
    display: block;
    color: #9a9a9a;
    font-size: .68rem;
    line-height: 1.4;
    margin-top: 2px;
    font-weight: normal;
    user-select: none;
}

.pm-opt .rd {
    flex: none;
    width: 16px;
    height: 16px;
    box-sizing: border-box;
    border-radius: 50%;
    border: 2px solid #5a5a5a;
    user-select: none;
}

.pm-opt.on {
    border-color: var(--gold);
    background: rgba(212, 175, 55, .08);
    user-select: none;
}

.pm-opt.on .rd {
    border-color: var(--gold);
    background: radial-gradient(circle, var(--gold) 3.5px, transparent 4px);
    user-select: none;
}

.pm-opt:focus-visible {
    outline: 2px solid var(--gold2);
    outline-offset: 2px;
    user-select: none;
}

.pm-reset {
    margin-top: 22px;
    width: 100%;
    background: none;
    border: 1px solid var(--line);
    color: var(--gold2);
    border-radius: 10px;
    padding: 12px;
    font: inherit;
    font-size: .85rem;
    cursor: pointer;
    user-select: none;
}

.pm-reset:hover {
    background: rgba(212, 175, 55, .1);
    user-select: none;
}

/* ===== Carteles de aviso (arrastrables, con X hecha en CSS) ===== */
#pCart {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    padding: 0 12px 12px;
    pointer-events: none;
    user-select: none;
}

.cartel {
    position: relative;
    pointer-events: auto;
    box-sizing: border-box;
    max-width: min(330px, calc(100vw - 24px));
    padding: 11px 40px 11px 14px;
    font: .78rem/1.5 Verdana, "Open Sans", sans-serif;
    color: #fff;
    background: rgba(20, 20, 20, .95);
    border: 1px solid var(--line);
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, .5);
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    animation: pIn .25s ease
}

.cartel.suelto {
    position: fixed;
    margin: 0;
    z-index: 55;
    user-select: none;
}

.cartel.arr {
    cursor: grabbing;
    border-color: var(--gold);
    box-shadow: 0 16px 34px rgba(0, 0, 0, .65);
    user-select: none;
}

.cartel a,
.cartel a:visited {
    color: #4da3ff;
    text-decoration: underline;
    font-weight: bold;
    padding: 0;
    user-select: none;
}

.cartel a:hover {
    background: none;
    color: #8cc4ff;
    user-select: none;
}

.c-x {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 1.5px solid var(--gold);
    border-radius: 50%;
    background: none;
    cursor: pointer;
    transition: transform .3s, background .2s;
    user-select: none;
}

.c-x::before,
.c-x::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 10px;
    height: 2px;
    margin: -1px 0 0 -5px;
    border-radius: 2px;
    background: var(--gold2);
    transition: background .2s;
    user-select: none;
}

.c-x::before {
    transform: rotate(45deg);
    user-select: none;
}

.c-x::after {
    transform: rotate(-45deg);
    user-select: none;
}

.c-x:hover {
    transform: rotate(90deg);
    background: var(--gold);
    user-select: none;
}

.c-x:hover::before,
.c-x:hover::after {
    background: #111;
    user-select: none;
}

.c-x:focus-visible {
    outline: 2px solid var(--gold2);
    outline-offset: 2px;
    user-select: none;
}

/* Panel de contacto */
.pml-ov {
    position: fixed;
    inset: 0;
    z-index: 130;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
    box-sizing: border-box;
    background: rgba(0, 0, 0, .7);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    user-select: none;
}

.pml-card {
    width: min(400px, 100%);
    box-sizing: border-box;
    background: #141414;
    border: 1px solid #3a3a3a;
    border-top: 3px solid var(--gold);
    border-radius: 14px;
    padding: 26px 22px 20px;
    box-shadow: 0 26px 70px rgba(0, 0, 0, .8);
    font-family: Verdana, "Open Sans", sans-serif;
    color: #fff;
    animation: pIn .25s ease;
    user-select: none;
}

.pml-card h3 {
    margin: 0 0 10px;
    font-family: "Times New Roman", Times, serif;
    font-size: 1.5rem;
    line-height: 1.2;
    user-select: none;
}

.pml-card p {
    margin: 0 0 18px;
    font-size: .85rem;
    line-height: 1.6;
    color: #bdbdbd;
    word-break: break-word;
    user-select: none;
}

.pml-btn {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 13px 12px;
    margin-top: 9px;
    border-radius: 8px;
    background: #000;
    color: #fff;
    border: 1px solid #4a4a4a;
    font: 1rem Georgia, "Times New Roman", serif;
    cursor: pointer;
    transition: background-color .15s, color .15s;
    user-select: none;
}

.pml-btn:hover {
    background: #fff;
    color: #000;
    user-select: none;
}

.pml-no {
    background: #8c8c8c;
    color: #000;
    border-color: #8c8c8c;
    user-select: none;
}

.pml-no:hover {
    background: #d2d2d2;
    user-select: none;
}

.pml-btn:focus-visible {
    outline: 2px solid var(--gold2);
    outline-offset: 2px;
    user-select: none;
}

@media (max-width:600px) {
    .p-gear {
        position: fixed;
        top: 70px;
        right: 10px;
        width: 38px;
        height: 38px;
        user-select: none;
    }

    body.prem .titulo,
    body.prem .bienvenida {
        padding-right: 46px;
        user-select: none;
    }

    .badge-prem {
        font-size: 11px;
        margin: 6px 0 0;
        user-select: none;
    }

    .bienvenida {
        font-size: .95rem;
        user-select: none;
    }

    .pm-panel {
        padding: 14px 18px 26px;
        user-select: none;
    }

    .c-x {
        width: 28px;
        height: 28px;
        user-select: none;
    }

    .cartel {
        font-size: .76rem;
        user-select: none;
    }

    .acc-b {
        padding: 2px 10px 14px;
        user-select: none;
    }

    .flat {
        padding: 6px 10px 14px;
        user-select: none;
    }

    .lista,
    .lista-p {
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
        user-select: none;
    }

    .app {
        padding: 14px 3px 8px;
        border-radius: 14px;
        gap: 6px;
        user-select: none;
    }

    .grip {
        top: 5px;
        left: 5px;
        user-select: none;
    }

    .ico {
        width: 48px;
        height: 48px;
        border-radius: 14px;
        font-size: 1.4rem;
        user-select: none;
    }

    .nm {
        font-size: .66rem;
        user-select: none;
    }

    .nm small {
        font-size: .54rem;
        user-select: none;
    }

    .tags .etiqueta {
        font-size: .46rem;
        padding: 2px 4px;
        user-select: none;
    }
}

@media (max-width:340px) {

    .lista,
    .lista-p {
        grid-template-columns: repeat(3, 1fr);
        user-select: none;
    }
}

@media (prefers-reduced-motion:reduce) {

    .acc-b,
    .pm-ov,
    .pm-panel,
    .p-gear,
    .cartel,
    .c-x {
        animation: none !important;
        transition: none !important;
        user-select: none;
    }
}
    /* ===================== FIX MÓVIL: GRID DE APPS ===================== */

/* Las cards nunca pueden forzar el ancho de su columna */
.lista > *,
.lista-p > *,
.app {
    min-width: 0;
    box-sizing: border-box;
}

#pPremium {
    max-width: 840px;   /* el valor original: da las 7 columnas en PC */
    box-sizing: border-box;
}

.acc,
.acc-b,
.flat {
    max-width: 100%;
    box-sizing: border-box;
}

@media (max-width: 600px) {

    /* 3 columnas que SÍ se pueden achicar (minmax(0,1fr)) */
    .lista,
    .lista-p {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
    }

    /* Las etiquetas pueden bajar de renglón en vez de ensanchar la card */
    .tags .etiqueta {
        white-space: normal;
        text-align: center;
        line-height: 1.2;
        max-width: 100%;
        overflow-wrap: anywhere;
    }

    .nm {
        overflow-wrap: anywhere;
    }

    /* Estrellitas de valoración: que no se salgan de la card */
    .app * {
        max-width: 100%;
    }

    /* Que nada fuerce el ancho de la página */
    html, body {
        max-width: 100%;
        overflow-x: hidden;
    }
}

/* Pantallas muy chicas: 2 columnas */
@media (max-width: 340px) {
    .lista,
    .lista-p {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}
    /* ===== Apps por fila (opción de Configuración) ===== */
.pm-cols { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.pm-col {
    min-width: 44px; padding: 9px 12px;
    background: #161616; border: 1px solid #2b2b2b; border-radius: 10px;
    color: #fff; font: inherit; font-size: .85rem; cursor: pointer;
    transition: border-color .15s, background .15s;
}
.pm-col:hover { border-color: #4a4326; }
.pm-col.on { border-color: var(--gold); background: rgba(212, 175, 55, .08); }
.pm-col:focus-visible { outline: 2px solid var(--gold2); outline-offset: 2px; }

/* Columnas elegidas por el usuario (le gana al repeat de .lista) */
body.cols-custom .lista,
body.cols-custom .lista-p {
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
}
body.cols-muydenso .estrellas { font-size: 12px !important; gap: 0 !important; }

/* Con muchas columnas en celular, las tarjetas se compactan para que nada se desborde */
@media (max-width: 600px) {
    body.cols-denso .estrellas { font-size: 11px !important; gap: 0 !important; }
    body.cols-denso .ico { width: 40px; height: 40px; font-size: 1.1rem; border-radius: 12px; }
    body.cols-denso .nm { font-size: .6rem; }
    body.cols-denso .nm small { font-size: .5rem; }
    body.cols-denso .tags .etiqueta { font-size: .42rem; padding: 2px 3px; }
}
 /* ===== INTERFAZ OPTIMIZADA ===== */
body.vista-optimizada #pichisoft-topbar,
body.vista-optimizada .pf-footer,
body.vista-optimizada #psc-btn,
body.vista-optimizada #pf-share-btn,
body.vista-optimizada .p-gear { display: none !important; }

/* Barra de íconos */
#ps-obar { display: none; }
body.vista-optimizada #ps-obar {
    display: flex; flex-wrap: wrap; align-items: center; gap: 2px;
    width: fit-content; max-width: calc(100% - 190px);
    margin: 0 0 8px; padding: 4px;
    background: linear-gradient(180deg, rgba(30,30,30,.96), rgba(14,14,14,.96));
    border: 1px solid var(--line, rgba(212,175,55,.35)); border-radius: 12px;
    box-shadow: 0 6px 18px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.05);
    position: relative; z-index: 75; user-select: none; -webkit-user-select: none;
}
.ps-ob-b {
    position: relative; width: 34px; height: 34px; padding: 0; margin: 0;
    display: inline-flex; align-items: center; justify-content: center;
    background: transparent; border: 0; border-radius: 9px; cursor: pointer;
    transition: background .15s, transform .15s;
}
.ps-ob-b:hover, .ps-ob-b:focus-visible { z-index: 10; }
.ps-ob-b i {
    width: 19px; height: 19px; display: block;
    background: var(--gold2, #f1d98a);
    -webkit-mask: var(--ic) center / contain no-repeat; mask: var(--ic) center / contain no-repeat;
    transition: background .15s, filter .15s;
}
.ps-ob-b:hover { background: color-mix(in srgb, var(--gold, #d4af37) 18%, transparent); transform: translateY(-1px); }
.ps-ob-b:hover i { background: #fff; filter: drop-shadow(0 0 4px var(--gold, #d4af37)); }
.ps-ob-b:focus-visible { outline: 2px solid var(--gold2, #f1d98a); outline-offset: 1px; }
.ps-ob-b::after {
    content: attr(data-tip); position: absolute; top: calc(100% + 8px); left: 50%;
    transform: translate(-50%, -3px); background: #111; color: var(--gold2, #f1d98a);
    border: 1px solid var(--gold, #d4af37); border-radius: 6px; padding: 4px 9px;
    font: bold .68rem Verdana, sans-serif; white-space: nowrap;
    opacity: 0; pointer-events: none; transition: opacity .15s, transform .15s;
    box-shadow: 0 8px 20px rgba(0,0,0,.65); z-index: 85;
}
.ps-ob-b:hover::after, .ps-ob-b:focus-visible::after { opacity: 1; transform: translate(-50%, 0); }
.ps-ob-b:first-child::after { left: 0; transform: translate(0, -3px); }
.ps-ob-b:first-child:hover::after, .ps-ob-b:first-child:focus-visible::after { transform: translate(0, 0); }
.ps-ob-s {
    width: 1px; height: 20px; margin: 0 5px;
    background: linear-gradient(transparent, var(--line-s, rgba(212,175,55,.55)), transparent);
}

/* Título centrado con brillo */
body.vista-optimizada h1.titulo {
    display: flex; flex-direction: column; align-items: center; text-align: center;
    padding-right: 0 !important;
    margin: 6px 0 4px; font-size: clamp(1.65rem, 7.5vw, 2.6rem); line-height: 1.1; letter-spacing: 1.5px;
    background: linear-gradient(100deg, var(--gold, #d4af37) 0%, var(--gold2, #f1d98a) 22%, #fff 38%, var(--gold2, #f1d98a) 52%, var(--gold, #d4af37) 74%, var(--gold2, #f1d98a) 100%);
    background-size: 220% 100%;
    -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 2px 0 rgba(0,0,0,.6)) drop-shadow(0 0 14px color-mix(in srgb, var(--gold, #d4af37) 45%, transparent));
    animation: ps-brillo 7s linear infinite;
}
@keyframes ps-brillo { 0% { background-position: 120% 0; } 100% { background-position: -100% 0; } }
@media (prefers-reduced-motion: reduce) { body.vista-optimizada h1.titulo { animation: none; } }
body.vista-optimizada h1.titulo .by { display: none; }

/* VERSIÓN PREMIUM debajo del título */
body.vista-optimizada h1.titulo .badge-prem {
    display: inline-block; margin: 8px 0 0; padding: 3px 11px;
    font-size: .62rem; letter-spacing: .1em; color: #1a1405;
    background: linear-gradient(135deg, var(--gold2, #f1d98a), var(--gold, #d4af37) 60%, var(--gold, #d4af37));
    box-shadow: 0 2px 10px color-mix(in srgb, var(--gold, #d4af37) 40%, transparent);
}

/* ·BY PICHISOFT + descripción */
body.vista-optimizada #pPremium > .bienvenida {
    display: flex !important; flex-wrap: wrap; align-items: baseline; justify-content: flex-start;
    gap: 4px 16px; max-width: none; margin: 8px 0 16px; padding: 0 4px !important;
    position: relative; z-index: 2;
    font: .76rem/1.5 ui-monospace, "SF Mono", "Cascadia Code", "JetBrains Mono", Menlo, Consolas, "Courier New", monospace;
    color: #b8b8b8; text-align: left;
}
body.vista-optimizada #pPremium > .bienvenida::before {
    content: "·BY PICHISOFT";
    display: inline-block;
    font: bold .78rem ui-monospace, "SF Mono", "Cascadia Code", "JetBrains Mono", Menlo, Consolas, "Courier New", monospace;
    letter-spacing: .16em; color: #8c8c8c; white-space: nowrap; flex: none;
}
body.vista-optimizada #pPremium > .bienvenida[hidden] {
    font-size: 0; line-height: 0; gap: 0; margin: 6px 0 12px;
}

/* Tarjetas */
@media (min-width: 601px) {
    body.vista-optimizada:not(.cols-custom) .lista,
    body.vista-optimizada:not(.cols-custom) .lista-p {
        grid-template-columns: repeat(auto-fill, minmax(136px, 1fr)); gap: 12px;
    }
    body.vista-optimizada .ico { width: 62px; height: 62px; border-radius: 18px; }
}
body.vista-optimizada .app {
    min-height: 160px; padding: 20px 10px 12px; gap: 8px; border-radius: 18px; overflow: hidden;
    background:
        radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--gold, #d4af37) 11%, transparent), transparent 60%),
        linear-gradient(180deg, #252525, #151515);
    border: 1px solid #2f2f2f;
    box-shadow: 0 4px 14px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.05);
}
body.vista-optimizada .app::before {
    content: ""; position: absolute; left: 18%; right: 18%; top: 0; height: 2px; pointer-events: none;
    background: linear-gradient(90deg, transparent, var(--gold, #d4af37), transparent); opacity: .55;
}
body.vista-optimizada .app:hover {
    border-color: var(--gold, #d4af37);
    box-shadow: 0 12px 26px rgba(0,0,0,.5), 0 0 18px color-mix(in srgb, var(--gold, #d4af37) 28%, transparent);
}
body.vista-optimizada .grip { top: 9px; left: 9px; }
body.vista-optimizada .nm { font-size: .86rem; }
body.vista-optimizada .nm small { font-size: .6rem; letter-spacing: .16em; text-transform: uppercase; color: var(--gold, #d4af37); opacity: .85; }
body.vista-optimizada .app > .tags { align-self: center; justify-content: center; max-width: 100%; }

/* Ajustes específicos para tablets y celulares */
@media (max-width: 900px) {
    body.vista-optimizada #ps-obar { max-width: 100%; }
}
@media (max-width: 600px) {
    body.vista-optimizada #ps-obar {
        width: 100%; justify-content: center; box-sizing: border-box;
    }
    .ps-ob-b { width: 32px; height: 32px; }
    .ps-ob-b i { width: 17px; height: 17px; }
    /* Evita que los tooltips de los bordes se salgan de la pantalla en celular */
    .ps-ob-b:nth-child(-n+4)::after { left: 0; transform: translate(0, -3px); }
    .ps-ob-b:nth-child(-n+4):hover::after,
    .ps-ob-b:nth-child(-n+4):focus-visible::after { transform: translate(0, 0); }
    .ps-ob-b:nth-last-child(-n+4)::after { left: auto; right: 0; transform: translate(0, -3px); }
    .ps-ob-b:nth-last-child(-n+4):hover::after,
    .ps-ob-b:nth-last-child(-n+4):focus-visible::after { transform: translate(0, 0); }

    body.vista-optimizada #pPremium > .bienvenida {
        flex-direction: column; align-items: center; text-align: center; gap: 4px;
    }
    body.vista-optimizada .app {
        min-height: 126px; padding: 15px 4px 10px; gap: 6px; border-radius: 14px;
    }
    body.vista-optimizada .nm { font-size: .72rem; }
}

`;

    /* ------------------------------ DATOS ------------------------------ */
    const B = 'https://pichisoft.cc';
    const MAIL = 'contacto@pichisoft.cc';
    /* Logo de todas las apps: se toma del ícono de la pestaña (<link rel="icon">) de la página.
       Si alguna app necesita otro, poné i:'ruta/imagen.png' en esa app dentro de APPS. */
    const LOGO = (document.querySelector('link[rel~="icon"]') || {}).href || '';
    const TAGS = {
        nuevo: ['NUEVO', 'et-nuevo'], actualizado: ['ACTUALIZADO', 'et-actualizado'], beta: ['BETA', 'et-beta'],
        cancelado: ['ELIMINADA' /*en realidad es 'CANCELADO', lo cambié temporalmente para apps eliminadas*/, 'et-cancelado'], ultimos: ['DISPONIBLE HASTA EL 10 DE NOVIEMBRE DE 2026', 'et-ultimos'],
        actcancelada: ['ACTUALIZACIÓN CANCELADA', 'et-act-cancelada'], mantenimiento: ['EN MANTENIMIENTO', 'et-mantenimiento'],
        premium: ['VERSIÓN PREMIUM', 'et-premium'], proximo: ['PRÓXIMAMENTE', 'et-proximo']
    };
    /* Para ponerle un prefijo a una app, agregá su clave en "t": ej. t:['beta'] */
    const APPS = [
        { n: 'PichonAlarm', u: 'pichonalarm' },
        { n: 'PichonBirthday', u: 'pichonbirthday' },
        { n: 'PichonCalc', u: 'pichoncalc' },
        { n: 'PichonCalendar', u: 'pichoncalendar' },
        { n: 'PichonChess', u: 'pichonchess' },
        { n: 'PichonCode', u: 'pichoncode' },
        { n: 'PichonDestiny', u: 'pichondestiny' },
        { n: 'PichonDocs', u: 'pichondocs' },
        { n: 'PichonFood', u: 'pichonfood' },
        { n: 'PichonList', u: 'pichonlist' },
        { n: 'PichonMan', u: 'pichman' },
        { n: 'PichonMorse', u: 'pichonmorse' },
        { n: 'PichonOlympus', t: ['proximo'] },
        { n: 'PichonOpinion', u: 'pichonopinion' },
        { n: 'PichonPaint', u: 'pichonpaint' },
        { n: 'PichonPass', u: 'pichonpass' },
        { n: 'PichonPush', u: 'pichonpush' },
        { n: 'PichonRandom', u: 'pichonrandom' },
        { n: 'PichonSnake', u: 'pichonsnake' },
        { n: 'PichonTraffic', u: 'pichontraffic' },
        { n: 'PichonWatch', u: 'pichonwatch' },
        { n: 'PichonWeather', u: 'pichonweather' }
    ];
    APPS.forEach(a => a.t = a.t || []);
    const MAP = Object.fromEntries(APPS.map(a => [a.n, a]));
    const CATS = [
        { id: 'utiles', nombre: 'Herramientas', apps: ['PichonCode', 'PichonDocs', 'PichonList', 'PichonPass', 'PichonWeather', 'PichonCalc', 'PichonCalendar', 'PichonOpinion', 'PichonPaint', 'PichonAlarm'] },
        { id: 'juegos', nombre: 'Juegos', apps: ['PichonSnake', 'PichonChess', 'PichonTraffic', 'PichonPush', 'PichonMan'] },
        { id: 'azar', nombre: 'Azar', apps: ['PichonDestiny', 'PichonRandom'] },
        { id: 'divertidas', nombre: 'Diversión', apps: ['PichonBirthday', 'PichonFood', 'PichonMorse', 'PichonWatch'] }
    ];
    const has = (a, k) => a.t.includes(k);
    const GR = [
        [['nuevo', 'actualizado'], a => has(a, 'nuevo') && has(a, 'actualizado')],
        [['nuevo'], a => has(a, 'nuevo') && !has(a, 'actualizado')],
        [['actualizado'], a => has(a, 'actualizado') && !has(a, 'nuevo')],
        [['beta'], a => has(a, 'beta')],
        [['premium'], a => has(a, 'premium')],
        [['ultimos'], a => has(a, 'ultimos')],
        [['mantenimiento'], a => has(a, 'mantenimiento')],
        [['proximo'], a => has(a, 'proximo')],
        [['cancelado'], a => has(a, 'cancelado')],
        [['actcancelada'], a => has(a, 'actcancelada')],
        [[], a => !a.t.length]
    ];

    /* Carteles de aviso: "solo" limita quién lo ve (invitado = sin cuenta, premium = con cuenta) */
    const CARTELES = [
        { id: 'reg', solo: 'invitado', html: 'Ya está disponible nuestra versión premium para PichonApps. ¿Quiere obtenerla? Hágase una cuenta, en esta misma app, apretando el botón "Ingresar".' },
        { id: 'con', html: '<a data-mail href="#" role="button">¿Tiene una duda?→ Comuníquese con nosotros.</a>' }
    ];

    /* ------------------------------ ESTADO ------------------------------ */
    let cfg = { orden: true, blank: true, buscador: true, carteles: true, ocultarBienvenida: false, columnas: 0, vista: 'tarjetas', animaciones: true, cartelGanaste: true, sinDorado: false };
    let lay = { cats: {}, flat: [] };
    const abierto = {};
    const cerrados = new Set(), pos = {};

    // NUEVO: Clave para guardar los carteles cerrados por invitados
    const LS_CERRADOS_KEY = 'pichonapps-carteles-cerrados';
    function getCerradosLS() {
        try { return JSON.parse(localStorage.getItem(LS_CERRADOS_KEY)) || []; } catch { return []; }
    }
    function saveCerradoLS(id) {
        try {
            const arr = getCerradosLS();
            if (!arr.includes(id)) {
                arr.push(id);
                localStorage.setItem(LS_CERRADOS_KEY, JSON.stringify(arr));
            }
        } catch { }
    }

    const getD = (k, d) => { try { const v = Pichisoft.getData('PichonApps', k, d); return v == null ? d : v; } catch { return d; } };
    const setD = (k, v) => { try { Pichisoft.setData('PichonApps', k, v); } catch (e) { console.error(e); } };



    /* NUEVO: helpers de datos POR DISPOSITIVO (no se sincronizan entre celular/PC).
       La primera vez que se abra con este código, migramos lo que hubiera en el
       sistema sincronizado para no perder la config actual. A partir de ahí, cada
       dispositivo guarda la suya. */
    const getDev = (k, d) => {
        try {
            const raw = localStorage.getItem('dev:PichonApps:' + k);
            if (raw !== null) { const v = JSON.parse(raw); return v == null ? d : v; }
            const old = getD(k, null);
            if (old != null) { localStorage.setItem('dev:PichonApps:' + k, JSON.stringify(old)); return old; }
            return d;
        } catch (e) { return d; }
    };
    const setDev = (k, v) => { try { localStorage.setItem('dev:PichonApps:' + k, JSON.stringify(v)); } catch (e) { console.error(e); } };


    function cargarLay() {
        const sv = getD('layout', {}), usadas = new Set(), cats = {};
        CATS.forEach(c => {
            cats[c.id] = ((sv.cats && sv.cats[c.id]) || []).filter(n => MAP[n] && !usadas.has(n) && usadas.add(n));
        });
        CATS.forEach(c => c.apps.forEach(n => { if (MAP[n] && !usadas.has(n)) { usadas.add(n); cats[c.id].push(n); } }));
        const fu = new Set(), flat = (sv.flat || []).filter(n => MAP[n] && !fu.has(n) && fu.add(n));
        APPS.forEach(a => { if (!fu.has(a.n)) flat.push(a.n); });
        lay = { cats, flat };
    }

    /* ------------------------------ DOM ------------------------------ */
    function inyectar() {
        const st = document.createElement('style'); st.textContent = tint(CSS); document.head.appendChild(st);
        document.querySelector('h1.titulo').insertAdjacentHTML('beforeend', ' <span class="badge-prem">VERSIÓN PREMIUM</span>');
        const ul = document.querySelector('ul'); ul.id = 'dirClasico';
        ul.insertAdjacentHTML('afterend', `
<div id="pPremium">
  <p class="bienvenida">¡Hola! Bienvenido a PichonApps, nuestro directorio de aplicaciones y juegos que tanto te gustan de Pichisoft.</p>
  <div class="p-search" id="pSearch">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    <span class="p-pre">Pichon</span>
    <input id="pQ" type="text" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Destiny, Calc, Snake…" aria-label="Buscar apps de Pichon">
    <button class="p-clear" id="pClear" aria-label="Limpiar búsqueda" title="Limpiar">✕</button>
  </div>
  <div id="pBody"></div>
 <p class="p-no" id="pNo" hidden>No encontramos ninguna app con ese nombre. ¿Quiere sugerir una? <a class="linkdemail" id="pSug" href="https://mail.google.com/mail/?view=cm&fs=1&to=contacto@pichisoft.cc" target="_blank" rel="noopener">Cuéntenos</a>.</p>
</div>`);
        document.body.insertAdjacentHTML('beforeend', `<div id="pCart"></div>`);

        const pGear = document.createElement('button');
        pGear.id = 'pGear';
        pGear.setAttribute('aria-label', 'Configuración');
        // Nota: Quitamos el setAttribute('title', ...) para que no aparezca el cartel nativo.
        pGear.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:8px;background:transparent;border:none;padding:8px 12px;cursor:pointer;font:inherit;color:inherit;margin:0;';
        pGear.innerHTML = '<svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> <span>Configuración</span>';
        pGear.onclick = abrirConfig;

        const topbar = document.getElementById('pichisoft-topbar');
        if (topbar) {
            topbar.appendChild(pGear);
        } else {
            pGear.className = 'p-gear';
            pGear.innerHTML = '<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
            document.body.appendChild(pGear);
        }
        $('#pQ').oninput = e => {
            if (/^pichon/i.test(e.target.value)) e.target.value = e.target.value.replace(/^pichon\s*/i, '');
            filtrar();
        };
        const clearBtn = document.getElementById('pClear');
        if (clearBtn) {
            clearBtn.onclick = () => {
                $('#pQ').value = '';
                clearBtn.classList.remove('on');
                filtrar();
                $('#pQ').focus();
            };
        }
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') cerrarConfig();
        });

    }

    /* Etiquetas más cortas para que entren en la tarjeta (el texto completo queda en el tooltip) */
    const CORTO = { premium: 'PREMIUM', ultimos: 'ÚLTIMOS DÍAS', actcancelada: 'ACT. CANCELADA', mantenimiento: 'MANTENIMIENTO' };
    const hue = n => [...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
    function reportarApp(a) {
        const user = (window.Pichisoft && Pichisoft.user && Pichisoft.user.name) || 'Usuario sin cuenta';
        const cuerpo = 'Hola, Equipo Pichisoft. Quiero reportar un problema en ' + a.n + '.\n\nQué pasó:\n\n\nQué esperaba que pasara:\n\n\n---\nApp: ' + a.n + '\nUsuario: ' + user + '\nNavegador: ' + navigator.userAgent;
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + MAIL + '&su=' + encodeURIComponent('Problema en ' + a.n) + '&body=' + encodeURIComponent(cuerpo), '_blank', 'noopener');
    }
    function botonReporte(a) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'rep-btn'; b.textContent = 'Reportar'; b.title = 'Reportar un problema en ' + a.n;
        b.onclick = e => { e.preventDefault(); e.stopPropagation(); reportarApp(a); };
        return b;
    }
    function item(a, drag) {
        const d = document.createElement('div'); d.className = 'app'; d.dataset.n = a.n;
        if (drag) {
            const g = document.createElement('span'); g.className = 'grip'; g.title = 'Arrastrar para ordenar';
            g.onpointerdown = e => arrastrar(e, d, g); d.append(g);
        }
        let l;
        if (a.u) {
            l = document.createElement('a');// Por esto:
            l.href = B + '/' + a.u + '.html';
            if (cfg.blank) { l.target = '_blank'; l.rel = 'noopener noreferrer'; }
        } else { l = document.createElement('span'); l.title = 'Próximamente'; }
        l.className = 'app-l' + (a.u ? '' : ' off');

        /* Ícono: el logo de Pichisoft (o a.i) y, si no se puede cargar, una inicial sobre un color propio de cada app */
        const ic = document.createElement('span'); ic.className = 'ico'; ic.setAttribute('aria-hidden', 'true');
        const h = hue(a.n);
        ic.style.background = 'linear-gradient(145deg,hsl(' + h + ',68%,58%),hsl(' + ((h + 35) % 360) + ',62%,36%))';
        ic.textContent = a.n.charAt(6).toUpperCase();
        const src = a.i || LOGO;
        if (src) {
            const im = document.createElement('img'); im.alt = ''; im.loading = 'lazy'; im.draggable = false;
            im.onload = () => { ic.style.background = '#1a1a1a'; ic.style.color = 'transparent'; ic.style.textShadow = 'none'; };
            im.onerror = () => im.remove();
            im.src = src; ic.append(im);
        }
        const nm = document.createElement('span'); nm.className = 'nm';
        nm.innerHTML = '<small>Pichon</small>'; nm.append(a.n.slice(6));
        l.append(ic, nm); d.append(l);
        if (window.psBotonAyuda) d.append(psBotonAyuda(a.n, 'ps-ay-card'));
        if (a.t.length) {
            const t = document.createElement('span'); t.className = 'tags';
            a.t.forEach(k => {
                const s = document.createElement('span'); s.className = 'etiqueta ' + TAGS[k][1];
                s.textContent = cfg.vista === 'lista' ? TAGS[k][0] : (CORTO[k] || TAGS[k][0]); s.title = TAGS[k][0]; t.append(s);
            });
            d.append(t);
        }

        if (a.u) d.appendChild(botonReporte(a));

        // Agregar estrellas (solo si tiene URL, o sea, si no es "Próximamente")
        if (a.u) {
            const ratingBox = document.createElement('div');
            ratingBox.style.cssText = 'margin-top:6px;font-size:0.7rem;color:var(--gold);text-align:center;';

            // Mostrar promedio
            const promBox = document.createElement('div');
            ratingBox.appendChild(promBox);
            cargarRating(a.n, promBox);

            // Estrellas clickeables
            const stars = crearEstrellas(a.n, a.n);
            ratingBox.appendChild(stars);

            d.appendChild(ratingBox);
        }
        return d;
    }

    function acc(titulo, hijos, key, extra) {
        const a = document.createElement('div'); a.className = 'acc' + (extra ? ' ' + extra : '') + (abierto[key] ? ' open' : '');
        const h = document.createElement('button'); h.className = 'acc-h'; h.setAttribute('aria-expanded', !!abierto[key]);
        h.innerHTML = '<span aria-hidden="true"></span><span>' + titulo + '</span><span class="chev" aria-hidden="true"></span>';
        h.onclick = () => { abierto[key] = !abierto[key]; a.classList.toggle('open', abierto[key]); h.setAttribute('aria-expanded', abierto[key]); };
        const b = document.createElement('div'); b.className = 'acc-b'; b.append(...hijos);
        a.append(h, b); return a;
    }

    function catEl(c) {
        const s = document.createElement('section'); s.className = 'cat';
        const h = document.createElement('div'); h.className = 'cat-h';
        h.innerHTML = '<i class="ci ci-' + c.id + '" aria-hidden="true"></i><span>' + c.nombre + '</span>';
        const l = document.createElement('div'); l.className = 'lista'; l.dataset.cat = c.id;
        lay.cats[c.id].forEach(n => MAP[n] && l.append(item(MAP[n], true)));
        s.append(h, l); return s;
    }

    function prefijos() {
        const w = document.createElement('div');
        GR.forEach(([tags, fn]) => {
            const lst = APPS.filter(fn); if (!lst.length) return;
            const s = document.createElement('div'); s.className = 'grp';
            const h = document.createElement('div'); h.className = 'grp-h';
            if (tags.length) tags.forEach(k => { const c = document.createElement('span'); c.className = 'etiqueta ' + TAGS[k][1]; c.textContent = TAGS[k][0]; h.append(c); });
            else { h.classList.add('txt'); h.textContent = 'Sin prefijo'; }
            const l = document.createElement('div'); l.className = 'lista-p'; lst.forEach(a => l.append(item(a, false)));
            s.append(h, l); w.append(s);
        });
        return w;
    }

    /* Vistas: 'tarjetas' (grilla), 'lista' (categorías en filas, sin grilla) y 'clasica' (la lista simple de
       index.html). Sin cuenta solo existe la clásica; con cuenta se elige en Configuración. */
    /* ---- Barra de íconos de la Interfaz optimizada (cada botón hace click en el original) ---- */
    const OB_ICONS = {
        gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
        lang: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
        chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
        coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.6 0-2.7.9-2.7 2s1 1.7 2.7 2 2.7.9 2.7 2-1.1 2-2.7 2c-1.1 0-2-.4-2.5-1.2M12 6v2M12 16v2"/>',
        users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        faq: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
        rules: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 12h6M9 16h6"/>',
        terms: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
        lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        cookie: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01"/>',
        kbd: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
        term: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>'
    };
    const OB = [
        ['gear', 'Configuración', '#pGear', abrirConfig],
        ['lang', 'Traducir', '#psi-btn', () => { if (window.PichisoftIdiomas) window.PichisoftIdiomas.abrir(); }],
        ['chat', 'Mensajería', '#pichisoft-topbar button[aria-label="Mensajería"]'],
        null,
        ['share', 'Compartir', '#pf-share-btn'],
        ['coin', 'PichiCoins', '#psc-btn'],
        null,
        ['users', 'Sobre nosotros', '.pf-btn[data-pf="sobre"]'],
        ['faq', 'Preguntas frecuentes', '.pf-btn[data-pf="faq"]'],
        ['info', 'Información general', '.pf-btn[data-pf="info"]'],
        ['rules', 'Nuestras reglas', '.pf-btn[data-pf="reglas"]'],
        null,
        ['terms', 'Términos de uso', '.pf-btn[data-pf="terminos"]'],
        ['lock', 'Privacidad', '.pf-btn[data-pf="privacidad"]'],
        ['cookie', 'Cookies', '.pf-btn[data-pf="cookies"]'],
        ['kbd', 'Ayuda', '.pf-btn[data-pf="ayuda"]'],
        ['term', 'Consola', '#pf-consola']
    ];
    function montarBarraOpt() {
        if (document.getElementById('ps-obar')) return;
        const h1 = document.querySelector('h1.titulo'); if (!h1) return;
        const bar = document.createElement('div'); bar.id = 'ps-obar'; bar.setAttribute('translate', 'no');
        OB.forEach(o => {
            if (!o) { const s = document.createElement('span'); s.className = 'ps-ob-s'; bar.append(s); return; }
            const b = document.createElement('button'); b.type = 'button'; b.className = 'ps-ob-b';
            b.setAttribute('aria-label', o[1]); b.dataset.tip = o[1];
            const i = document.createElement('i'); i.setAttribute('aria-hidden', 'true');
            const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + OB_ICONS[o[0]] + '</svg>';
            i.style.setProperty('--ic', 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
            b.append(i);
            b.onclick = () => { if (o[3]) { o[3](); return; } const t = document.querySelector(o[2]); if (t) t.click(); };
            bar.append(b);
        });
        h1.before(bar);
    }

    /* Vistas: 'tarjetas' (grilla), 'lista' (categorías en filas, sin grilla) y 'clasica' (la lista simple de
       index.html). Sin cuenta solo existe la clásica; con cuenta se elige en Configuración. */
    function aplicarVista(prem) {
        document.body.classList.toggle('sin-dorado', !!prem && !!cfg.sinDorado);
        document.body.classList.toggle('vista-orig', !!prem && cfg.vista === 'clasica');
        document.body.classList.toggle('vista-lista', !!prem && cfg.vista === 'lista');
        document.body.classList.toggle('vista-optimizada', !!prem && cfg.vista === 'optimizada');

        // Limpiar restos de la barra de íconos si no estamos en la interfaz optimizada
        if (prem && cfg.vista === 'optimizada') {
            montarBarraOpt();
        } else {
            const bar = document.getElementById('ps-obar');
            if (bar) bar.remove();
        }

        document.querySelectorAll('#dirClasico a').forEach(a => {
            if (!prem || cfg.blank) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
            else { a.removeAttribute('target'); a.removeAttribute('rel'); }
        });
    }
    const COL_MIN = 2;
    const colMax = () => innerWidth <= 600 ? 5 : 8;

    function aplicarColumnas() {
        const b = document.body, n = +cfg.columnas || 0;
        const on = n > 0 && (cfg.vista === 'tarjetas' || cfg.vista === 'optimizada') && (!!Pichisoft.user || !!window.psPreviewPrem);
        b.classList.toggle('cols-custom', on);
        if (!on) {
            b.classList.remove('cols-denso', 'cols-muydenso');
            b.style.removeProperty('--cols');
            return;
        }
        const c = Math.max(COL_MIN, Math.min(colMax(), n));
        b.style.setProperty('--cols', c);
        b.classList.toggle('cols-denso', c >= 5 && c < 7);
        b.classList.toggle('cols-muydenso', c >= 7);
    }
    function render() {
        aplicarVista(true);
        aplicarColumnas();
        const bv = document.querySelector('.bienvenida');
        if (bv) bv.hidden = !!cfg.ocultarBienvenida;
        const root = $('#pBody'); root.innerHTML = '';
        $('#pSearch').hidden = !cfg.buscador;
        if (!cfg.buscador) $('#pQ').value = '';
        renderCarteles();
        if (cfg.orden) {
            const sub = acc('Apps ordenadas según su prefijo', [prefijos()], 'pre', 'sub');
            root.append(acc('Apps ordenadas', [...CATS.map(catEl), sub], 'ord'));
        } else {
            const f = document.createElement('section'); f.className = 'cat flat';
            const h = document.createElement('div'); h.className = 'cat-h'; h.textContent = 'Todas las apps';
            const l = document.createElement('div'); l.className = 'lista'; l.dataset.flat = '1';
            lay.flat.forEach(n => l.append(item(MAP[n], true)));
            f.append(h, l); root.append(f);
        }
        filtrar();
    }
    /* Arma el link de Gmail con asunto y mensaje ya escritos, según lo que se buscó */
    function actualizarSugerencia() {
        const a = document.getElementById('pSug');
        if (!a) return;

        // Lo que escribió el usuario en la barra (sin "Pichon"), con cada palabra en mayúscula inicial y sin espacios
        const escrito = ($('#pQ').value || '').trim().replace(/^pichon\s*/i, '');
        const sufijo = escrito
            .split(/\s+/)
            .filter(Boolean)
            .map(p => p.charAt(0).toUpperCase() + p.slice(1))
            .join('');
        const nombreApp = 'Pichon' + sufijo;

        // Nombre de usuario de quien apretó el botón
        const usuario = (window.Pichisoft && Pichisoft.user && Pichisoft.user.name) || 'Usuario';

        const asunto = 'Creación de Aplicación';
        const cuerpo =
            'Hola, Equipo Pichisoft. Quiero comunicarles que, sugiero crear una aplicación que se llame ' + nombreApp + '. ' +
            'La app trataría sobre ' +
            '\n\n' +
            'Aplicación sugerida por: ' + usuario + '.\n\n' +
            'Muchas gracias, Equipo Pichisoft.\n' +
            'Saludos cordiales,\n' +
            usuario;

        a.href = 'https://mail.google.com/mail/?view=cm&fs=1' +
            '&to=' + encodeURIComponent(MAIL) +
            '&su=' + encodeURIComponent(asunto) +
            '&body=' + encodeURIComponent(cuerpo);
    }
    function filtrar() {
        const raw = cfg.buscador ? $('#pQ').value.trim().toLowerCase().replace(/^pichon\s*/, '') : '';
        const clearBtn = document.getElementById('pClear');
        if (clearBtn) clearBtn.classList.toggle('on', !!raw);
        const root = $('#pPremium'); root.classList.toggle('buscando', !!raw);
        let hits = 0;
        root.querySelectorAll('.lista .app, .lista-p .app').forEach(a => {
            const ok = !raw || a.dataset.n.toLowerCase().slice(6).includes(raw);
            a.hidden = !ok; if (ok) hits++;
        });
        root.querySelectorAll('.cat').forEach(c => { c.hidden = !!raw && !c.querySelector('.app:not([hidden])'); });
        const noEl = $('#pNo');
        if (noEl) noEl.hidden = !(raw && !hits);
        actualizarSugerencia();
    }

    /* ---------------------- ARRASTRAR (mouse y táctil) ---------------------- */
    function guardarLay() {
        if (cfg.orden) CATS.forEach(c => { lay.cats[c.id] = [...document.querySelectorAll('#pBody .lista[data-cat="' + c.id + '"] .app')].map(x => x.dataset.n); });
        else lay.flat = [...document.querySelectorAll('#pBody .lista[data-flat] .app')].map(x => x.dataset.n);
        setD('layout', lay);
    }

    function arrastrar(e, el, grip) {
        if (e.button > 0) return;
        e.preventDefault();
        try { grip.releasePointerCapture(e.pointerId); } catch { }
        const r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
        const gh = el.cloneNode(true); gh.classList.add('ghost');
        gh.style.cssText = 'width:' + r.width + 'px;left:' + r.left + 'px;top:' + r.top + 'px';
        document.body.append(gh); el.classList.add('moviendo'); document.body.classList.add('arrastrando');
        let ly = 300;
        const iv = setInterval(() => { if (ly < 80) scrollBy(0, -10); else if (ly > innerHeight - 80) scrollBy(0, 10); }, 16);
        const mv = ev => {
            ly = ev.clientY;
            gh.style.left = (ev.clientX - dx) + 'px'; gh.style.top = (ev.clientY - dy) + 'px';
            const t = document.elementFromPoint(ev.clientX, ev.clientY); if (!t) return;
            const o = t.closest('.app');
            if (o && o !== el && o.parentNode.classList.contains('lista')) {
                const b = o.getBoundingClientRect();
                o.parentNode.insertBefore(el, (cfg.vista === 'lista' ? ev.clientY < b.top + b.height / 2 : ev.clientX < b.left + b.width / 2) ? o : o.nextSibling); return;
            }
            const c = t.closest('.cat'); if (!c) return;
            const l = c.querySelector('.lista'), otros = [...l.querySelectorAll('.app')].filter(x => x !== el);
            if (!otros.length || ev.clientY > otros[otros.length - 1].getBoundingClientRect().bottom) l.appendChild(el);
        };
        const fin = () => {
            clearInterval(iv);
            removeEventListener('pointermove', mv); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
            gh.remove(); el.classList.remove('moviendo'); document.body.classList.remove('arrastrando');
            guardarLay(); filtrar();
        };
        addEventListener('pointermove', mv); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    }

    /* ------------------------------ CARTELES ------------------------------ */
    /* Deja espacio abajo para que los carteles apilados no tapen las apps */
    function reservar() {
        const b = $('#pCart');
        const sueltos = document.querySelectorAll('.cartel.suelto').length;
        const enContenedor = b ? b.children.length : 0;
        if (enContenedor === 0 && sueltos === 0) {
            document.body.style.paddingBottom = '';
        } else {
            document.body.style.paddingBottom = (b.offsetHeight + 16) + 'px';
        }
    }

    function renderCarteles() {
        document.querySelectorAll('.cartel').forEach(c => c.remove());
        const prem = !!Pichisoft.user, box = $('#pCart');
        if (!box) return;
        if (prem && !cfg.carteles) { reservar(); return; }

        // NUEVO: Si es invitado (sin cuenta), cargar los carteles cerrados desde LocalStorage
        if (!prem) {
            const lsCerrados = getCerradosLS();
            lsCerrados.forEach(id => cerrados.add(id));
        }

        CARTELES.forEach(c => {
            if ((c.solo === 'invitado' && prem) || (c.solo === 'premium' && !prem) || cerrados.has(c.id)) return;
            const d = document.createElement('div'); d.className = 'cartel'; d.dataset.id = c.id; d.innerHTML = c.html;
            /* Sin cuenta siempre pestaña nueva; con cuenta, según la opción */
            d.querySelectorAll('a[data-b]').forEach(a => { if (!prem || cfg.blank) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } });
            d.querySelectorAll('a[data-mail]').forEach(a => { a.onclick = e => { e.preventDefault(); elegirMail(); }; });
            const x = document.createElement('button'); x.className = 'c-x'; x.setAttribute('aria-label', 'Cerrar aviso'); x.title = 'Cerrar';
            x.onpointerdown = e => e.stopPropagation();
            x.onclick = () => {
                cerrados.add(c.id);
                if (!prem) saveCerradoLS(c.id); // NUEVO: Guardar en LocalStorage si es invitado
                delete pos[c.id];
                d.remove();
                reservar();
            };
            d.append(x);
            d.onpointerdown = e => moverCartel(e, d);
            if (pos[c.id]) { d.classList.add('suelto'); d.style.left = pos[c.id].l + 'px'; d.style.top = pos[c.id].t + 'px'; document.body.append(d); }
            else box.append(d);
        });
        reservar();
    }

    /* Panel para elegir cómo escribir al equipo (funciona en cualquier dispositivo) */
    function elegirMail() {
        if ($('#pMail')) return;
        const gmail = 'https://mail.google.com/mail/?extsrc=mailto&url=' + encodeURIComponent('mailto:' + MAIL);
        const o = document.createElement('div'); o.id = 'pMail'; o.className = 'pml-ov';
        o.innerHTML = `<div class="pml-card" role="dialog" aria-modal="true" aria-labelledby="pmlT">
      <h3 id="pmlT">Comuníquese con nosotros</h3>
      <p>Escribinos a <b>${MAIL}</b>. Elegí cómo querés enviar el mensaje:</p>
      <button class="pml-btn" id="pmlG">Abrir Gmail</button>
      <button class="pml-btn" id="pmlM">Abrir mi app de mails</button>
      <button class="pml-btn" id="pmlC">Copiar dirección</button>
      <button class="pml-btn pml-no" id="pmlX">Cerrar</button>
    </div>`;
        document.body.append(o);
        const esc = e => { if (e.key === 'Escape') cerrar(); };
        const cerrar = () => { document.removeEventListener('keydown', esc); o.remove(); };
        document.addEventListener('keydown', esc);
        o.onclick = e => { if (e.target === o) cerrar(); };
        o.querySelector('#pmlX').onclick = cerrar;
        o.querySelector('#pmlG').onclick = () => { window.open(gmail, '_blank', 'noopener'); cerrar(); };
        o.querySelector('#pmlM').onclick = () => { location.href = 'mailto:' + MAIL; cerrar(); };
        o.querySelector('#pmlC').onclick = async e => {
            try { await navigator.clipboard.writeText(MAIL); e.target.textContent = '¡Copiada!'; }
            catch { e.target.textContent = MAIL; }
        };
    }

    function moverCartel(e, d) {
        if (e.button > 0 || e.target.closest('a,button')) return;
        const r = d.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, w = r.width, h = r.height;
        if (!d.classList.contains('suelto')) { d.classList.add('suelto'); d.style.width = w + 'px'; document.body.append(d); reservar(); }
        d.classList.add('arr');
        try { d.setPointerCapture(e.pointerId); } catch { }
        const mv = ev => {
            const l = Math.min(Math.max(ev.clientX - dx, 0), innerWidth - w), t = Math.min(Math.max(ev.clientY - dy, 0), innerHeight - h);
            d.style.left = l + 'px'; d.style.top = t + 'px'; pos[d.dataset.id] = { l, t };
        };
        const fin = () => {
            d.classList.remove('arr');
            d.removeEventListener('pointermove', mv); d.removeEventListener('pointerup', fin); d.removeEventListener('pointercancel', fin);
        };
        mv(e);
        d.addEventListener('pointermove', mv); d.addEventListener('pointerup', fin); d.addEventListener('pointercancel', fin);
    }

    /* ---------------------------- CONFIGURACIÓN ---------------------------- */
    function cerrarConfig() {
        const o = $('#pCfg'); if (!o) return;
        o.classList.remove('on'); setTimeout(() => o.remove(), 200);
    }

    function confirmarReset() {
        if ($('#pcfOv')) return;

        if (!$('#pcfCss')) {
            const st = document.createElement('style'); st.id = 'pcfCss';
            st.textContent = `
.pcf-ov{position:fixed;inset:0;z-index:130;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:0;transition:opacity .18s}
.pcf-ov.on{opacity:1}
.pcf-card{width:min(400px,100%);box-sizing:border-box;background:#141414;border:1px solid #3a3a3a;border-top:3px solid #d4af37;border-radius:14px;padding:28px 24px 22px;box-shadow:0 26px 70px rgba(0,0,0,.8);transform:translateY(14px) scale(.97);transition:transform .2s}
.pcf-ov.on .pcf-card{transform:none}
.pcf-card h3{margin:0 0 12px;font-family:"Times New Roman",Times,serif;font-weight:bold;font-size:1.55rem;line-height:1.2;color:#fff;text-align:left}
.pcf-card p{margin:0 0 24px;font-family:Verdana,"Open Sans",sans-serif;font-size:.85rem;line-height:1.6;color:#bdbdbd;text-align:left}
.pcf-btn{display:block;width:100%;box-sizing:border-box;padding:14px 12px;border-radius:8px;font-family:Verdana,"Open Sans",sans-serif;font-size:.9rem;cursor:pointer;transition:background-color .15s,color .15s}
.pcf-btn+.pcf-btn{margin-top:10px}
.pcf-no{background-color:#8c8c8c;color:#000;border:1px solid #8c8c8c}
.pcf-no:hover{background-color:#d2d2d2;color:#000}
.pcf-si{background-color:#000;color:#fff;border:1px solid #4a4a4a}
.pcf-si:hover{background-color:#fff;color:#000}
.pcf-btn:focus-visible{outline:2px solid #f1d98a;outline-offset:2px}
.pcf-card .pcf-btn{font-family:Georgia,"Times New Roman",serif!important;font-size:1rem!important;font-weight:normal}`;
            document.head.appendChild(st);
        }

        const d = document.createElement('div'); d.id = 'pcfOv'; d.className = 'pcf-ov';
        d.innerHTML = `<div class="pcf-card" role="alertdialog" aria-modal="true" aria-labelledby="pcfT">
    <h3 id="pcfT">¿Restablecer el orden de las apps?</h3>
    <p>El orden que le aplicaste a tus apps, volverán al orden predeterminado.</p>
    <button class="pcf-btn pcf-no" id="pcfNo">No quiero restablecer el orden</button>
    <button class="pcf-btn pcf-si" id="pcfSi">Restablecer orden</button>
  </div>`;
        document.body.append(d);
        requestAnimationFrame(() => d.classList.add('on'));

        const esc = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); cerrar(); } };
        const cerrar = () => {
            document.removeEventListener('keydown', esc, true);
            d.classList.remove('on'); setTimeout(() => d.remove(), 180);
        };
        document.addEventListener('keydown', esc, true);
        d.onclick = e => { if (e.target === d) cerrar(); };
        d.querySelector('#pcfNo').onclick = cerrar;
        d.querySelector('#pcfSi').onclick = () => { cerrar(); setD('layout', null); cargarLay(); render(); };
        d.querySelector('#pcfNo').focus();
    }

    function abrirConfig() {
        if (!Pichisoft.user && !window.psPreviewPrem) return;
        if ($('#pCfg')) return;
        const o = document.createElement('div'); o.id = 'pCfg'; o.className = 'pm-ov';
        const fila = (k, t, d) => `<label class="pm-row"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" class="sw" data-k="${k}"></label>`;

        /* CAMBIO A: los botones de "Apps por fila" */
        let chips = '<button type="button" class="pm-col" data-c="0">Auto</button>';
        for (let i = COL_MIN; i <= colMax(); i++) chips += `<button type="button" class="pm-col" data-c="${i}">${i}</button>`;

        o.innerHTML = `<div class="pm-panel" role="dialog" aria-modal="true" aria-label="Configuración">
      <button class="pm-back" id="cfgBack"><i class="pm-arr" aria-hidden="true"></i>Volver</button>
      <h2>Configuración</h2>
      <div class="pm-view" role="radiogroup" aria-label="Vista">
        <b>Vista</b>
        <small>Elegí cómo querés ver PichonApps.</small>
        <button type="button" class="pm-opt" role="radio" data-v="clasica"><span class="rd"></span><span><b>Vista original</b><small>La de siempre: la lista simple que ven los usuarios sin cuenta.</small></span></button>
        <button type="button" class="pm-opt" role="radio" data-v="lista"><span class="rd"></span><span><b>Vista de versión premium</b><small>Apps ordenadas por categorías, en filas y sin grilla.</small></span></button>
        <button type="button" class="pm-opt" role="radio" data-v="tarjetas"><span class="rd"></span><span><b>Vista nueva para versión premium</b><small>Grilla de tarjetas con íconos, como el launcher de un celular.</small></span></button>
                <button type="button" class="pm-opt" role="radio" data-v="optimizada"><span class="rd"></span><span><b>Interfaz optimizada</b><small>Ocupa menos espacio: controles en íconos (con ayuda al pasar el mouse), título centrado, tarjetas más grandes y un diseño más usable.</small></span></button>
      </div>
      ${fila('orden', 'Ordenar apps', 'Agrupa las apps por categoría. Si lo desactivás, se muestran todas juntas.')}
      ${fila('blank', 'Abrir las apps en una pestaña nueva', 'Si lo desactivás, se abren en esta misma pestaña.')}
      ${fila('buscador', 'Mostrar barra de búsqueda', 'Buscá una app escribiendo solo lo que va después de "Pichon".')}
      ${fila('carteles', 'Mostrar carteles de aviso', 'Muestra los avisos flotantes, que podés arrastrar y cerrar con la X. Si lo desactivás, no vuelven a aparecer.')}
      ${fila('ocultarBienvenida', 'Ocultar texto de bienvenida', 'Oculta el mensaje de bienvenida que aparece arriba de la lista de apps.')}
      ${fila('animaciones', 'Permitir animaciones CSS', 'Si lo desactivas, se apagan las animaciones de PichiCoins (neones, brillos y carteles) para que PichonApps no se trabe. El marco de tu foto de perfil sigue animado.')}
      ${fila('cartelGanaste', 'Permitir cartel de "¡Ganaste PichiCoins!"', 'Si lo desactivas, no aparecerá el aviso al ganar PichiCoins. Los vas a seguir sumando igual.')}
   ${fila('sinDorado', 'Desactivar Premium (estilo neutro)', 'Reemplaza los colores dorados de los bordes, textos e íconos por tonos neutros según el modo claro u oscuro.')}


   
      <!-- CAMBIO B: el bloque "Apps por fila" -->
      <div class="pm-view">
        <b>Apps por fila</b>
        <small>Solo en la vista de tarjetas. "Auto" usa el tamaño original según tu pantalla.</small>
        <div class="pm-cols">${chips}</div>
      </div>

       <button class="pm-reset" id="cfgInstall" hidden>Instalar PichonApps</button>
      <button class="pm-reset" id="cfgReset">Restablecer el orden de las apps</button>
    </div>`;
        document.body.append(o);
        requestAnimationFrame(() => o.classList.add('on'));
        o.onclick = e => { if (e.target === o) cerrarConfig(); };
        o.querySelector('#cfgBack').onclick = cerrarConfig;
        o.querySelectorAll('.sw').forEach(s => {
            s.checked = !!cfg[s.dataset.k];
            s.onchange = () => {
                cfg[s.dataset.k] = s.checked; if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else setDev('cfg', cfg);
                window.dispatchEvent(new Event('pichonapps:prefs'));
                window.PichiCoins && window.PichiCoins.evento('config');
                if (s.dataset.k === 'carteles' && s.checked) cerrados.clear(); /* al reactivar, vuelven todos */
                render();
            };
        });
        const marcar = () => o.querySelectorAll('.pm-opt').forEach(b => {
            const on = b.dataset.v === cfg.vista; b.classList.toggle('on', on); b.setAttribute('aria-checked', on);
        });
        o.querySelectorAll('.pm-opt').forEach(b => {
            b.onclick = () => {
                cfg.vista = b.dataset.v; if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else setDev('cfg', cfg);
                window.PichiCoins && window.PichiCoins.evento('config'); marcar(); render();
            };
        });
        marcar();
        /* CAMBIO C: los eventos de los botones de "Apps por fila" */
        const marcarCols = () => o.querySelectorAll('.pm-col').forEach(b =>
            b.classList.toggle('on', +b.dataset.c === (+cfg.columnas || 0)));
        o.querySelectorAll('.pm-col').forEach(b => {
            b.onclick = () => {
                cfg.columnas = +b.dataset.c; if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else if (window.psPreviewPrem) window._pvCfg = { ...cfg }; else setDev('cfg', cfg);
                window.PichiCoins && window.PichiCoins.evento('config'); marcarCols(); render();
            };
        });
        marcarCols();

        o.querySelector('#cfgReset').onclick = confirmarReset; const ib = o.querySelector('#cfgInstall');
        ib.hidden = !(window.PichonInstall && PichonInstall.disponible());
        ib.onclick = () => PichonInstall.instalar();
    }

    // --- SISTEMA DE RATINGS ---
    const RATING_CACHE = {};
    async function cargarRating(appId, container, retries = 10) {
        if (RATING_CACHE[appId] && RATING_CACHE[appId].prom !== undefined) {
            container.innerHTML = `<span style="color:var(--gold);">★</span> ${RATING_CACHE[appId].prom}`;
            container.title = RATING_CACHE[appId].count + ' votos';
            return;
        }
        try {
            const q = fb.query(fb.collection(fb.db, 'app_ratings'), fb.where('appId', '==', appId));
            const snap = await fb.getDocs(q);
            let total = 0, count = 0;
            snap.forEach(d => { total += (d.data().score || 0); count++; });
            const prom = count ? (total / count).toFixed(1) : '0.0';
            RATING_CACHE[appId] = RATING_CACHE[appId] || {};
            RATING_CACHE[appId].prom = prom;
            RATING_CACHE[appId].count = count;
            container.innerHTML = `<span style="color:var(--gold);">★</span> ${prom}`;
            container.title = count + ' votos';
        } catch (e) { console.error('cargarRating:', e); }

    }

    function crearEstrellas(appId, appName) {
        const cont = document.createElement('div');
        cont.className = 'estrellas';
        cont.style.cssText = 'display:flex;justify-content:center;gap:2px;margin-top:5px;cursor:pointer;font-size:16px;';

        let userRating = (RATING_CACHE[appId] && RATING_CACHE[appId].userScore) || 0;
        const paint = n => {
            [...cont.children].forEach((s, i) => {
                s.style.color = (i + 1) <= n ? 'var(--gold)' : '#555';
            });
        };

        // Cargar la calificación previa del usuario (si tiene cuenta)
        if (RATING_CACHE[appId] && RATING_CACHE[appId].userChecked) {
            paint(userRating);
        } else {
            (async () => {
                const fb = window.PichisoftFirebase;
                if (!fb || !fb.auth || !fb.auth.currentUser) return;
                try {
                    const snap = await fb.getDoc(fb.doc(fb.db, 'app_ratings', appId + '_' + fb.auth.currentUser.uid));
                    if (snap.exists()) {
                        userRating = snap.data().score || 0;
                        paint(userRating);
                        if (window.PichiCoins && window.PichiCoins.marcarHecho) {
                            try { window.PichiCoins.marcarHecho('calificar'); } catch (e) { }
                        }
                    }
                    RATING_CACHE[appId] = RATING_CACHE[appId] || {};
                    RATING_CACHE[appId].userScore = userRating;
                    RATING_CACHE[appId].userChecked = true;
                } catch { }
            })();
        }

        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('span');
            star.textContent = '★';
            star.style.color = '#555';
            star.style.transition = 'color 0.2s';
            star.onmouseenter = () => paint(i);
            star.onmouseleave = () => paint(userRating);
            star.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!window.Pichisoft || !Pichisoft.user) {
                    alert('Iniciá sesión para calificar.');
                    return;
                }
                abrirModalCalificar(appId, appName, () => {
                    userRating = i;
                    paint(userRating);
                    if (RATING_CACHE[appId]) { RATING_CACHE[appId].userScore = i; delete RATING_CACHE[appId].prom; }
                });
            };
            cont.appendChild(star);
        }
        return cont;
    }

    // --- MODAL DE CALIFICACIÓN ---
    function cssRating() {
        if (document.getElementById('rtCss')) return;
        const s = document.createElement('style'); s.id = 'rtCss';
        s.textContent = `
.ov.sem .box.rt-box{max-width:480px;background:linear-gradient(180deg,#181818,#0b0b0b);border:2px solid var(--gold);border-radius:16px;padding:26px 24px 22px;box-shadow:0 20px 60px rgba(0,0,0,.8),0 0 30px rgba(var(--gold-rgb,212,175,55),.15)}
.rt-box h2{margin:0 0 6px;font:bold 1.5rem 'Times New Roman',serif;color:#fff}
.rt-box .rt-sub{margin:0 0 16px;font-size:.8rem;color:#bdbdbd}
.rt-stars{display:flex;justify-content:center;gap:6px;font-size:32px;margin-bottom:16px}
.rt-stars span{cursor:pointer;transition:color .15s}
.rt-box label{display:block;margin:0 0 6px;font-size:.85rem}
.rt-box textarea{width:100%;box-sizing:border-box;min-height:110px;background:#1c1c1c;border:1px solid #444;color:#fff;border-radius:8px;padding:10px;font:inherit;font-size:16px;resize:vertical;outline:0;-webkit-user-select:text;user-select:text}
.rt-box textarea:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(var(--gold-rgb,212,175,55),.16)}
.rt-err{color:#ff7b7b;font-size:.8rem;min-height:1.2em;margin-top:10px}
.rt-send{display:block;width:100%;margin-top:8px;padding:12px;border-radius:10px;border:1px solid var(--gold2);background:linear-gradient(135deg,color-mix(in srgb,var(--gold) 22%,#000),color-mix(in srgb,var(--gold) 7%,#000));color:#fff;font:bold 1rem Georgia,serif;cursor:pointer;transition:background .2s,color .2s,box-shadow .2s}
.rt-send:hover:not(:disabled){background:linear-gradient(135deg,var(--gold2),var(--gold));color:#111;box-shadow:0 0 14px rgba(var(--gold-rgb,212,175,55),.5)}
.rt-send:disabled{opacity:.5;cursor:default}
.rt-cancel{display:block;width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1px solid #333;background:none;color:#aaa;font:inherit;font-size:.85rem;cursor:pointer;transition:all .2s}
.rt-cancel:hover{border-color:var(--gold);color:var(--gold2)}`;
        document.head.appendChild(s);
    }

    async function abrirModalCalificar(appId, appName, onSaved) {
        if (document.getElementById('ratingOv')) return;
        const fb = window.PichisoftFirebase;
        if (!fb || !fb.auth || !fb.auth.currentUser) { alert('Iniciá sesión para calificar.'); return; }
        cssRating();

        let curStars = 0, curText = '';
        const docId = appId + '_' + fb.auth.currentUser.uid;
        try {
            const rs = await fb.getDoc(fb.doc(fb.db, 'app_ratings', docId));
            if (rs.exists()) curStars = rs.data().score || 0;
            const rv = await fb.getDoc(fb.doc(fb.db, 'app_reviews', docId));
            if (rv.exists()) curText = rv.data().text || '';
        } catch (e) { console.error(e); }

        const o = document.createElement('div');
        o.id = 'ratingOv'; o.className = 'ov sem';
        o.innerHTML = `<div class="box rt-box" role="dialog" aria-modal="true">
        <h2></h2>
        <p class="rt-sub">Tu opinión nos ayuda a mejorar.</p>
        <div class="rt-stars" id="rStars"></div>
        <label id="rLbl"></label>
        <textarea id="rText" maxlength="800"></textarea>
        <div class="rt-err" id="rErr" aria-live="polite"></div>
        <button class="rt-send" id="rSend" type="button">Enviar</button>
        <button class="rt-cancel" id="rCancel" type="button">Cancelar</button>
    </div>`;
        document.body.appendChild(o);
        o.querySelector('h2').textContent = 'Calificar ' + appName;
        o.querySelector('#rLbl').textContent = 'Cuéntanos más sobre tu opinión de ' + appName + ':';

        const starsEl = o.querySelector('#rStars');
        const textEl = o.querySelector('#rText');
        const errEl = o.querySelector('#rErr');
        textEl.value = curText;

        const pintar = n => [...starsEl.children].forEach((x, j) => x.style.color = (j + 1) <= n ? 'var(--gold)' : '#555');
        for (let i = 1; i <= 5; i++) {
            const s = document.createElement('span');
            s.textContent = '★';
            s.onmouseenter = () => pintar(i);
            s.onmouseleave = () => pintar(curStars);
            s.onclick = () => { curStars = i; pintar(i); };
            starsEl.appendChild(s);
        }
        pintar(curStars);

        const cerrar = () => o.remove();
        o.querySelector('#rCancel').onclick = cerrar;
        o.onclick = e => { if (e.target === o) cerrar(); };

        o.querySelector('#rSend').onclick = async (e) => {
            if (curStars < 1) { errEl.textContent = 'Elegí al menos 1 estrella.'; return; }
            e.target.disabled = true; errEl.textContent = '';
            try {
                const uid = fb.auth.currentUser.uid;
                const username = (window.Pichisoft.user && Pichisoft.user.name) || 'Anónimo';
                await fb.setDoc(fb.doc(fb.db, 'app_ratings', docId), { appId, uid, score: curStars, ts: new Date() });
                await fb.setDoc(fb.doc(fb.db, 'app_reviews', docId), {
                    appId, appName, uid, username, stars: curStars, text: textEl.value.trim(), ts: new Date()
                });
                window.PichiCoins && window.PichiCoins.evento('calificar');
                cerrar();
                if (onSaved) onSaved();
                alert('¡Gracias por tu opinión!');
            } catch (err) {
                console.error(err);
                errEl.textContent = 'Error al enviar. Intentá de nuevo.';
                e.target.disabled = false;
            }
        };
    }
    /* ------------------------ ACTIVAR / DESACTIVAR ------------------------ */
    function renderPremium() {
        const u = Pichisoft.user || (window.psPreviewPrem ? { name: '[Tu nombre de usuario]' } : null);
        document.body.classList.toggle('prem', !!u);
        if (!u) { cerrarConfig(); aplicarVista(false); aplicarColumnas(); renderCarteles(); return; }
        const sv = window.psPreviewPrem ? (window._pvCfg || {}) : getDev('cfg', {});
        cfg = Object.assign({ orden: true, blank: true, buscador: true, carteles: true, ocultarBienvenida: false, columnas: 0, vista: 'tarjetas', animaciones: true, cartelGanaste: true, sinDorado: false }, sv);
        if (!sv.vista && sv.clasica) cfg.vista = 'clasica';
        if (!sv.vista && sv.lista) cfg.vista = 'lista';
        delete cfg.clasica; delete cfg.lista;
        if (!['tarjetas', 'lista', 'clasica', 'optimizada'].includes(cfg.vista)) cfg.vista = 'tarjetas';
        cargarLay(); render();
    }


    /* Mantiene los carteles sueltos dentro de la pantalla al rotar o redimensionar */
    addEventListener('resize', () => {
        aplicarColumnas();
        document.querySelectorAll('.cartel.suelto').forEach(d => {
            const r = d.getBoundingClientRect();
            d.style.left = Math.max(0, Math.min(r.left, innerWidth - r.width)) + 'px';
            d.style.top = Math.max(0, Math.min(r.top, innerHeight - r.height)) + 'px';
        });
        reservar();
    });

    inyectar();
    const rcOriginal = window.renderCuenta || function () { };
    window.renderCuenta = function () { rcOriginal.apply(this, arguments); renderPremium(); };
    renderPremium();
})();
