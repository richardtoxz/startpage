// Buscadores e atalhos. Para adicionar um buscador, inclua aqui e
// coloque o ícone em assets/icons com o mesmo nome (ex.: duckduckgo.svg).
const DEFAULT_ENGINE = 'duckduckgo';

const SEARCH_ENGINES = {
    duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
    chatgpt: { name: 'ChatGPT', url: 'https://chatgpt.com/?q=' },
    // O Claude abre com o texto já escrito, sem enviar. A cópia é uma reserva:
    // sem login, a página de entrada pode descartar o texto.
    claude: { name: 'Claude', url: 'https://claude.ai/new?q=', copyQuery: true },
    perplexity: { name: 'Perplexity', url: 'https://www.perplexity.ai/search?q=' }
};

// Atalhos digitados antes da busca, como "yt lo-fi"
const SHORTCUTS = {
    g: text => `https://www.google.com/search?q=${encodeURIComponent(text)}`,
    yt: text => `https://www.youtube.com/results?search_query=${encodeURIComponent(text)}`,
    // Abre o artigo se o título existir; senão, mostra os resultados
    w: text => `https://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(text)}`,
    // Uma palavra abre a comunidade; uma frase pesquisa
    r: text => {
        const term = text.replace(/^\/?r\//i, '');
        return /^\w+$/.test(term)
            ? `https://www.reddit.com/r/${term}`
            : `https://www.reddit.com/search/?q=${encodeURIComponent(term)}`;
    },
    // "usuario" ou "usuario/repo" abre a página; uma frase pesquisa
    gh: text => /^[\w-]+(\/[\w.-]+)?$/.test(text)
        ? `https://github.com/${text}`
        : `https://github.com/search?type=repositories&q=${encodeURIComponent(text)}`
};

const SHORTCUT_PATTERN = new RegExp(`^(${Object.keys(SHORTCUTS).join('|')})(?:\\s+(.+))?$`, 'i');
