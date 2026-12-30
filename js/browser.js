// Funções que contornam diferenças entre navegadores

// "Claude.ai" → "https://claude.ai/"; null quando não é um endereço de site
function completeUrl(address) {
    const url = /^https?:\/\//i.test(address) ? address : `https://${address.replace(/^\/+/, '')}`;
    try {
        const { hostname, href } = new URL(url);
        // O Chrome aceita espaço no domínio e o transforma em %20
        return /^(localhost|[^%]+\.[^%]+)$/.test(hostname) ? href : null;
    } catch { return null; }
}

// Um link real é aceito em mais navegadores (e apps com navegador embutido) que window.open
function openInNewTab(url) {
    const link = document.createElement('a');
    Object.assign(link, { href: url, target: '_blank', rel: 'noopener' });
    document.body.append(link);
    link.click();
    link.remove();
}

// Cópia síncrona: no Safari, esperar a cópia terminar faz a nova aba ser bloqueada
function copyText(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { }
    field.remove();
    if (!copied) navigator.clipboard?.writeText(text).catch(error => console.warn('Falha ao copiar:', error));
}

// Clique direito no computador, toque longo no celular (o Safari do iPhone não emite contextmenu)
function onRightClickOrLongPress(element, action) {
    let timer;
    let longPressed = false;
    const cancel = () => clearTimeout(timer);

    element.addEventListener('contextmenu', event => {
        event.preventDefault();
        cancel();
        action();
    });
    element.addEventListener('touchstart', () => {
        longPressed = false;
        timer = setTimeout(() => { longPressed = true; action(); }, 550);
    }, { passive: true });
    for (const type of ['touchmove', 'touchend', 'touchcancel']) {
        element.addEventListener(type, cancel, { passive: true });
    }
    // Soltar o dedo depois do toque longo não deve abrir o site
    element.addEventListener('click', event => {
        if (longPressed) event.preventDefault();
        longPressed = false;
    });
}
