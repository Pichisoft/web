/* PichonDocs extras. Cargar al final de pichondocs.html, antes de </body> */
(function () {
    const css = document.createElement("style");
    css.textContent = `
    .pdoc-warn{display:inline-block;position:relative;width:0;height:0;margin-right:10px;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:23px solid #f5b301}
    .pdoc-warn::after{content:"";position:absolute;left:-1.5px;top:8px;width:3px;height:7px;background:#1a1404;box-shadow:0 9px 0 -0px #1a1404;clip-path:inset(0 0 -12px 0)}
    #imgBar,#imgGrip{position:fixed;z-index:4500;display:none}
    #imgBar{gap:4px;padding:4px;border-radius:9px;background:var(--menu-bg);border:1px solid var(--menu-border)}
    #imgBar button{border:0;border-radius:6px;padding:6px 9px;background:var(--panel-2);color:var(--text);cursor:pointer;font-size:12px}
    #imgGrip{width:16px;height:16px;border-radius:50%;background:var(--accent);border:2px solid #fff;cursor:nwse-resize;touch-action:none}
    .pageBody .pdoc-figure img{cursor:move;touch-action:none}`;
    document.head.appendChild(css);

    /* 1. Icono de advertencia */
    const h3 = document.querySelector("#permDeleteModal2 h3");
    if (h3) h3.innerHTML = '<span class="pdoc-warn"></span>ÚLTIMA ADVERTENCIA';

    const changed = () => { scheduleSave(); if (paginated) scheduleRebalance(100); };
    const elementAt = n => n && (n.nodeType === 3 ? n.parentElement : n);
    const caret = (node, offset) => {
        const s = getSelection(); s.collapse(node, offset);
        savedRange = s.getRangeAt(0).cloneRange();
    };

    /* 2. Menú de tablas */
    let cell = null;
    const items = [["rowUp", "Añadir fila arriba"], ["rowDown", "Añadir fila abajo"],
    ["colLeft", "Añadir columna a la izquierda"], ["colRight", "Añadir columna a la derecha"],
    ["rowDel", "Eliminar fila"], ["colDel", "Eliminar columna"]];
    const box = document.createElement("div");
    box.innerHTML = '<div class="ctxSep"></div>' + items.map(i => `<div class="ctxItem" data-tbl="${i[0]}">${i[1]}</div>`).join("");
    ctxMenu.appendChild(box);
    document.addEventListener("contextmenu", e => {
        cell = e.target.closest ? e.target.closest(".pageBody .pdoc-table td, .pageBody .pdoc-table th") : null;
        box.style.display = cell ? "" : "none";
        ctxMenu.querySelectorAll('[data-action="bold"],[data-action="italic"],[data-action="underline"],[data-action="strike"],[data-action="mono"],.hasSub')
            .forEach(el => el.style.display = cell ? "none" : "");
    }, true);
    const newCell = () => { const td = document.createElement("td"); td.innerHTML = "<br>"; return td; };
    box.addEventListener("click", e => {
        const op = e.target.dataset.tbl;
        if (!op || !cell || !cell.isConnected) return;
        flushSave();
        const row = cell.parentElement, table = cell.closest("table"), col = cell.cellIndex;
        if (op === "rowUp" || op === "rowDown") {
            const tr = document.createElement("tr");
            for (let i = 0; i < row.cells.length; i++) tr.appendChild(newCell());
            op === "rowUp" ? row.before(tr) : row.after(tr);
        } else if (op === "colLeft" || op === "colRight") {
            Array.from(table.rows).forEach(r => r.insertBefore(newCell(), r.cells[col + (op === "colRight" ? 1 : 0)] || null));
        } else if (op === "rowDel") row.remove();
        else Array.from(table.rows).forEach(r => r.cells[col] && r.deleteCell(col));
        if (!table.rows.length || !table.rows[0].cells.length) table.remove();
        flushSave(); changed();
    });

    /* 3. Listas, numeración y renglones */
    function nextMarker(m) {
        if (/^\d+$/.test(m)) return String(Number(m) + 1);
        if (m === "z" || m === "Z") return m + m;
        return String.fromCharCode(m.charCodeAt(0) + 1);
    }
    function onEnter(e, body, range) {
        const el = elementAt(range.startContainer);
        const block = el.closest(".pdoc-rule") || el.closest("p, .pageBody > div:not([class])");
        if (!block || !body.contains(block) || el.closest("td, li")) return;
        const pre = range.cloneRange();
        pre.selectNodeContents(block);
        pre.setEnd(range.startContainer, range.startOffset);
        const frag = pre.cloneContents();
        frag.querySelectorAll("br").forEach(br => br.replaceWith("\n"));
        const line = frag.textContent.replace(/\u200B/g, "").split("\n").pop();
        const m = line.match(/^(\s*)(?:(\d+|[a-zA-Z])([.)])|([-•]))(\s+)/);
        const isRule = block.classList.contains("pdoc-rule");
        if (!m && !isRule) return;
        e.preventDefault(); e.stopPropagation();
        range.deleteContents();
        const post = range.cloneRange();
        post.setEnd(block, block.childNodes.length);
        const restEmpty = !post.toString().replace(/\u200B/g, "").trim();
        const sel = getSelection();
        if (restEmpty && (m ? line === m[0] : !block.textContent.replace(/\u200B/g, "").trim())) {
            /* elemento vacío: salir de la lista o del renglón */
            if (m) {
                for (let i = 0; i < line.length; i++) sel.modify("extend", "backward", "character");
                sel.deleteFromDocument();
            }
            if (!block.textContent.trim()) {
                const p = makeEmptyParagraph(); block.replaceWith(p); caret(p, 0);
            }
            return changed();
        }
        const next = document.createElement(isRule ? "div" : "p");
        if (isRule) next.className = "pdoc-rule";
        next.appendChild(post.extractContents());
        const prefix = m ? document.createTextNode(m[1] + (m[4] || nextMarker(m[2]) + m[3]) + "\u00A0") : null;
        if (prefix) next.prepend(prefix);
        if (!next.textContent) next.appendChild(document.createElement("br"));
        block.after(next);
        prefix ? caret(prefix, prefix.length) : caret(next, 0);
        changed();
    }
    document.addEventListener("keydown", e => {
        if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || !["Enter", "Backspace", "Tab"].includes(e.key)) return;
        const body = e.target.closest && e.target.closest(".pageBody");
        const sel = getSelection();
        if (!body || !sel.rangeCount || e.target.closest(".pdoc-codeblock")) return;
        const range = sel.getRangeAt(0), el = elementAt(range.startContainer);
        const todo = el.closest(".pdoc-todo-text"), td = el.closest("td, th");
        if (todo || (td && e.key === "Tab")) {
            const li = todo && todo.closest("li");
            if (li && e.key === "Enter" && !todo.textContent.trim()) {
                e.preventDefault(); e.stopPropagation();
                const ul = li.parentElement, p = makeEmptyParagraph();
                ul.after(p); li.remove();
                if (!ul.children.length) ul.remove();
                caret(p, 0); return changed();
            }
            /* reutiliza tu lógica, indicando el elemento real donde está el cursor */
            handleDocStackKeydown({ key: e.key, shiftKey: e.key === "Tab" && e.shiftKey, target: todo || td, preventDefault: () => e.preventDefault() });
            if (e.defaultPrevented) e.stopPropagation();
        } else if (e.key === "Enter") onEnter(e, body, range);
    }, true);

    /* 4. Imágenes: tamaño, alineación y posición */
    const bar = document.createElement("div"), grip = document.createElement("div");
    bar.id = "imgBar"; grip.id = "imgGrip";
    bar.innerHTML = '<button data-a="left">Izquierda</button><button data-a="center">Centro</button><button data-a="right">Derecha</button><button data-a="reset">Tamaño original</button>';
    document.body.append(bar, grip);
    let fig = null;
    function place() {
        if (!fig || !fig.isConnected) { bar.style.display = grip.style.display = "none"; return; }
        const r = fig.querySelector("img").getBoundingClientRect();
        bar.style.display = "flex"; grip.style.display = "block";
        bar.style.left = Math.max(8, Math.min(r.left, innerWidth - bar.offsetWidth - 8)) + "px";
        bar.style.top = Math.max(8, r.top - 44) + "px";
        grip.style.left = r.right - 8 + "px"; grip.style.top = r.bottom - 8 + "px";
    }
    function drag(move, end) {
        const up = ev => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); end(ev); changed(); place(); };
        addEventListener("pointermove", move); addEventListener("pointerup", up);
    }
    grip.addEventListener("pointerdown", e => {
        e.preventDefault();
        const img = fig.querySelector("img"), w = img.offsetWidth, x = e.clientX;
        const max = fig.closest(".pageBody").clientWidth;
        drag(ev => {
            img.style.width = Math.max(60, Math.min(max, w + ev.clientX - x)) + "px";
            img.style.height = "auto"; img.style.maxHeight = "none"; place();
        }, () => { });
    });
    bar.addEventListener("click", e => {
        const a = e.target.dataset.a;
        if (!a || !fig) return;
        if (a === "reset") fig.querySelector("img").removeAttribute("style");
        else {
            fig.style.float = a === "center" ? "none" : a;
            fig.style.margin = a === "center" ? "16px auto" : a === "left" ? "8px 16px 8px 0" : "8px 0 8px 16px";
        }
        changed(); place();
    });
    document.addEventListener("pointerdown", e => {
        if (bar.contains(e.target) || e.target === grip) return;
        const img = e.target.closest && e.target.closest(".pageBody .pdoc-figure img");
        fig = img ? img.closest(".pdoc-figure") : null;
        place();
        if (!img) return;
        e.preventDefault();
        const x = e.clientX, y = e.clientY, moved = fig;
        drag(() => { }, ev => {
            if (Math.hypot(ev.clientX - x, ev.clientY - y) < 8) return;
            const under = document.elementFromPoint(ev.clientX, ev.clientY);
            const body = under && under.closest(".pageBody");
            if (!body) return;
            const target = Array.from(body.children).find(c => c !== moved && ev.clientY < c.getBoundingClientRect().bottom);
            if (!target) body.appendChild(moved);
            else {
                const r = target.getBoundingClientRect();
                ev.clientY < r.top + r.height / 2 ? target.before(moved) : target.after(moved);
            }
        });
    });
    docArea.addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
    document.addEventListener("keydown", () => { fig = null; place(); });
})();
/* Arreglos: selección de texto y panel de tamaños */
(function () {
    /* 1. Soltar el mouse en el margen ya no borra la selección */
    docStack.addEventListener("click", e => {
        const margen = e.target.matches(".sheet, .pageMeta, .pageNum");
        if (margen && !getSelection().isCollapsed) e.stopPropagation();
    }, true);

    /* 2. Tocar la barra o sus menús no quita la selección */
    document.getElementById("toolbar").addEventListener("mousedown", e => {
        if (!e.target.closest("input, select")) e.preventDefault();
    });

    /* 3. Todos los tamaños visibles, en 3 columnas */
    const style = document.createElement("style");
    style.textContent = `
        #sizeMenu.open{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
        #sizeMenu .popTitle{grid-column:1/-1}
        #sizeMenu .fontItem{justify-content:center;height:36px}
        #sizeMenu .sample{display:none}
        @media (min-width:621px){#sizeMenu{width:220px}}`;
    document.head.appendChild(style);
})();
/* Resaltado y color de letra en el título (solo el texto seleccionado) */
(function () {
    const soft = color => {
        if (color.startsWith("#")) return color + "73"; // 45 % de opacidad
        const [r, g, b] = color.match(/[\d.]+/g);
        return `rgba(${r}, ${g}, ${b}, 0.45)`;
    };
    const paint = (command, value) => {
        restoreSelection();
        closeAllPopovers();
        if (getSelection().isCollapsed) return toast("Seleccioná el texto del título");
        document.execCommand("styleWithCSS", false, true);
        document.execCommand(command, false, value);
        savedRange = getSelection().getRangeAt(0).cloneRange();
        scheduleSave();
    };

    document.addEventListener("click", e => {
        if (activeEditable !== titleView) return;
        const hl = e.target.closest("#hlMenu .colorSwatch, #hlMenu .miniBtn");
        const txt = e.target.closest("#colorPopover .colorSwatch, #colorCustomApply");
        if (!hl && !txt) return;
        e.stopPropagation();
        if (txt) paint("foreColor", txt.dataset.color || document.getElementById("colorCustomInput").value);
        else paint("hiliteColor", hl.matches(".colorSwatch") ? soft(getComputedStyle(hl).backgroundColor) : "transparent");
    }, true);

    document.addEventListener("change", e => {
        if (activeEditable !== titleView || !e.target.matches('input[type="color"]')) return;
        if (e.target.closest("#hlMenu")) paint("hiliteColor", soft(e.target.value));
        else if (e.target.closest("#colorPopover")) {
            e.stopPropagation();
            paint("foreColor", e.target.value);
        }
    }, true);
})();
