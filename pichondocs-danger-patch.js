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
        const title = plainText(item && item.title);
        const bodyHtml = (item && item.content) || '';
        const bodyText = plainText(bodyHtml);
        const fullText = (title + ' ' + bodyText).trim();
        const chars = fullText.length;
        const words = fullText ? fullText.split(/\s+/).filter(Boolean).length : 0;
        const tmp = document.createElement('div');
        tmp.innerHTML = bodyHtml;
        return {
            chars: chars,
            words: words,
            images: tmp.querySelectorAll('img, .pdoc-figure').length,
            codeBlocks: tmp.querySelectorAll('.pdoc-codeblock, pre').length,
            tables: tmp.querySelectorAll('.pdoc-table, table').length,
            todos: tmp.querySelectorAll('.pdoc-todo-item, .pdoc-check').length,
            rules: tmp.querySelectorAll('.pdoc-rule, hr').length
        };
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
        return cells.map(function (pair) {
            return '<div class="danger-stat"><strong>' + pair[0] + '</strong>' + pair[1] + '</div>';
        }).join('');
    }

    function openFinal() {
        if (typeof pendingPermDeleteId === 'undefined' || pendingPermDeleteId == null) return;
        if (typeof trashNotes === 'undefined' || !Array.isArray(trashNotes)) return;
        var item = trashNotes.find(function (x) { return x.id === pendingPermDeleteId; });
        if (!item) {
            if (typeof closePermDeleteModal1 === 'function') closePermDeleteModal1();
            return;
        }

        var name = plainText(item.title).trim() || 'esta nota';
        var stats = analyzeNote(item);

        var nameEl = document.getElementById('permDeleteName2');
        if (nameEl) nameEl.textContent = name;

        var statsEl = document.getElementById('perm-danger-stats');
        if (statsEl) statsEl.innerHTML = buildNoteStatsHTML(stats);

        var check = document.getElementById('perm-final-check');
        var btn = document.getElementById('btn-perm-final');
        if (check) check.checked = false;
        if (btn) btn.disabled = true;

        if (typeof closePermDeleteModal1 === 'function') closePermDeleteModal1();
        var modal = document.getElementById('permDeleteModal2');
        if (modal) modal.classList.add('show');
    }

    window.openPermDeleteModal2 = openFinal;
    window.onPermFinalCheckChange = function () {
        var check = document.getElementById('perm-final-check');
        var btn = document.getElementById('btn-perm-final');
        if (btn) btn.disabled = !(check && check.checked);
    };

    function boot() {
        var nextBtn = document.getElementById('permDeleteNext');
        if (nextBtn && nextBtn.dataset.dangerNext !== '1') {
            nextBtn.dataset.dangerNext = '1';
            nextBtn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopImmediatePropagation();
                openFinal();
            }, true);
        }

        var btn = document.getElementById('btn-perm-final');
        if (btn && btn.dataset.dangerHooked !== '1') {
            btn.dataset.dangerHooked = '1';
            btn.addEventListener('click', function (e) {
                var check = document.getElementById('perm-final-check');
                if (!check || !check.checked) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    return;
                }
                if (typeof confirmPermDelete === 'function') confirmPermDelete();
            });
        }

        var cancel = document.getElementById('permDeleteCancel2');
        if (cancel && cancel.dataset.dangerHooked !== '1') {
            cancel.dataset.dangerHooked = '1';
            cancel.addEventListener('click', function () {
                if (typeof closePermDeleteModal2 === 'function') closePermDeleteModal2();
            });
        }
    }

    boot();
    setTimeout(boot, 0);
    setTimeout(boot, 400);
})();
