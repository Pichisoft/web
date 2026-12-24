/**
 * PichonDocs Premium — doble confirmación estilo PichonListt
 *
 * 1) Pegá el CSS de la sección "DOBLE CONFIRMACIÓN" en el <style> de pichondocs.html
 * 2) Reemplazá el modal #permDeleteModal2 por el HTML de abajo
 * 3) Incluí este archivo al final (después de los scripts principales):
 *      <script src="pichondocs-danger-patch.js"></script>
 *
 * Adaptado a notas: muestra conteos de caracteres, palabras, imágenes, etc.
 */
(function () {
    'use strict';

    function plural(n, one, many) {
        return n === 1 ? one : (many || one + 's');
    }

    function plainText(html) {
        const d = document.createElement('div');
        d.innerHTML = html || '';
        return (d.textContent || '').replace(/\u200B/g, '').trim();
    }

    function analyzeNote(item) {
        const title = plainText(item.title);
        const bodyHtml = item.content || '';
        const bodyText = plainText(bodyHtml);

        const fullText = (title + ' ' + bodyText).trim();
        const chars = fullText.length;
        const words = fullText ? fullText.split(/\s+/).filter(Boolean).length : 0;

        const tmp = document.createElement('div');
        tmp.innerHTML = bodyHtml;
        const images = tmp.querySelectorAll('img, .pdoc-figure').length;
        const codeBlocks = tmp.querySelectorAll('.pdoc-codeblock, pre').length;
        const tables = tmp.querySelectorAll('.pdoc-table, table').length;
        const todos = tmp.querySelectorAll('.pdoc-todo-item, .pdoc-check').length;
        const rules = tmp.querySelectorAll('.pdoc-rule, hr').length;

        return { title, chars, words, images, codeBlocks, tables, todos, rules };
    }

    function buildNoteStatsHTML(stats) {
        const cells = [
            [1, 'Nota'],
            [stats.chars, plural(stats.chars, 'Carácter', 'Caracteres')],
            [stats.words, plural(stats.words, 'Palabra', 'Palabras')],
            [stats.images, plural(stats.images, 'Imagen', 'Imágenes')],
            [stats.codeBlocks, plural(stats.codeBlocks, 'Bloque de código', 'Bloques de código')],
            [stats.tables, plural(stats.tables, 'Tabla', 'Tablas')],
            [stats.todos, plural(stats.todos, 'Ítem de lista', 'Ítems de lista')],
            [stats.rules, plural(stats.rules, 'Separador', 'Separadores')]
        ];
        return cells
            .map(([n, label]) => `<div class="danger-stat"><strong>${n}</strong>${label}</div>`)
            .join('');
    }

    // ── Sobrescribir flujo de confirmación final ──
    window.openPermDeleteModal2 = function openPermDeleteModal2() {
        if (typeof pendingPermDeleteId === 'undefined' || pendingPermDeleteId == null) return;
        const item = (typeof trashNotes !== 'undefined' ? trashNotes : []).find(x => x.id === pendingPermDeleteId);
        if (!item) {
            if (typeof closePermDeleteModal1 === 'function') closePermDeleteModal1();
            return;
        }

        const name = plainText(item.title).trim() || 'esta nota';
        const stats = analyzeNote(item);

        const nameEl = document.getElementById('permDeleteName2');
        if (nameEl) nameEl.textContent = name;

        const statsEl = document.getElementById('perm-danger-stats');
        if (statsEl) statsEl.innerHTML = buildNoteStatsHTML(stats);

        const check = document.getElementById('perm-final-check');
        const btn = document.getElementById('btn-perm-final');
        if (check) check.checked = false;
        if (btn) btn.disabled = true;

        if (typeof closePermDeleteModal1 === 'function') closePermDeleteModal1();
        const modal = document.getElementById('permDeleteModal2');
        if (modal) modal.classList.add('show');
    };

    window.onPermFinalCheckChange = function onPermFinalCheckChange() {
        const check = document.getElementById('perm-final-check');
        const btn = document.getElementById('btn-perm-final');
        if (btn) btn.disabled = !(check && check.checked);
    };

    // Hook al botón de confirmar (por si el id cambió)
    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.getElementById('btn-perm-final') || document.getElementById('permDeleteConfirm');
        if (btn && !btn.dataset.dangerHooked) {
            btn.dataset.dangerHooked = '1';
            btn.addEventListener('click', (e) => {
                const check = document.getElementById('perm-final-check');
                if (check && !check.checked) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    return;
                }
            }, true);
        }
    });

    // También si el DOM ya cargó
    const btn = document.getElementById('btn-perm-final') || document.getElementById('permDeleteConfirm');
    if (btn && !btn.dataset.dangerHooked) {
        btn.dataset.dangerHooked = '1';
        btn.addEventListener('click', (e) => {
            const check = document.getElementById('perm-final-check');
            if (check && !check.checked) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
        }, true);
    }
})();
