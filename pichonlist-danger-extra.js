/**
 * PichonList Premium — doble confirmación ampliada
 * Incluí este archivo DESPUÉS del script principal de PichonList:
 *   <script src="pichonlist-danger-extra.js"></script>
 *
 * Sobrescribe openResetFinalWarning / openResetAllConfirm para mostrar
 * más estadísticas en el modal de peligro (sin tocar el HTML base).
 */
(function () {
    'use strict';

    function plural(n, one, many) {
        return n === 1 ? one : (many || one + 's');
    }

    function countDoneItems() {
        if (!window.state || !Array.isArray(state.items)) return 0;
        return state.items.filter(i => i.done).length;
    }

    function countPendingItems() {
        if (!window.state || !Array.isArray(state.items)) return 0;
        return state.items.filter(i => !i.done).length;
    }

    function countFreeLists() {
        if (!window.state || !Array.isArray(state.lists)) return 0;
        return state.lists.filter(l => !l.topicId).length;
    }

    function buildDangerStatsHTML() {
        const topics = (state.topics || []).length;
        const lists = (state.lists || []).length;
        const items = (state.items || []).length;
        const images = Object.keys(state.images || {}).length;
        const done = countDoneItems();
        const pending = countPendingItems();
        const freeLists = countFreeLists();
        const customImp = (state.customImportance || []).length;
        const customTypes = (state.customTypes || []).length;
        const folders = (state.folders || []).length;

        const cells = [
            [topics, plural(topics, 'Tema', 'Temas')],
            [lists, plural(lists, 'Lista', 'Listas')],
            [items, plural(items, 'Elemento', 'Elementos')],
            [images, plural(images, 'Imagen', 'Imágenes')],
            [pending, plural(pending, 'Pendiente', 'Pendientes')],
            [done, plural(done, 'Completado', 'Completados')],
            [freeLists, plural(freeLists, 'Lista libre', 'Listas libres')],
            [customImp, plural(customImp, 'Importancia custom', 'Importancias custom')],
            [customTypes, plural(customTypes, 'Tipo custom', 'Tipos custom')],
            [folders, plural(folders, 'Carpeta custom', 'Carpetas custom')]
        ];

        return cells
            .map(([n, label]) => `<div class="danger-stat"><strong>${n}</strong>${label}</div>`)
            .join('');
    }

    function buildFirstConfirmMsg() {
        const topics = (state.topics || []).length;
        const lists = (state.lists || []).length;
        const items = (state.items || []).length;
        const images = Object.keys(state.images || {}).length;
        const pending = countPendingItems();
        const done = countDoneItems();
        const customImp = (state.customImportance || []).length;
        const customTypes = (state.customTypes || []).length;
        const folders = (state.folders || []).length;

        return (
            `¿Querés vaciar <strong>todas las listas, temas y elementos</strong>?<br>` +
            `Se eliminarán <strong>${topics} ${plural(topics, 'tema')}</strong>, ` +
            `<strong>${lists} ${plural(lists, 'lista')}</strong>, ` +
            `<strong>${items} ${plural(items, 'elemento')}</strong> ` +
            `(${pending} pendientes · ${done} completados), ` +
            `<strong>${images} ${plural(images, 'imagen', 'imágenes')}</strong>, ` +
            `<strong>${customImp} ${plural(customImp, 'importancia custom', 'importancias custom')}</strong>, ` +
            `<strong>${customTypes} ${plural(customTypes, 'tipo custom', 'tipos custom')}</strong> ` +
            `y <strong>${folders} ${plural(folders, 'carpeta custom', 'carpetas custom')}</strong>.<br><br>` +
            `En el siguiente paso te pediremos una <strong>última confirmación</strong>.`
        );
    }

    // ── Sobrescribir funciones globales ──
    window.openResetAllConfirm = function openResetAllConfirm() {
        if (typeof openConfirmDelete !== 'function') return;
        openConfirmDelete(buildFirstConfirmMsg(), () => {
            window.openResetFinalWarning();
        }, 'Sí, continuar');
    };

    window.openResetFinalWarning = function openResetFinalWarning() {
        const stats = document.getElementById('reset-danger-stats');
        if (stats) {
            stats.innerHTML = buildDangerStatsHTML();
            // Grid más denso si hay muchas celdas
            stats.style.gridTemplateColumns = 'repeat(2, 1fr)';
        }

        // Actualizar texto del checkbox si existe
        const checkLabel = document.querySelector('label.danger-check-row span:not(.danger-custom-check)');
        if (checkLabel) {
            checkLabel.textContent =
                'Sí, entiendo que voy a perder todos mis temas, listas, elementos, imágenes, tipos, carpetas e importancias para siempre.';
        }

        const check = document.getElementById('reset-final-check');
        const btn = document.getElementById('btn-reset-final');
        if (check) check.checked = false;
        if (btn) btn.disabled = true;

        if (typeof openModal === 'function') openModal('modal-reset-final');
    };

    // Asegurar que el change del checkbox siga funcionando
    if (typeof window.onResetFinalCheckChange !== 'function') {
        window.onResetFinalCheckChange = function () {
            const check = document.getElementById('reset-final-check');
            const btn = document.getElementById('btn-reset-final');
            if (btn) btn.disabled = !(check && check.checked);
        };
    }
})();
