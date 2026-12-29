(() => {
  const storageKey = 'vida-inteligente-dashboard-demo-v2';
  const legacyKey = 'vida-inteligente-dashboard-demo-v1';
  const blank = () => ({ water: 0, habits: { meal: false, move: false, rest: false }, mood: '', note: '' });
  const blankProfile = () => ({ name: '', goal: 'criar uma rotina saudável' });
  const dateKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  };
  const today = dateKey(new Date());
  const $ = (selector) => document.querySelector(selector);
  let history = {};
  let state = blank();
  let profile = blankProfile();

  // Carrega o histórico e o perfil local; nenhum dado é enviado a um servidor.
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && typeof saved === 'object') {
      history = saved.history && typeof saved.history === 'object' ? saved.history : {};
      profile = { ...blankProfile(), ...(saved.profile || {}) };
      if (saved.today === today && saved.state) state = { ...blank(), ...saved.state, habits: { ...blank().habits, ...(saved.state.habits || {}) } };
    } else {
      const old = JSON.parse(localStorage.getItem(legacyKey) || 'null');
      if (old && typeof old === 'object') state = { ...blank(), ...old, habits: { ...blank().habits, ...(old.habits || {}) } };
    }
  } catch (_) { history = {}; state = blank(); profile = blankProfile(); }

  const countHabits = (value) => Object.values(value.habits || {}).filter(Boolean).length;
  const trimHistory = () => {
    const keep = new Set();
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      keep.add(dateKey(date));
    }
    Object.keys(history).forEach(key => { if (!keep.has(key)) delete history[key]; });
  };
  const save = () => {
    history[today] = { habits: { ...state.habits }, count: countHabits(state), water: state.water, mood: state.mood, note: state.note };
    trimHistory();
    try {
      localStorage.setItem(storageKey, JSON.stringify({ today, state, history, profile }));
      $('#note-status').textContent = 'Salvo somente neste navegador.';
    } catch (_) {
      $('#note-status').textContent = 'Não foi possível salvar neste navegador.';
      $('#profile-feedback').textContent = 'Não foi possível salvar o perfil neste navegador.';
    }
  };
  const renderWeek = () => {
    const container = $('#week-chart');
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = dateKey(date);
      const item = key === today ? { count: countHabits(state) } : history[key];
      days.push({ label: new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(date).replace('.', ''), count: item ? Number(item.count) || 0 : 0, key });
    }
    container.innerHTML = days.map(day => {
      const height = Math.max(0, Math.min(3, day.count)) / 3 * 100;
      const label = day.key === today ? 'Hoje' : day.label;
      return '<div class="week-day" aria-label="' + label + ': ' + day.count + ' de 3 hábitos"><div class="week-bar-track"><div class="week-bar" style="height:' + height + '%"></div></div><strong>' + day.count + '/3</strong><small>' + label + '</small></div>';
    }).join('');
  };
  const render = () => {
    const count = countHabits(state);
    $('#progress-count').textContent = count;
    $('#progress-fill').style.width = (count / 3 * 100) + '%';
    $('#progress-message').textContent = count === 3 ? 'Você concluiu os três passos de hoje. Celebre esse cuidado!' : count === 0 ? 'Todo começo vale. Marque um hábito quando concluir.' : 'Você já concluiu ' + count + ' passo(s). Continue no seu ritmo.';
    $('#water-count').textContent = state.water;
    document.querySelectorAll('[data-habit]').forEach(input => { input.checked = Boolean(state.habits[input.dataset.habit]); });
    document.querySelectorAll('[data-mood]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mood === state.mood)));
    $('#mood-feedback').textContent = state.mood ? 'Check-in registrado: ' + state.mood + '. Obrigado por perceber como você está.' : 'Seu bem-estar importa tanto quanto qualquer meta.';
    $('#daily-note').value = state.note;
    $('#note-length').textContent = state.note.length + '/240';
    $('#profile-name').value = profile.name;
    $('#profile-goal').value = profile.goal;
    $('#profile-feedback').textContent = profile.name ? 'Perfil de ' + profile.name + ' salvo neste navegador.' : 'Seu perfil fica salvo apenas neste navegador.';
    renderWeek();
  };

  $('#profile-name').addEventListener('change', event => {
    profile.name = event.target.value.trim().slice(0, 30);
    save(); render();
  });
  $('#profile-goal').addEventListener('change', event => {
    profile.goal = event.target.value;
    save(); render();
  });
  document.querySelectorAll('[data-habit]').forEach(input => input.addEventListener('change', () => {
    state.habits[input.dataset.habit] = input.checked; save(); render();
  }));
  $('#add-water').addEventListener('click', () => { state.water = Math.min(30, state.water + 1); save(); render(); });
  $('#remove-water').addEventListener('click', () => { state.water = Math.max(0, state.water - 1); save(); render(); });
  document.querySelectorAll('[data-mood]').forEach(button => button.addEventListener('click', () => { state.mood = button.dataset.mood; save(); render(); }));
  $('#daily-note').addEventListener('input', event => {
    state.note = event.target.value.slice(0, 240); save();
    $('#note-length').textContent = state.note.length + '/240';
  });
  $('#reset-day').addEventListener('click', () => {
    if (confirm('Quer limpar os registros de hoje nesta demonstração?')) {
      state = blank(); save(); render();
      $('#note-status').textContent = 'Registros de hoje reiniciados.';
    }
  });

  const workoutPlans = {
    home: { title: 'Circuito iniciante em casa · cerca de 15 minutos', items: ['Aquecimento leve: 3 minutos marchando no lugar.', 'Sentar e levantar de uma cadeira: 2 séries confortáveis.', 'Flexão na parede: 2 séries confortáveis.', 'Marcha parada: 2 minutos em ritmo leve.', 'Finalize com respiração tranquila e alongamento suave.'] },
    gym: { title: 'Sessão geral para iniciantes · cerca de 25 minutos', items: ['Aquecimento em bicicleta ou esteira: 5 minutos leves.', 'Leg press leve: 2 séries controladas.', 'Remada sentada: 2 séries controladas.', 'Supino em máquina: 2 séries controladas.', 'Finalize com caminhada leve e mobilidade. Peça orientação sobre os aparelhos.'] },
    gentle: { title: 'Movimento leve · cerca de 10 minutos', items: ['Respiração tranquila por 1 minuto.', 'Mobilidade suave de ombros e braços.', 'Caminhada confortável em local plano, se for seguro.', 'Movimentos leves de tornozelos e quadris, sem forçar.', 'Encerre com uma pausa e observe como se sente.'] }
  };
  const mealSets = [
    [['Café da manhã','Aveia com banana e iogurte natural.'],['Almoço','Arroz, feijão, legumes e uma fonte de proteína como ovos ou frango.'],['Lanche','Uma fruta e um punhado de castanhas, se gostar.'],['Jantar','Omelete com legumes e uma porção de carboidrato, como batata ou pão.']],
    [['Café da manhã','Pão integral com ovo e uma fruta.'],['Almoço','Prato colorido com arroz, feijão, salada e peixe ou outra proteína.'],['Lanche','Iogurte natural com fruta.'],['Jantar','Sopa de legumes com lentilha ou frango e pão.']],
    [['Café da manhã','Vitamina de fruta com leite ou bebida que você costuma consumir, acompanhada de aveia.'],['Almoço','Macarrão com molho de tomate, legumes e carne moída ou lentilha.'],['Lanche','Pão com queijo e tomate.'],['Jantar','Arroz, feijão, vegetais refogados e ovos.']]
  ];
  let mealSetIndex = 0;
  const renderWorkout = () => {
    const plan = workoutPlans[$('#workout-type').value];
    $('#workout-plan').innerHTML = '<h3>' + plan.title + '</h3><ol>' + plan.items.map(item => '<li>' + item + '</li>').join('') + '</ol>';
  };
  const renderMeals = () => {
    $('#meal-ideas').innerHTML = mealSets[mealSetIndex].map(([label, idea]) => '<div class="meal-idea"><strong>' + label + '</strong><span>' + idea + '</span></div>').join('');
  };
  $('#workout-type').addEventListener('change', renderWorkout);
  $('#refresh-meals').addEventListener('click', () => { mealSetIndex = (mealSetIndex + 1) % mealSets.length; renderMeals(); });

  const now = new Date();
  $('#today-label').textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  trimHistory();
  render();
  renderWorkout();
  renderMeals();
})();