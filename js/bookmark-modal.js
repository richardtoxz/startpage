// Janela única para adicionar e editar favoritos
const BOOKMARK_COLORS = ['#848282', '#9a9797', '#6e6c6c', '#b0adad', '#4d4b4b', '#1c2229'];

const bookmarkModal = document.getElementById('bookmark-modal');
const bookmarkForm = bookmarkModal.querySelector('form');
const deleteButton = document.getElementById('delete-bookmark');

let editedBookmark = null;

function createColorSwatch(color) {
    const swatch = document.createElement('input');
    Object.assign(swatch, { type: 'radio', name: 'color', value: color, className: 'color-swatch' });
    swatch.setAttribute('aria-label', color);
    swatch.style.setProperty('--color', color);
    return swatch;
}

function readBookmarkForm() {
    const { name, url, color } = bookmarkForm.elements;
    return { name: name.value.trim(), url: completeUrl(url.value.trim()), color: color.value };
}

function updatePreview() {
    const bookmark = readBookmarkForm();
    fillBookmark(document.getElementById('bookmark-preview'), { ...bookmark, name: bookmark.name || 'Exemplo' });
}

// Sem favorito, abre para adicionar; com favorito, para editar
function openBookmarkModal(bookmark = null) {
    const { name, url, color } = bookmarkForm.elements;
    editedBookmark = bookmark;
    document.getElementById('modal-title').textContent = bookmark ? 'Editar Bookmark' : 'Novo Bookmark';
    deleteButton.hidden = !bookmark;
    deleteButton.textContent = 'Excluir';
    name.value = bookmark?.name ?? '';
    url.value = bookmark?.url ?? '';
    url.setCustomValidity('');
    color.value = BOOKMARK_COLORS.includes(bookmark?.color) ? bookmark.color : BOOKMARK_COLORS[0];

    updatePreview();
    bookmarkModal.hidden = false;
    document.body.style.overflow = 'hidden';
    name.focus();
    bookmarkForm.scrollTop = 0;
}

function closeBookmarkModal() {
    bookmarkModal.hidden = true;
    document.body.style.overflow = '';
}

bookmarkForm.addEventListener('input', () => {
    bookmarkForm.elements.url.setCustomValidity('');
    updatePreview();
});
bookmarkForm.addEventListener('submit', event => {
    event.preventDefault();
    const bookmark = readBookmarkForm();
    if (!bookmark.name) return;
    if (!bookmark.url) {
        const { url } = bookmarkForm.elements;
        url.setCustomValidity('Digite o endereço do site, como claude.ai');
        url.reportValidity();
        return;
    }
    replaceBookmark(editedBookmark, bookmark);
    closeBookmarkModal();
});

deleteButton.addEventListener('click', () => {
    // Confirmação no próprio botão: confirm() é ignorado em alguns navegadores embutidos
    if (deleteButton.textContent === 'Excluir') {
        deleteButton.textContent = 'Confirmar?';
        return;
    }
    replaceBookmark(editedBookmark, null);
    closeBookmarkModal();
});

bookmarkModal.addEventListener('click', event => {
    if (event.target === bookmarkModal || event.target.closest('[data-close]')) closeBookmarkModal();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeBookmarkModal();
});
document.getElementById('add-bookmark').addEventListener('click', () => openBookmarkModal());

document.getElementById('color-palette').append(...BOOKMARK_COLORS.map(createColorSwatch));
