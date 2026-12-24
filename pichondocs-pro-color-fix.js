/* =========================================================================
   PichonDocs Pro — FIX: color de nota + resaltado + color de letra
   Sustituí/mezclá este bloque dentro del DOMContentLoaded de pichondocs-pro.js
   (después de los arreglos de negrita/cursiva y antes o junto a la barra #orgBar)
   ========================================================================= */

(function patchNoteAndTextColors() {
    /* ---------- 1) Colores predeterminados de NOTA (punto del sidebar) ---------- */
    const NOTE_COLORS = [
        "#8b7cf6", "#a855f7", "#ec4899", "#ef4444", "#f97316",
        "#eab308", "#22c55e", "#14b8a6", "#06b6d4", "#3b82f6",
        "#6366f1", "#d946ef", "#f43f5e", "#84cc16", "#0ea5e9"
    ];

    // Reemplaza el default fijo por uno de la paleta (cíclico / aleatorio suave)
    window.getDefaultNoteColor = function getDefaultNoteColor() {
        try {
            const used = (notes || []).map(n => (n.color || "").toLowerCase());
            const free = NOTE_COLORS.find(c => !used.includes(c.toLowerCase()));
            if (free) return free;
            return NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
        } catch (e) {
            return NOTE_COLORS[0];
        }
    };

    // Asegura que TODA nota tenga color válido al cargar / guardar
    function ensureNoteColors() {
        let changed = false;
        (notes || []).forEach(n => {
            if (!n.color || !/^#[0-9a-fA-F]{6}$/.test(n.color)) {
                n.color = getDefaultNoteColor();
                changed = true;
            }
        });
        if (changed) {
            try { saveStorage(); } catch (e) { }
        }
    }

    const originalLoadStorage = window.loadStorage;
    window.loadStorage = function () {
        if (typeof originalLoadStorage === "function") originalLoadStorage();
        else {
            try {
                notes = JSON.parse(localStorage.getItem("pichon_notes_v2") || "[]");
                if (!Array.isArray(notes)) notes = [];
            } catch (e) { notes = []; }
        }
        ensureNoteColors();
    };

    // newNote ya usa getDefaultNoteColor(); al sobrescribir la función, las nuevas notas reciben color de la paleta

    /* ---------- 2) UI de color de nota más fiable (presets + input) ---------- */
    // Si ya existe el input de color de la orgBar, lo reforzamos
    function wireNoteColorControl() {
        const colorInput = document.querySelector('#orgBar input[type="color"][title="Color de la nota"]')
            || document.querySelector('#orgBar input[type="color"]');
        if (!colorInput) return;

        // No dejar que render() pise el valor mientras el usuario tiene el picker abierto
        const originalRender = window.render;
        if (originalRender && !originalRender._noteColorPatched) {
            window.render = function () {
                const active = document.activeElement === colorInput;
                const prev = colorInput.value;
                originalRender.apply(this, arguments);
                if (active) colorInput.value = prev;
                else {
                    const n = getCurrentNote && getCurrentNote();
                    if (n) colorInput.value = /^#[0-9a-f]{6}$/i.test(n.color) ? n.color : getDefaultNoteColor();
                }
            };
            window.render._noteColorPatched = true;
        }

        const applyNoteColor = (hex) => {
            if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return;
            flushSave();
            const n = getCurrentNote();
            if (!n) return;
            if (n.color === hex) return;
            pushUndoSnapshot();
            n.color = hex;
            saveStorage();
            render();
            toast && toast("Color de nota guardado");
        };

        // onchange del color nativo a veces no llega; usamos input + change
        colorInput.addEventListener("input", () => {
            // Vista previa inmediata del punto en la lista
            const n = getCurrentNote();
            if (!n) return;
            n.color = colorInput.value;
            const activeNote = document.querySelector(".note.active .noteDot");
            if (activeNote) activeNote.style.background = colorInput.value;
        });
        colorInput.addEventListener("change", () => applyNoteColor(colorInput.value));

        // Paleta de presets al lado del input
        if (!document.getElementById("noteColorPresets")) {
            const row = document.createElement("div");
            row.id = "noteColorPresets";
            row.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;align-items:center;max-width:220px";
            NOTE_COLORS.forEach(hex => {
                const b = document.createElement("button");
                b.type = "button";
                b.title = hex;
                b.style.cssText = `width:18px;height:18px;border-radius:50%;border:2px solid transparent;background:${hex};cursor:pointer;padding:0;box-shadow:0 0 0 1px rgba(255,255,255,.2)`;
                b.addEventListener("mousedown", e => e.preventDefault());
                b.addEventListener("click", () => {
                    colorInput.value = hex;
                    applyNoteColor(hex);
                });
                row.appendChild(b);
            });
            colorInput.parentElement && colorInput.parentElement.insertBefore(row, colorInput.nextSibling);
        }
    }
    let titleActive = false;
    document.addEventListener("focusin", e => {
        if (e.target === titleView) titleActive = true;
        else if (e.target.isContentEditable) titleActive = false;
    });

    window.paintTitle = function () {
        const n = getCurrentNote();
        titleView.style.backgroundColor = (n && n.titleBg) || "";
        titleView.style.color = (n && n.titleColor) || "";
    };

    function styleTitle(prop, value) {
        const n = getCurrentNote();
        if (!n) return;
        n[prop] = value;
        saveStorage();
        paintTitle();
    }
    /* ---------- 3) Color de letra y resaltado más estables ---------- */
    // Guardar selección ANTES de abrir cualquier popover de color/resaltado
    function captureSelectionForFormat() {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        const range = sel.getRangeAt(0);
        const ed = typeof getEditableFromNode === "function"
            ? getEditableFromNode(range.commonAncestorContainer)
            : null;
        if (ed && ed !== titleView) {
            activeEditable = ed;
            try { savedRange = range.cloneRange(); } catch (e) { }
        }
    }

    // Aplicar color de texto con fallback si execCommand falla
    window.applyTextColor = function applyTextColorFixed(hex) {
        if (!hex) return;
        selectedColor = hex;
        try { localStorage.setItem(PREFS.color, hex); } catch (e) { }
        if (typeof updateColorOrb === "function") updateColorOrb();

        if (typeof isSelectionInCodeBlock === "function" && isSelectionInCodeBlock()) {
            if (typeof closeAllPopovers === "function") closeAllPopovers();
            return;
        }

        // Restaurar selección guardada
        if (typeof restoreSelection === "function") restoreSelection();

        const editable = typeof getActiveEditableForFormatting === "function"
            ? getActiveEditableForFormatting()
            : activeEditable;
        if (!editable || editable === titleView) {
            if (typeof closeAllPopovers === "function") closeAllPopovers();
            return;
        }

        try { document.execCommand("styleWithCSS", false, true); } catch (e) { }

        let ok = false;
        try { ok = document.execCommand("foreColor", false, hex); } catch (e) { }

        // Si execCommand no aplicó (o selección colapsada), usar spans
        const sel = window.getSelection();
        const collapsed = !sel || !sel.rangeCount || sel.getRangeAt(0).collapsed;
        if (!ok || collapsed) {
            if (typeof applyInlineStyles === "function") {
                applyInlineStyles({ color: hex });
            }
        } else {
            if (sel && sel.rangeCount) {
                try { savedRange = sel.getRangeAt(0).cloneRange(); } catch (e) { }
            }
            if (typeof scheduleSave === "function") scheduleSave();
            if (typeof updateStyleButtons === "function") updateStyleButtons();
        }

        if (typeof closeAllPopovers === "function") closeAllPopovers();
    };

    // Resaltado robusto: hiliteColor + backColor + span de fondo
    function applyHighlight(value) {
        if (typeof isSelectionInCodeBlock === "function" && isSelectionInCodeBlock()) return;
        if (typeof restoreSelection === "function") restoreSelection();

        const editable = typeof getActiveEditableForFormatting === "function"
            ? getActiveEditableForFormatting()
            : activeEditable;
        if (!editable || editable === titleView) return;

        try { document.execCommand("styleWithCSS", false, true); } catch (e) { }

        let ok = false;
        try { ok = document.execCommand("hiliteColor", false, value); } catch (e) { }
        if (!ok) {
            try { ok = document.execCommand("backColor", false, value); } catch (e) { }
        }

        const sel = window.getSelection();
        const collapsed = !sel || !sel.rangeCount || sel.getRangeAt(0).collapsed;

        // Fallback: envolver selección (o caret) en span con background
        if (!ok || collapsed) {
            if (collapsed && value && value !== "transparent") {
                // caret: insertar span con zero-width space (igual que applyInlineStyles)
                if (typeof applyInlineStyles === "function") {
                    applyInlineStyles({ backgroundColor: value === "transparent" ? "" : value });
                }
            } else if (!collapsed && typeof applyInlineStyles === "function") {
                applyInlineStyles({
                    backgroundColor: value === "transparent" ? "transparent" : value
                });
            }
        }

        if (typeof afterContentEdit === "function") afterContentEdit();
        else if (typeof scheduleSave === "function") scheduleSave();
    }

    // Reconectar el menú de resaltado si existe
    function rewireHighlightMenu() {
        const menu = document.getElementById("hlMenu");
        if (!menu) return;

        // Al abrir el popover, capturar selección
        const openBtn = menu.parentElement && menu.parentElement.querySelector("button");
        if (openBtn && !openBtn._hlCapture) {
            openBtn.addEventListener("mousedown", () => captureSelectionForFormat(), true);
            openBtn._hlCapture = true;
        }

        // Reemplazar paint global usado por el menú
        menu.querySelectorAll(".colorSwatch, .miniBtn").forEach(btn => {
            // Los handlers originales se quedan; añadimos refuerzo en capture phase
        });

        // Escuchar clicks en swatches del menú de resaltado
        if (!menu._hlPatched) {
            menu.addEventListener("mousedown", e => {
                captureSelectionForFormat();
                if (e.target.closest("button, .colorSwatch, [data-color]")) e.preventDefault();
            }, true);

            // Convierte #hex o rgb() en un color de resaltado semitransparente
            const toHighlight = raw => {
                if (!raw) return null;
                let p;
                const hex = raw.trim().match(/^#([0-9a-f]{6})$/i);
                if (hex) p = hex[1].match(/../g).map(x => parseInt(x, 16));
                else p = (raw.match(/[\d.]+/g) || []).map(Number);
                if (p.length < 3 || p[3] === 0) return null;
                return `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${p[3] ?? 0.45})`;
            };

            menu.addEventListener("click", e => {
                const btn = e.target.closest("button, .colorSwatch, [data-color]");
                if (!btn) return;

                let value = null;
                if (/sin resaltado|quitar/i.test(`${btn.textContent} ${btn.title}`)) {
                    value = "transparent";
                } else if (btn.matches(".colorSwatch, [data-color]")) {
                    value = toHighlight(btn.dataset.color || getComputedStyle(btn).backgroundColor);
                }
                console.log("Resaltado:", value, btn);
                if (!value) return; // otros botones siguen funcionando normal

                e.stopPropagation();
                applyHighlight(value);
                if (typeof closeAllPopovers === "function") closeAllPopovers();
            }, true);

            menu._hlPatched = true;
        }

    }

    // Color de texto: capturar selección al abrir el popover
    function rewireTextColorMenu() {
        const colorBtn = document.getElementById("colorBtn");
        if (colorBtn && !colorBtn._colorCapture) {
            colorBtn.addEventListener("mousedown", () => captureSelectionForFormat(), true);
            colorBtn._colorCapture = true;
        }
        const pop = document.getElementById("colorPopover");
        if (pop && !pop._colorPatched) {
            pop.addEventListener("mousedown", e => {
                captureSelectionForFormat();
                if (e.target.closest("button, .colorSwatch")) e.preventDefault();
            }, true);
            pop.addEventListener("click", e => {
                const sw = e.target.closest(".colorSwatch");
                if (sw && sw.dataset.color) {
                    e.stopPropagation();
                    if (typeof addCustomColor === "function") addCustomColor(sw.dataset.color);
                    applyTextColor(sw.dataset.color);
                }
            }, true);
            pop._colorPatched = true;
        }
    }

    // Arranque diferido (la orgBar y los menús se crean en el mismo DOMContentLoaded)
    function boot() {
        ensureNoteColors();
        wireNoteColorControl();
        rewireHighlightMenu();
        rewireTextColorMenu();
        // Reintentar un poco después por si el pro.js monta la UI después
        setTimeout(() => {
            wireNoteColorControl();
            rewireHighlightMenu();
            rewireTextColorMenu();
            ensureNoteColors();
            if (typeof render === "function") render();
        }, 80);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
