// Lista de favoritos: os padrões e os que a pessoa adicionou
const DEFAULT_BOOKMARKS = [
    { name: 'Github', url: 'https://github.com', icon: 'assets/icons/github.svg' },
    { name: 'Hack news', url: 'https://news.ycombinator.com', icon: 'assets/icons/hackernews.svg' },
    { name: 'Instagram', url: 'https://instagram.com', icon: 'assets/icons/instagram.svg' },
    { name: 'Reddit', url: 'https://reddit.com', icon: 'assets/icons/reddit.svg' },
    { name: 'X', url: 'https://x.com', icon: 'assets/icons/x.svg' },
    { name: 'Youtube', url: 'https://youtube.com', icon: 'assets/icons/youtube.svg' }
];

// Preenche um elemento com a aparência de um favorito (lista e pré-visualização)
function fillBookmark(element, bookmark) {
    const name = document.createElement('span');
    name.className = 'bookmark-name';
    name.textContent = bookmark.name;
    element.replaceChildren(createBookmarkIcon(bookmark), name);
    element.style.backgroundColor = bookmark.color ?? '';
}

function createBookmark(bookmark) {
    const link = document.createElement('a');
    link.className = 'bookmark';
    link.href = bookmark.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = 'Clique para abrir. Botão direito (ou toque longo) para editar/excluir.';
    fillBookmark(link, bookmark);
    onRightClickOrLongPress(link, () => openBookmarkModal(bookmark));
    return link;
}

function renderBookmarks() {
    const removed = loadList(STORAGE_KEYS.removedDefaults);
    const defaults = DEFAULT_BOOKMARKS.filter(({ name }) => !removed.includes(name));
    const bookmarks = [...defaults, ...loadList(STORAGE_KEYS.customBookmarks)];
    document.getElementById('bookmark-list').replaceChildren(...bookmarks.map(createBookmark));
}

// Troca `current` por `updated`. Sem `current`, adiciona; sem `updated`, exclui.
function replaceBookmark(current, updated) {
    const customs = loadList(STORAGE_KEYS.customBookmarks);
    const replacement = updated ? [updated] : [];

    if (DEFAULT_BOOKMARKS.includes(current)) {
        saveList(STORAGE_KEYS.removedDefaults, [...loadList(STORAGE_KEYS.removedDefaults), current.name]);
    }
    const index = customs.findIndex(({ name, url }) => name === current?.name && url === current?.url);
    if (index >= 0) customs.splice(index, 1, ...replacement);
    else customs.push(...replacement);

    saveList(STORAGE_KEYS.customBookmarks, customs);
    renderBookmarks();
}

renderBookmarks();
