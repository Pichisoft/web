/* PichonDocs Pro. Cargar en el <head>, justo después de pichisoft-datos.js */
(function () {
    const KEYS = ["pichon_notes_v2", "pichon_trash_v2"];

    /* ===== Seguridad: limpia HTML sin ejecutar nada y sin romper tus bloques ===== */
    function clean(html) {
        const d = new DOMParser().parseFromString(html || "", "text/html");
        d.body.querySelectorAll("script,iframe,frame,object,embed,link,meta,base,style,form,animate,set,foreignObject,template,noscript").forEach(e => e.remove());
        d.body.querySelectorAll("*").forEach(el => Array.from(el.attributes).forEach(a => {
            const n = a.name.toLowerCase(), v = a.value.replace(/[\u0000-\u0020]/g, "");
            if (n.startsWith("on") || n === "srcdoc" || n === "formaction" || /^(javascript|vbscript|data:text)/i.test(v)) el.removeAttribute(a.name);
        }));
        return d.body.innerHTML;
    }
    const cleanNote = n => ({ ...n, title: clean(n.title), content: clean(n.content) });
    function cleanStorage() {
        KEYS.forEach(k => {
            try {
                const raw = localStorage.getItem(k);
                if (!raw) return;
                const out = JSON.stringify(JSON.parse(raw).map(cleanNote));
                if (out !== raw) localStorage.setItem(k, out);
            } catch (e) { console.warn("No se pudo revisar", k, e); }
        });
    }
    cleanStorage();

    document.addEventListener("DOMContentLoaded", () => {
        const originalLoad = loadStorage;
        window.loadStorage = () => { cleanStorage(); originalLoad(); };

        const make = (tag, props = {}, ...kids) => {
            const e = Object.assign(document.createElement(tag), props);
            e.append(...kids);
            return e;
        };
        const btn = (text, title, fn, cls = "toolBtn") => make("button", { type: "button", className: cls, textContent: text, title, onclick: fn });
        document.head.append(make("style", {
            textContent: `
        .pageBody h1{font-size:28px}.pageBody h2{font-size:22px}.pageBody h3{font-size:18px}
        #orgBar{display:flex;flex-wrap:wrap;gap:6px;padding:6px 14px;background:var(--bg-2);border-bottom:1px solid var(--border);align-items:center}
        #orgBar input,#orgBar button,.sideTool{background:var(--panel-2);color:var(--text);border:1px solid var(--border-2);border-radius:8px;padding:6px 9px;font-size:12px}
        #orgBar input[type=color]{width:36px;height:30px;padding:2px}
        #wordCount{margin-left:auto;font-size:11.5px;color:var(--muted)}
        .main.tools-hidden #orgBar{display:none}
        .noteMeta{font-size:10.5px;color:var(--accent);margin-top:4px}
        @media print{
          #orgBar,#imgBar,#imgGrip,#toast,.sheetHandle,.sheetMoveGrip{display:none!important}
          html,body{height:auto!important}
          .sheet{width:auto!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important;border:0!important}
          .pageBody{overflow:visible!important}
          .sheet .pdoc-code-editor{display:none!important}
          .sheet .pdoc-code-src{display:block!important;white-space:pre-wrap}
          @page{margin:18mm}
        }`
        }));

        /* ===== Limpieza ===== */
        document.getElementById("frameMoveGrip")?.remove();

        /* ===== Arreglo de negrita, cursiva, subrayado y tachado ===== */
        const liveRange = () => {
            const sel = getSelection();
            if (!sel.rangeCount) return null;
            const r = sel.getRangeAt(0);
            const ed = getEditableFromNode(r.commonAncestorContainer);
            return ed && document.activeElement === ed ? { r, ed } : null;
        };
        const originalRestore = restoreSelection;
        window.restoreSelection = () => {
            const live = liveRange();
            /* si el cursor ya está en su lugar, no se toca: volver a ponerlo borraba el formato pendiente */
            if (!live) return originalRestore();
            activeEditable = live.ed;
            savedRange = live.r.cloneRange();
        };
        const originalButtons = updateStyleButtons;
        window.updateStyleButtons = () => {
            if (!liveRange()) return originalButtons();
            [["boldBtn", "bold"], ["italicBtn", "italic"], ["underlineBtn", "underline"], ["strikeBtn", "strikeThrough"]]
                .forEach(([id, cmd]) => document.getElementById(id).classList.toggle("toggled", document.queryCommandState(cmd)));
            document.getElementById("monoBtn").classList.toggle("toggled", isMonoAtSelection());
        };

        /* ===== Formato: títulos, listas, alineación, resaltado ===== */
        function format(cmd, value) {
            const ed = getActiveEditableForFormatting();
            if (!ed || ed === titleView || isSelectionInCodeBlock()) return;
            restoreSelection();
            document.execCommand(cmd, false, value);
            afterContentEdit();
        }
        const group = make("div", { className: "toolGroup" });
        group.style.flexWrap = "wrap";
        [["T1", "Título 1", "formatBlock", "h1"], ["T2", "Título 2", "formatBlock", "h2"], ["T3", "Título 3", "formatBlock", "h3"],
        ["¶", "Texto normal", "formatBlock", "p"], ["❝", "Cita", "formatBlock", "blockquote"],
        ["•", "Viñetas", "insertUnorderedList"], ["1.", "Lista numerada", "insertOrderedList"],
        ["⇤", "Alinear a la izquierda", "justifyLeft"], ["↔", "Centrar", "justifyCenter"], ["⇥", "Alinear a la derecha", "justifyRight"],
        ["≡", "Justificar", "justifyFull"], ["⌫", "Quitar formato", "removeFormat"]]
            .forEach(([t, title, cmd, v]) => group.append(btn(t, title, () => format(cmd, v))));
        document.getElementById("toolbar").append(group, btn("PDF", "Imprimir o guardar como PDF", () => { flushSave(); window.print(); }));


        /* ===== Resaltado con paleta ===== */
        const HL_KEY = "pichon_premium_highlights";
        const presets = ["#ffe600", "#7ee02b", "#22d3ee", "#60a5fa", "#c084fc", "#f472b6", "#fb923c", "#f87171"];
        let mine = [];
        try { mine = JSON.parse(localStorage.getItem(HL_KEY) || "[]"); } catch (e) { }
        const rgba = hex => `rgba(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)}, 0.45)`;
        const menu = make("div", { className: "popMenu", id: "hlMenu" });
        const paint = value => {
            document.execCommand("styleWithCSS", false, true);
            format("hiliteColor", value);
            closeAllPopovers();
        };
        function drawMenu() {
            const swatches = [...presets, ...mine].map(hex => {
                const b = btn("", mine.includes(hex) ? hex + " (clic derecho para quitarlo)" : hex, () => paint(rgba(hex)), "colorSwatch");
                b.style.background = hex;
                if (mine.includes(hex)) b.oncontextmenu = e => {
                    e.preventDefault();
                    e.stopPropagation();
                    mine = mine.filter(c => c !== hex);
                    localStorage.setItem(HL_KEY, JSON.stringify(mine));
                    drawMenu();
                };
                return b;
            });
            const picker = make("input", { type: "color", value: "#ffe600", title: "Color personalizado" });
            /* "change" se dispara al pulsar Aceptar */
            picker.onchange = () => {
                const hex = picker.value;
                if (!presets.includes(hex) && !mine.includes(hex)) mine = [...mine, hex].slice(-14);
                localStorage.setItem(HL_KEY, JSON.stringify(mine));
                drawMenu();
                paint(rgba(hex));
            };
            menu.replaceChildren(
                make("div", { className: "popTitle", textContent: "Resaltado" }),
                make("div", { className: "colorGrid" }, ...swatches),
                make("div", { className: "colorCustomRow" }, picker, btn("Sin resaltado", "Quitar resaltado", () => paint("transparent"), "miniBtn")));
        }
        drawMenu();
        menu.addEventListener("mousedown", e => { if (e.target.closest("button")) e.preventDefault(); });
        menu.addEventListener("click", e => e.stopPropagation());
        group.append(make("div", { className: "tbWrap" }, btn("▰", "Resaltar", () => togglePopover("hlMenu")), menu));

        /* Color de texto personalizado: guardar y aplicar al pulsar Aceptar */
        document.getElementById("colorPopover").addEventListener("change", e => {
            if (e.target.id !== "colorCustomInput") return;
            addCustomColor(e.target.value);
            applyTextColor(e.target.value);
        });

        /* ===== Organización ===== */
        const folder = make("input", { placeholder: "Carpeta" });
        folder.setAttribute("list", "folderList");
        const folders = make("datalist", { id: "folderList" });
        const tags = make("input", { placeholder: "Etiquetas (separadas por coma)" });
        const color = make("input", { type: "color", title: "Color de la nota" });
        const count = make("span", { id: "wordCount" });
        function update(fn) {
            flushSave();
            const n = getCurrentNote();
            if (!n) return;
            pushUndoSnapshot();
            fn(n);
            saveStorage();
            render();
        }
        const pin = btn("Fijar", "Fijar arriba", () => update(n => n.pinned = !n.pinned), "");
        const copy = btn("Duplicar", "Duplicar nota", () => update(n => {
            const c = { ...n, id: nowId(), pinned: false };
            notes.unshift(c);
            loadNote(c.id, { skipFlush: true });
        }), "");
        folder.onchange = () => update(n => n.folder = folder.value.trim());
        tags.onchange = () => update(n => n.tags = [...new Set(tags.value.split(",").map(t => t.trim()).filter(Boolean))]);
        color.onchange = () => update(n => n.color = color.value);
        document.querySelector(".docBar").after(make("div", { id: "orgBar" }, pin, folder, folders, tags, color, copy, count));

        const filter = make("select", { className: "sideTool", title: "Filtrar por carpeta o etiqueta" });
        filter.onchange = () => render();
        listEl.before(filter);

        function countWords() {
            const text = getPageBodies().map(b => b.innerText).join(" ").trim();
            count.textContent = (text ? text.split(/\s+/).length : 0) + " palabras";
        }
        docStack.addEventListener("input", countWords);

        const originalRender = render;
        window.render = () => {
            originalRender();
            const options = [["", "Todas las notas"]];
            const allFolders = [...new Set(notes.map(n => n.folder).filter(Boolean))].sort();
            allFolders.forEach(f => options.push(["f:" + f, "Carpeta: " + f]));
            [...new Set(notes.flatMap(n => n.tags || []))].sort().forEach(t => options.push(["t:" + t, "#" + t]));
            const chosen = filter.value;
            filter.replaceChildren(...options.map(([v, t]) => new Option(t, v)));
            filter.value = options.some(o => o[0] === chosen) ? chosen : "";
            folders.replaceChildren(...allFolders.map(f => new Option(f)));

            currentFilteredNotes.forEach((n, i) => {
                const el = listEl.children[i], f = filter.value;
                if (!el) return;
                const visible = !f || (f[0] === "f" ? n.folder === f.slice(2) : (n.tags || []).includes(f.slice(2)));
                el.style.display = visible ? "" : "none";
                el.style.order = n.pinned ? -1 : 0;
                const meta = [n.pinned ? "Fijada" : "", n.folder || "", ...(n.tags || []).map(t => "#" + t)].filter(Boolean).join("  ");
                if (meta) el.append(make("div", { className: "noteMeta", textContent: meta }));
            });

            const n = getCurrentNote();
            if (!n) return;
            if (document.activeElement !== folder) folder.value = n.folder || "";
            if (document.activeElement !== tags) tags.value = (n.tags || []).join(", ");
            color.value = /^#[0-9a-f]{6}$/i.test(n.color) ? n.color : "#8b7cf6";
            pin.textContent = n.pinned ? "Desfijar" : "Fijar";
            countWords();
        };

        /* ===== Copia de seguridad ===== */
        const file = make("input", { type: "file", accept: ".json", hidden: true });
        const exportAll = () => {
            flushSave();
            const data = JSON.stringify({ app: "PichonDocs", date: new Date().toISOString(), notes, trash: trashNotes });
            const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
            make("a", { href: url, download: "pichondocs-copia-" + new Date().toISOString().slice(0, 10) + ".json" }).click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        };
        file.onchange = async () => {
            try {
                const data = JSON.parse(await file.files[0].text());
                if (data.app !== "PichonDocs" || !Array.isArray(data.notes)) throw new Error("formato");
                flushSave();
                pushUndoSnapshot();
                let added = 0;
                /* nunca pisa lo que ya tienes: si una nota cambió, entra como copia */
                const merge = (list, incoming) => incoming.map(cleanNote).forEach(n => {
                    if (list.some(x => x.title === n.title && x.content === n.content)) return;
                    if ([...notes, ...trashNotes].some(x => x.id === n.id)) n.id = Date.now() + Math.floor(Math.random() * 1e6);
                    list.push(n);
                    added++;
                });
                merge(notes, data.notes);
                merge(trashNotes, data.trash || []);
                const ok = saveStorage() && saveTrash();
                render();
                toast(ok ? added + " notas restauradas" : "No hay espacio para toda la copia");
            } catch (e) {
                console.error(e);
                toast("El archivo no es una copia válida");
            }
            file.value = "";
        };
        filter.before(btn("Exportar copia", "Descargar todas las notas", exportAll, "sideTool"),
            btn("Restaurar copia", "Importar una copia", () => file.click(), "sideTool"), file);

        render();
    });
})();
