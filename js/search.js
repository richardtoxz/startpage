// Barra de pesquisa e menu de buscadores
const searchInput = document.getElementById('search-input');
const engineToggle = document.getElementById('search-engine-toggle');
const engineMenu = document.getElementById('search-engine-menu');
const smallScreen = matchMedia('(max-width: 768px)');

const savedEngine = loadText(STORAGE_KEYS.searchEngine);
let engineChosen = Object.keys(SEARCH_ENGINES).includes(savedEngine);
let currentEngine = engineChosen ? savedEngine : DEFAULT_ENGINE;

function createEngineIcon(engine) {
    const icon = new Image();
    icon.src = `assets/icons/${engine}.svg`;
    icon.alt = '';
    return icon;
}

function updateSearchBar() {
    engineToggle.replaceChildren(createEngineIcon(currentEngine));
    if (engineChosen) searchInput.placeholder = `Buscar (${SEARCH_ENGINES[currentEngine].name})`;
    else searchInput.placeholder = smallScreen.matches ? 'Pesquisar' : 'O que você gostaria de pesquisar hoje?';
}

function toggleEngineMenu(open) {
    engineMenu.classList.toggle('active', open);
    engineToggle.classList.toggle('active', open);
}

function chooseEngine(engine) {
    currentEngine = engine;
    engineChosen = true;
    saveText(STORAGE_KEYS.searchEngine, engine);
    updateSearchBar();
    toggleEngineMenu(false);
    searchInput.focus();
}

function createEngineOption([engine, { name }]) {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'search-engine-option';
    option.dataset.engine = engine;
    option.append(createEngineIcon(engine), name);
    option.addEventListener('click', () => chooseEngine(engine));
    return option;
}

function search(query) {
    const { url, copyQuery } = SEARCH_ENGINES[currentEngine];
    if (copyQuery) copyText(query);
    openInNewTab(url + encodeURIComponent(query));
}

document.getElementById('search-form').addEventListener('submit', event => {
    event.preventDefault();
    const query = searchInput.value.trim();
    const [, shortcut, text] = query.match(SHORTCUT_PATTERN) ?? [];
    if (shortcut && !text) return; // só o atalho, ainda sem o que buscar

    if (shortcut) openInNewTab(SHORTCUTS[shortcut.toLowerCase()](text));
    else if (query) search(query);
    searchInput.value = '';
});

engineToggle.addEventListener('click', () => toggleEngineMenu());
document.addEventListener('click', event => {
    if (!event.target.closest('.search-engine')) toggleEngineMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    toggleEngineMenu(false);
    searchInput.focus();
});
smallScreen.addEventListener('change', updateSearchBar);

engineMenu.append(...Object.entries(SEARCH_ENGINES).map(createEngineOption));
updateSearchBar();
