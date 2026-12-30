// Ícones monocromáticos dos favoritos (coleção Simple Icons)

// Só os sites em que o nome do ícone é diferente do nome do domínio
const ICON_EXCEPTIONS = {
    'x.com': 'x',
    'dev.to': 'devdotto',
    't.me': 'telegram',
    'youtu.be': 'youtube',
    'steampowered.com': 'steam',
    'steamcommunity.com': 'steam',
    'outlook.live.com': 'microsoftoutlook',
    'mail.google.com': 'gmail',
    'drive.google.com': 'googledrive',
    'docs.google.com': 'googledocs',
    'sheets.google.com': 'googlesheets',
    'calendar.google.com': 'googlecalendar',
    'photos.google.com': 'googlephotos',
    'meet.google.com': 'googlemeet',
    'maps.google.com': 'googlemaps',
    'translate.google.com': 'googletranslate'
};

// "https://www.loja.com.br/x" → "loja"; null quando não dá para adivinhar
function getIconName(url) {
    let host;
    try { host = new URL(url).hostname.replace(/^www\.|\.$/g, ''); } catch { return null; }
    if (!host.includes('.') || /^[\d.]+$/.test(host)) return null;

    const domain = host.match(/[^.]+\.(?:(?:com|net|org|gov|edu|co|ac)\.[^.]{2}|[^.]+)$/)[0];
    const exception = ICON_EXCEPTIONS[host] ?? ICON_EXCEPTIONS[domain];
    if (exception) return exception;

    const name = domain.split('.')[0].replace(/[^a-z0-9]/g, '');
    return name.length > 2 ? name : null;
}

// Mostra a inicial do nome e troca pelo logo do site, se ele existir
function createBookmarkIcon({ name, url, icon }) {
    const container = document.createElement('span');
    container.className = 'bookmark-icon';
    container.textContent = ([...name][0] ?? '•').toLocaleUpperCase('pt-BR');

    const iconName = getIconName(url);
    if (!icon && !iconName) return container;

    const image = new Image();
    image.alt = '';
    const showImage = () => container.replaceChildren(image);
    if (icon) showImage();
    else image.onload = showImage;
    // Os buscadores já têm ícone no projeto, e nem todos existem na coleção
    const folder = Object.hasOwn(SEARCH_ENGINES, iconName) ? 'assets/icons/' : 'https://cdn.jsdelivr.net/npm/simple-icons@9/icons/';
    image.src = icon ?? `${folder}${iconName}.svg`;
    return container;
}
