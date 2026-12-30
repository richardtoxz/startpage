// Tema claro e escuro
const THEME_BAR_COLORS = { light: '#d9d9d9', dark: '#0f1115' };

let currentTheme = loadText(STORAGE_KEYS.theme)
    ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const oppositeTheme = () => currentTheme === 'dark' ? 'light' : 'dark';

function showTheme(theme) {
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    // Cor da barra de endereço nos navegadores que permitem (Safari, Chrome Android...)
    document.querySelector('meta[name="theme-color"]').content = THEME_BAR_COLORS[theme];
}

showTheme(currentTheme);

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');

    toggle.addEventListener('click', () => {
        currentTheme = oppositeTheme();
        saveText(STORAGE_KEYS.theme, currentTheme);
        showTheme(currentTheme);
    });

    // Prévia do outro tema, só com mouse: no toque, o iPhone ignoraria o primeiro clique
    toggle.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') showTheme(oppositeTheme());
    });
    toggle.addEventListener('pointerleave', () => showTheme(currentTheme));
});
