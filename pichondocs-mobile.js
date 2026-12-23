/* PichonDocs · celulares, tablets y iPad.
   Va al final del <body>: <script src="pichondocs-mobile.js"></script> */
(() => {
    const root = document.documentElement, $ = s => document.querySelector(s);
    const touchQ = matchMedia('(max-width:900px), (pointer:coarse) and (max-width:1366px)');
    const drawerQ = matchMedia('(max-width:900px)');
    const phoneQ = matchMedia('(max-width:620px), (max-height:500px) and (pointer:coarse)');

    const css = `
.pm-back{display:none}

/* Base táctil: tablet y celular */
html.pm body{padding:0 env(safe-area-inset-right) 0 env(safe-area-inset-left)}
html.pm .appHeader{flex-direction:row;flex-wrap:nowrap;justify-content:space-between;text-align:left;margin:0;gap:8px;
  padding:calc(8px + env(safe-area-inset-top)) 64px 8px 12px}
html.pm .brandBlock{align-items:flex-start;gap:3px}
html.pm .headerRight{width:auto;flex-wrap:nowrap;gap:8px;justify-content:flex-end}
html.pm .toolBtn{width:44px;height:44px;flex:none}
html.pm .fontBtn{width:auto;min-width:92px}
html.pm .toolbar{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;gap:2px;padding:4px 8px}
html.pm .toolbar::-webkit-scrollbar{display:none}
html.pm .toolGroup{flex:none}
html.pm .toolbar .spacer{display:none}
html.pm .docBar{flex-direction:row;flex-wrap:nowrap;align-items:center;gap:8px;padding:6px 10px}
html.pm .noteSearchWrap{min-width:0;max-width:none}
html.pm .miniSearchBtn{width:40px!important;height:40px!important}
html.pm #frameMoveGrip{display:none}
html.pm input,html.pm select,html.pm textarea{font-size:16px}
html.pm .pageBody{font-size:16px}
html.pm .docArea{padding:14px 14px 40px;overscroll-behavior:contain}
html.pm .sheet{width:100%!important;max-width:820px;height:auto!important;margin:0 auto!important;padding:36px 34px 48px}
html.pm .sheetHandle,html.pm .sheetMoveGrip{display:none}
html.pm .noteDeleteBtn{opacity:1;pointer-events:auto;width:34px;height:34px;top:6px;right:4px}
html.pm .note{padding-right:44px;flex:none}
html.pm .popMenu{position:fixed;top:auto;bottom:calc(10px + env(safe-area-inset-bottom));left:10px;right:10px;margin:auto;
  width:auto;max-width:420px;max-height:55dvh;overflow-y:auto;z-index:4000}
html.pm .fontItem{min-height:42px}
html.pm .tableGrid{grid-template-columns:repeat(8,minmax(0,32px));justify-content:center}
html.pm .tableCell{width:100%;height:32px}
html.pm .colorGrid{grid-template-columns:repeat(auto-fill,34px);justify-content:center}
html.pm .colorSwatch{width:32px;height:32px}

/* Tablet horizontal: panel fijo al costado */
html.pm .sidebar{width:270px}

/* Celular y tablet vertical: panel deslizable */
html.pm-drawer .appHeader .toolBtn.toggled{background:transparent;box-shadow:none;border-color:transparent;color:var(--muted)}
html.pm-drawer .bodyWrap .sidebar,html.pm-drawer .bodyWrap.sidebar-hidden .sidebar{display:flex;position:fixed;z-index:1001;top:0;bottom:0;left:0;
  width:min(86vw,340px);height:auto;border:0;border-right:1px solid var(--border);
  padding:calc(14px + env(safe-area-inset-top)) 14px calc(20px + env(safe-area-inset-bottom));
  transform:translateX(-105%);visibility:hidden;transition:transform .22s,visibility .22s}
html.pm-drawer .sidebar>*{flex-shrink:0}
html.pm-drawer.pm-open .bodyWrap .sidebar{transform:none;visibility:visible}
html.pm-drawer.pm-open .pm-back{display:block;position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.6);border:0}

/* Celular */
html.pm-phone .tagline,html.pm-phone .premiumBadge,html.pm-phone .pichisoftLink{display:none}
html.pm-phone .brand{font-size:21px}
html.pm-phone .headerRight{gap:4px}
html.pm-phone .appHeader{padding:calc(6px + env(safe-area-inset-top)) 56px 6px 10px}
html.pm-phone .appHeader .toolBtn{width:40px;height:40px}
html.pm-phone .toolbar{order:10;border-top:1px solid var(--border);border-bottom:0;padding-bottom:calc(4px + env(safe-area-inset-bottom))}
html.pm-phone .docArea{padding:8px 8px 24px}
html.pm-phone .docStack:not(.paginated) .sheet{min-height:100%!important}
html.pm-phone .sheet{padding:22px 18px 32px}
html.pm-phone .docTitle{font-size:25px}

/* Sesión de Pichisoft: solo la foto */
html.pm #pichisoft-session-profile{top:calc(10px + env(safe-area-inset-top));right:10px;padding:4px}
html.pm #pichisoft-profile-name{display:none}
html.pm #pichisoft-session-status{top:calc(64px + env(safe-area-inset-top));right:8px}
@media (prefers-reduced-motion:reduce){html.pm .sidebar{transition:none!important}}
@media print{.pm-back{display:none!important}}`;

    document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
    const back = Object.assign(document.createElement('button'), { type: 'button', className: 'pm-back' });
    back.setAttribute('aria-label', 'Cerrar panel');
    document.body.append(back);

    const close = () => root.classList.remove('pm-open');
    back.onclick = close;

    // Con el teclado abierto, la barra queda visible encima de él
    const vv = window.visualViewport;
    function fit() {
        if (!vv || !touchQ.matches) return void (document.body.style.height = '');
        if (vv.scale > 1.01) return;
        document.body.style.height = vv.height + 'px';
        window.scrollTo(0, 0);
    }
    function mode() {
        root.classList.toggle('pm', touchQ.matches);
        root.classList.toggle('pm-drawer', drawerQ.matches);
        root.classList.toggle('pm-phone', phoneQ.matches);
        close(); fit();
    }
    [touchQ, drawerQ, phoneQ].forEach(q => q.addEventListener('change', mode));
    vv?.addEventListener('resize', fit);
    mode();

    // El botón de panel abre el deslizable sin cambiar la preferencia de PC
    document.addEventListener('click', e => {
        if (!drawerQ.matches) return;
        if (e.target.closest('#sidebarToggleBtn')) {
            e.stopImmediatePropagation();
            root.classList.toggle('pm-open');
        } else if (e.target.closest('#newNoteBtn, #openTrashBtn, .note') && !e.target.closest('.noteDeleteBtn')) {
            setTimeout(close, 0);
        }
    }, true);
    document.addEventListener('keydown', e => e.key === 'Escape' && close());

    // En pantallas táctiles, dejar el menú nativo de copiar y pegar
    document.addEventListener('contextmenu', e => {
        if (matchMedia('(pointer:coarse)').matches && e.target.closest('#docStack')) e.stopPropagation();
    }, true);
})();
