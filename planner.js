(() => {
const $=s=>document.querySelector(s);
const workoutLibrary={
home:[
{title:'Movimento A · corpo todo',items:['Aquecimento leve e marcha no lugar.','Sentar e levantar de uma cadeira, em ritmo confortável.','Flexão na parede.','Elevação de panturrilhas com apoio.','Respiração e mobilidade suave.']},
{title:'Movimento B · mobilidade e caminhada',items:['Caminhada confortável ou marcha parada.','Mobilidade de ombros e quadris sem forçar.','Passos laterais com apoio próximo.','Alongamento leve, sem dor.']},
{title:'Movimento C · força leve',items:['Aquecimento leve.','Ponte de quadril, se confortável.','Flexão na parede.','Sentar e levantar de uma cadeira.','Relaxamento e respiração.']}
],
gym:[
{title:'Sessão A · corpo todo',items:['Aquecimento em bicicleta ou esteira.','Leg press com carga leve e técnica orientada.','Remada sentada na máquina.','Supino em máquina.','Volta à calma.']},
{title:'Sessão B · corpo todo',items:['Aquecimento leve.','Puxada frontal na máquina com orientação.','Cadeira flexora com carga leve.','Elevação de panturrilha com apoio.','Volta à calma.']},
{title:'Sessão C · movimento geral',items:['Aquecimento leve.','Exercícios de mobilidade.','Máquinas de membros superiores e inferiores com orientação.','Caminhada confortável.']}
],
outside:[
{title:'Caminhada e mobilidade A',items:['Caminhada em local plano e seguro, em ritmo confortável.','Pausa para água conforme sua sede e rotina.','Mobilidade suave de ombros e tornozelos.']},
{title:'Caminhada e mobilidade B',items:['Caminhada leve, podendo alternar com pausas.','Movimentos suaves de braços.','Alongamento confortável, sem insistir na dor.']},
{title:'Caminhada e mobilidade C',items:['Caminhada confortável em local seguro.','Pequenas pausas conforme necessário.','Respiração tranquila ao finalizar.']}
]};
const meals={
all:[['Café da manhã','Pão com ovos e uma fruta.'],['Almoço','Arroz, feijão, salada e frango, peixe ou ovos.'],['Lanche','Iogurte natural com fruta ou uma opção que você goste.'],['Jantar','Legumes, uma fonte de proteína e arroz, batata ou pão.']],
vegetarian:[['Café da manhã','Aveia com banana e iogurte ou bebida vegetal.'],['Almoço','Arroz, feijão, salada e tofu ou ovos.'],['Lanche','Fruta com castanhas ou iogurte.'],['Jantar','Omelete ou lentilha com legumes e batata.']],
'no-red':[['Café da manhã','Pão com queijo ou ovos e uma fruta.'],['Almoço','Arroz, feijão, salada e frango, peixe ou ovos.'],['Lanche','Fruta e iogurte natural.'],['Jantar','Sopa de legumes com frango ou grão-de-bico e pão.']],
simple:[['Café da manhã','Pão, ovo e banana.'],['Almoço','Arroz, feijão, legumes da estação e uma proteína acessível.'],['Lanche','Fruta da estação.'],['Jantar','Reaproveite com segurança os alimentos do almoço, variando os vegetais.']]
};
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#planner-form').addEventListener('submit',e=>{
e.preventDefault();
const data=Object.fromEntries(new FormData(e.currentTarget).entries());
const days=Number(data.days),duration=Number(data.duration);
const levelLabel={beginner:'iniciante',some:'retomada/irregular',regular:'regular'}[data.level];
const goalLabel={fitness:'mais condicionamento e disposição',weight:'hábitos sustentáveis ligados ao emagrecimento',food:'organização alimentar',routine:'uma rotina saudável'}[data.goal];
const plan=workoutLibrary[data.place];
const sessions=Array.from({length:days},(_,i)=>plan[i%plan.length]);
const mealSet=meals[data['food-style']];
const schedule=sessions.map((session,i)=>'<div class="schedule-item"><div class="schedule-day">Dia '+(i+1)+'</div><div><strong>'+safe(session.title)+'</strong><ol>'+session.items.map(x=>'<li>'+safe(x)+'</li>').join('')+'</ol></div></div>').join('');
const mealCards=mealSet.map(([name,idea])=>'<div class="meal-idea"><strong>'+safe(name)+'</strong><span>'+safe(idea)+'</span></div>').join('');
const mealsCount=data.meals==='flex'?'flexível':data.meals+' refeições';
$('#plan-result').innerHTML='<div class="card-heading"><div><span class="eyebrow">PLANO SUGERIDO</span><h2>Uma semana possível</h2></div><span class="soft-icon">✦</span></div><p class="plan-summary">Foco: <strong>'+safe(goalLabel)+'</strong>. Nível informado: <strong>'+safe(levelLabel)+'</strong>. Sugestão: <strong>'+days+' sessões</strong> de até '+duration+' minutos, respeitando pausas e recuperação.</p><h3 class="result-heading">Movimento da semana</h3>'+schedule+'<h3 class="result-heading">Ideias de refeições</h3><p class="muted">Exemplos flexíveis para inspirar suas escolhas. Ajuste ingredientes e quantidades às suas necessidades e preferências.</p>'+mealCards+'<p class="plan-disclaimer">Você informou preferência por '+safe(data['food-style']==='all'?'alimentação variada':data['food-style']==='vegetarian'?'alimentação vegetariana':data['food-style']==='no-red'?'evitar carne vermelha':'refeições simples e econômicas')+' e '+safe(mealsCount)+'. As sugestões não verificam alergias ou adequação clínica. Não force exercícios nem tente compensar refeições.</p><button type="button" class="text-btn print-plan" id="print-plan">Imprimir / salvar plano</button>';
$('#print-plan').addEventListener('click',()=>window.print());
$('#plan-result').scrollIntoView({behavior:'smooth',block:'start'});
});
})();