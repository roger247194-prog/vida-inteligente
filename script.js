// Navegação suave entre as seções do site.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const onboarding = document.querySelector('#onboarding');
const openButton = document.querySelector('#open-onboarding');
const closeButton = document.querySelector('#close-onboarding');
const form = document.querySelector('#welcome-form');
const formWrap = document.querySelector('#onboarding-form-wrap');
const completion = document.querySelector('#completion');
const errorMessage = document.querySelector('#form-error');

function openOnboarding() {
  onboarding.classList.remove('hidden');
  onboarding.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function closeOnboarding() {
  onboarding.classList.add('hidden');
  document.querySelector('#comecar').scrollIntoView({ behavior: 'smooth' });
}
openButton?.addEventListener('click', openOnboarding);
closeButton?.addEventListener('click', closeOnboarding);
document.querySelector('#finish-onboarding')?.addEventListener('click', () => {
  form.reset();
  completion.classList.add('hidden');
  formWrap.classList.remove('hidden');
  closeOnboarding();
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const adult = data.get('adult');
  const goal = data.get('goal');
  if (!adult || !goal) {
    errorMessage.textContent = 'Responda às duas perguntas para continuar.';
    return;
  }
  if (adult === 'no') {
    errorMessage.textContent = 'Esta primeira versão é destinada a adultos. Não vamos criar metas de emagrecimento para menores de 18 anos.';
    return;
  }
  errorMessage.textContent = '';
  document.querySelector('#completion-title').textContent = 'Vamos começar com ' + goal.toLowerCase() + '.';
  document.querySelector('#completion-copy').textContent = 'Obrigado! Esta é uma demonstração inicial. Em breve, vamos construir seu acompanhamento com passos simples e respeitando sua rotina.';
  formWrap.classList.add('hidden');
  completion.classList.remove('hidden');
});
