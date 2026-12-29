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
const exerciseVisuals=[
{match:/sentar e levantar|cadeira/i,name:'Sentar e levantar da cadeira',src:'https://static.bodyspec.com/tr/d4/ef/d4efee64cadf1f2a?f=jpg&h=683&w=1024',credit:'BodySpec',url:'https://www.bodyspec.com/blog/post/bodyweight_exercises_beginner_to_advanced_blueprint',tip:'Use uma cadeira firme. Leve o quadril para trás, toque o assento com controle e levante sem impulso.'},
{match:/flexão na parede/i,name:'Flexão na parede',src:'https://images-bonnier.imgix.net/files/ifo/production/Push-up_vaeg.jpg?auto=compress%2Cformat&w=1024',credit:'I Form',url:'https://iform.se/traning/styrketraning/styrkeovningar/din-nyborjarguide-till-armhavningar',tip:'Mantenha o corpo alinhado e aproxime o peito da parede dobrando os cotovelos.'},
{match:/panturrilha/i,name:'Elevação de panturrilhas',src:'https://static.wixstatic.com/media/a1152d_d669acfc883345bca66da17a1eb9aeaa~mv2.png/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a1152d_d669acfc883345bca66da17a1eb9aeaa~mv2.png',credit:'Ouchi Personal',url:'https://www.ouchipersonal.com/post/20251018',tip:'Segure em um apoio estável, eleve os calcanhares devagar e retorne sem balançar o corpo.'},
{match:/ponte de quadril/i,name:'Ponte de quadril',src:'https://cdn.prod.openfit.com/uploads/2019/05/14110159/Glute-Bridge-A.B.jpg',credit:'Openfit',url:'https://www.amcolfit.com/blog-15-exercises-lower-body-workout.php',tip:'Deitado, mantenha os pés apoiados e eleve o quadril sem arquear exageradamente a lombar.'}
];
const visualFor=item=>exerciseVisuals.find(v=>v.match.test(item));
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
const schedule=sessions.map((session,i)=>'<div class="schedule-item"><div class="schedule-day">Dia '+(i+1)+'</div><div><strong>'+safe(session.title)+'</strong><ol>'+session.items.map(x=>{const v=visualFor(x);return '<li class="exercise-item">'+safe(x)+(v?'<figure class="exercise-visual"><img src="'+v.src+'" alt="Demonstração de '+safe(v.name)+'" loading="lazy"><figcaption><strong>'+safe(v.name)+'</strong><span>'+safe(v.tip)+'</span><small>Imagem: <a href="'+v.url+'" target="_blank" rel="noopener noreferrer">'+safe(v.credit)+'</a></small></figcaption></figure>':'')+'</li>';}).join('')+'</ol></div></div>').join('');
const mealCards=mealSet.map(([name,idea])=>'<div class="meal-idea"><strong>'+safe(name)+'</strong><span>'+safe(idea)+'</span></div>').join('');
const mealsCount=data.meals==='flex'?'flexível':data.meals+' refeições';
$('#plan-result').innerHTML='<div class="card-heading"><div><span class="eyebrow">PLANO SUGERIDO</span><h2>Uma semana possível</h2></div><span class="soft-icon">✦</span></div><p class="plan-summary">Foco: <strong>'+safe(goalLabel)+'</strong>. Nível informado: <strong>'+safe(levelLabel)+'</strong>. Sugestão: <strong>'+days+' sessões</strong> de até '+duration+' minutos, respeitando pausas e recuperação.</p><h3 class="result-heading">Movimento da semana</h3>'+schedule+'<h3 class="result-heading">Ideias de refeições</h3><p class="muted">Exemplos flexíveis para inspirar suas escolhas. Ajuste ingredientes e quantidades às suas necessidades e preferências.</p>'+mealCards+'<p class="plan-disclaimer">Você informou preferência por '+safe(data['food-style']==='all'?'alimentação variada':data['food-style']==='vegetarian'?'alimentação vegetariana':data['food-style']==='no-red'?'evitar carne vermelha':'refeições simples e econômicas')+' e '+safe(mealsCount)+'. As sugestões não verificam alergias ou adequação clínica. Não force exercícios nem tente compensar refeições.</p><button type="button" class="text-btn print-plan" id="print-plan">Imprimir / salvar plano</button>';
$('#print-plan').addEventListener('click',()=>window.print());
$('#plan-result').scrollIntoView({behavior:'smooth',block:'start'});
});
})();