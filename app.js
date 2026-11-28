const systems = [...document.querySelectorAll('.system-card')].map((card) => ({
  card,
  name: card.querySelector('h3').textContent.trim(),
  status: card.querySelector('.system-status'),
  telemetry: card.querySelector('.telemetry'),
  state: 'offline',
}));

const startupButton = document.querySelector('#startup-button');
const shutdownButton = document.querySelector('#shutdown-button');
const onlineCount = document.querySelector('#online-count');
const summaryStatus = document.querySelector('#summary-status');
const summaryMessage = document.querySelector('#summary-message');
const connectionState = document.querySelector('#connection-state');

let phase = 'offline';
let sequence = 0;

function setSystemState(system, state) {
  system.state = state;
  system.card.classList.remove('is-offline', 'is-booting', 'is-online');
  system.card.classList.add(`is-${state}`);
  system.card.setAttribute('aria-label', `${system.name} subsystem: ${state}`);
  system.status.className = `system-status is-${state}`;
  system.status.lastChild.textContent = state.toUpperCase();
  system.telemetry.textContent = {
    offline: 'NO SIGNAL',
    booting: 'INITIALIZING',
    online: 'MOCK SIGNAL',
  }[state];
}

function updatePanel(message) {
  const online = systems.filter((system) => system.state === 'online').length;
  onlineCount.textContent = String(online).padStart(2, '0');
  summaryMessage.textContent = message;
  summaryStatus.classList.remove('state-offline', 'state-booting', 'state-online');
  summaryStatus.classList.add(`state-${phase === 'shutting-down' ? 'booting' : phase}`);

  connectionState.textContent = {
    offline: 'SIMULATION',
    booting: 'BOOTING',
    online: 'ONLINE',
    'shutting-down': 'SHUTTING DOWN',
  }[phase];
  connectionState.className = phase === 'shutting-down' ? 'is-booting' : `is-${phase}`;

  startupButton.disabled = phase === 'booting' || phase === 'online';
  shutdownButton.disabled = phase === 'offline' || phase === 'shutting-down';
}

const delay = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

async function startup() {
  if (phase === 'booting' || phase === 'online') return;

  const currentSequence = ++sequence;
  phase = 'booting';
  updatePanel('STARTING SYSTEMS');

  for (let index = 0; index < systems.length; index += 1) {
    if (currentSequence !== sequence) return;

    const system = systems[index];
    setSystemState(system, 'booting');
    updatePanel(`BOOTING ${system.name.toUpperCase()} (${index + 1}/${systems.length})`);
    await delay(850);
    if (currentSequence !== sequence) return;

    setSystemState(system, 'online');
    updatePanel(`ONLINE ${index + 1}/${systems.length}`);
  }

  phase = 'online';
  updatePanel('ALL SYSTEMS ONLINE');
}

async function shutdown() {
  if (phase === 'offline' || phase === 'shutting-down') return;

  const currentSequence = ++sequence;
  phase = 'shutting-down';
  updatePanel('SHUTTING DOWN');

  for (let index = systems.length - 1; index >= 0; index -= 1) {
    if (currentSequence !== sequence) return;

    const system = systems[index];
    if (system.state !== 'offline') {
      setSystemState(system, 'offline');
      updatePanel(`${system.name.toUpperCase()} OFFLINE`);
      await delay(400);
    }
  }

  phase = 'offline';
  updatePanel('ALL SYSTEMS OFFLINE');
}

startupButton.addEventListener('click', startup);
shutdownButton.addEventListener('click', shutdown);
updatePanel('SIMULATION READY');
