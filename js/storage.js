// Dados salvos no navegador. Se ele bloquear o armazenamento, a página funciona sem salvar.
const STORAGE_KEYS = {
    theme: 'preferredThemeV1',
    searchEngine: 'searchEngineV1',
    customBookmarks: 'customBookmarksV1',
    removedDefaults: 'removedDefaultBookmarksV1'
};

function loadText(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}

function saveText(key, text) {
    try { localStorage.setItem(key, text); } catch { }
}

function loadList(key) {
    try { return JSON.parse(loadText(key)) ?? []; } catch { return []; }
}

function saveList(key, list) {
    saveText(key, JSON.stringify(list));
}
