/* PichonList · arreglos y borrado con hover.
   Cargar DESPUÉS del script principal, con type="module". */

const css = document.createElement('style');
css.textContent = `
/* "0 listas" duplicado */
.content-header > div:first-child .content-subtitle { display:none; }
/* La confirmación queda por encima del visor de imágenes */
#modal-confirm-delete { z-index:600; }
#modal-confirm-delete .modal { border-color:rgba(239,83,80,.55); }
#modal-confirm-delete h2 .ic { color:var(--danger); }

.pf-row { position:relative; }
.pf-row .side-btn { padding-right:68px; }
.pf-row .side-btn .count { position:absolute; right:10px; }
.pf-row .pf-del { position:absolute; right:38px; top:50%; transform:translateY(-50%); }
.pf-del, .list-card .list-card-actions .danger { opacity:0; transition:opacity .15s; }
.pf-row:hover .pf-del, .content-header:hover .pf-del,
.list-card:hover .list-card-actions .danger,
.pf-del:focus-visible, .list-card-actions .danger:focus-visible { opacity:1; }
.pf-right { display:flex; align-items:center; gap:8px; margin-left:auto; }
@media (hover:none) { .pf-del, .list-card .list-card-actions .danger { opacity:1; } }
`;
document.head.appendChild(css);

const sidebar = document.getElementById('sidebar');
const content = document.getElementById('content-area');

const topicId = btn => (btn?.getAttribute('onclick') || '').match(/type:'topic', id:'([^']+)'/)?.[1];

function trashButton(id) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-icon-sm danger pf-del';
    b.dataset.tip = 'Eliminar tema';
    b.setAttribute('aria-label', 'Eliminar tema');
    b.innerHTML = '<span class="ic ic-trash"></span>';
    b.addEventListener('click', e => {
        e.stopPropagation();
        window.openDeleteTopic(id); // abre el cartel de confirmación
    });
    return b;
}

function decorate() {
    // Papelera en cada tema de la barra lateral
    sidebar.querySelectorAll('.side-btn').forEach(btn => {
        const id = topicId(btn);
        if (!id || btn.parentElement.classList.contains('pf-row')) return;
        const row = document.createElement('div');
        row.className = 'pf-row';
        btn.before(row);
        row.append(btn, trashButton(id));
    });

    // Ocultar "Por importancia" si no tiene nada
    sidebar.querySelectorAll('.sidebar-section').forEach(s => {
        const empty = s.children.length === 1 && s.firstElementChild.classList.contains('sidebar-title');
        if (empty) s.style.display = 'none';
    });

    // Papelera a la izquierda de "0 listas" al ver un tema
    const id = topicId(sidebar.querySelector('.side-btn.active'));
    const header = content.querySelector('.content-header');
    if (id && header && !header.querySelector('.pf-right')) {
        const right = document.createElement('div');
        right.className = 'pf-right';
        const count = header.lastElementChild;
        header.appendChild(right);
        right.append(trashButton(id), count);
    }
}

const observer = new MutationObserver(decorate);
observer.observe(sidebar, { childList: true, subtree: true });
observer.observe(content, { childList: true, subtree: true });
decorate();

// Desplegables de los modales: se mostraban vacíos o con valores viejos
const syncSelects = () => document.querySelectorAll('select').forEach(s => s.nextElementSibling?._sync?.());

function wrap(name, after, before) {
    const original = window[name];
    if (typeof original !== 'function') return;
    window[name] = (...args) => {
        const data = before?.(...args);
        const result = original(...args);
        after(data);
        return result;
    };
}

['openNewListModal', 'openNewTopicModal', 'openEditListModal', 'openEditTopicModal']
    .forEach(name => wrap(name, syncSelects));

// El filtro "Estado" quedaba marcado al cambiar de vista
wrap('setScope', syncSelects, () => { document.getElementById('filter-status').value = ''; });

// Crear una lista sin tema (o en otro tema) dejaba una vista rota
wrap('confirmNewList', data => {
    if (!data) return;
    window.setScope(data.topic ? { type: 'topic', id: data.topic } : { type: 'free' });
}, () => {
    const inTopic = topicId(sidebar.querySelector('.side-btn.active'));
    const name = document.getElementById('input-list-name').value.trim();
    const topic = document.getElementById('select-list-topic').value;
    return inTopic && name && topic !== inTopic ? { topic } : null;
});

// El globito de ayuda quedaba flotando al hacer clic
document.addEventListener('click', () => document.getElementById('ps-tooltip').classList.remove('visible'), true);
