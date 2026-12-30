// Relógio no horário de São Paulo
const TIME_ZONE = 'America/Sao_Paulo';
const timeFormat = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'medium', timeZone: TIME_ZONE });
const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full', timeZone: TIME_ZONE });

// Diferença para o relógio do aparelho. Assim a hora continua certa
// mesmo quando o navegador pausa a aba em segundo plano.
let clockOffset = 0;

function updateClock() {
    const now = new Date(Date.now() + clockOffset);
    const date = dateFormat.format(now);
    document.getElementById('time').textContent = timeFormat.format(now);
    document.getElementById('date').textContent = date[0].toUpperCase() + date.slice(1);
}

async function syncClock() {
    try {
        const response = await fetch(`https://worldtimeapi.org/api/timezone/${TIME_ZONE}`, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const { datetime } = await response.json();
        clockOffset = new Date(datetime) - Date.now();
        updateClock();
    } catch (error) {
        console.warn('Sem horário remoto, usando o do aparelho:', error.message);
    }
}

updateClock();
syncClock();
setInterval(updateClock, 1000);
setInterval(syncClock, 5 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateClock(); });
