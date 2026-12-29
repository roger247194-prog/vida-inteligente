(() => {
  const storageKey = 'vida-inteligente-dashboard-demo-v1';
  const defaults = { water: 0, habits: { meal: false, move: false, rest: false }, mood: '', note: '' };
  let state = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && typeof saved === 'object') state = { ...defaults, ...saved, habits: { ...defaults.habits, ...(saved.habits || {}) } };
  } catch (_) { state = { ...defaults }; }
  const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {} };
  const $ = (selector) => document.querySelector(selector);
  const render = () => {
    const count = Object.values(state.habits).filter(Boolean).length;
    $('#progress-count').textContent = count;
    $('#progress-fill').style.width = (count / 3 * 100) + '%';
    $('#progress-message').textContent = count === 3 ? 'Você concluiu os três passos de hoje. Celebre esse cuidado!' : count === 0 ? 'Todo começo vale. Marque um hábito quando concluir.' : 'Você já concluiu ' + count + ' passo(s). Continue no seu ritmo.';
    $('#water-count').textContent = state.water;
    document.querySelectorAll('[data-habit]').forEach(input => { input.checked = Boolean(state.habits[input.dataset.habit]); });
    document.querySelectorAll('[data-mood]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mood === state.mood)));
    $('#mood-feedback').textContent = state.mood ? 'Check-in registrado: ' + state.mood + '. Obrigado por perceber como você está.' : 'Seu bem-estar importa tanto quanto qualquer meta.';
    $('#daily-note').value = state.note;
    $('#note-length').textContent = state.note.length + '/240';
  };
  document.querySelectorAll('[data-habit]').forEach(input => input.addEventListener('change', () => { state.habits[input.dataset.habit] = input.checked; save(); render(); }));
  $('#add-water').addEventListener('click', () => { state.water = Math.min(30, state.water + 1); save(); render(); });
  $('#remove-water').addEventListener('click', () => { state.water = Math.max(0, state.water - 1); save(); render(); });
  document.querySelectorAll('[data-mood]').forEach(button => button.addEventListener('click', () => { state.mood = button.dataset.mood; save(); render(); }));
  $('#daily-note').addEventListener('input', event => { state.note = event.target.value.slice(0, 240); save(); $('#note-length').textContent = state.note.length + '/240'; });
  $('#reset-day').addEventListener('click', () => { if (confirm('Quer limpar os registros desta demonstração neste navegador?')) { state = { ...defaults, habits: { ...defaults.habits } }; save(); render(); } });
  const now = new Date();
  $('#today-label').textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  render();
})();