# Sprint 01 — Painel inicial do Vida Inteligente

## Objetivo
Entregar uma primeira área pessoal demonstrativa, mantendo o escopo do MVP para adultos (18+) e sem apresentar o protótipo como serviço médico ou produto com IA já conectada.

## Entregas coordenadas pelos cinco agentes

### Agente 1 — Saúde, emagrecimento e hábitos
- Hábitos simples e não punitivos: alimentação com atenção, movimento adequado e descanso.
- Hidratação como registro pessoal, sem prescrever uma quantidade universal de água.
- Check-in de bem-estar sem diagnóstico ou interpretação clínica.
- Sem metas de peso, calorias ou emagrecimento automático nesta etapa.

### Agente 2 — Visual, experiência e marketing
- Painel responsivo com identidade visual verde/sálvia já usada na página inicial.
- Cartões para progresso, hidratação, hábitos, check-in e pequena vitória.
- Estados visuais claros, linguagem acolhedora e navegação de retorno.

### Agente 3 — Código e preparação da IA
- Página independente `dashboard.html`, estilos em `dashboard.css` e interações em `dashboard.js`.
- Registros demonstrativos salvos apenas no armazenamento local do navegador.
- Nenhuma chave de API, serviço externo ou credencial adicionada ao frontend.
- IA ainda não conectada; integração futura deverá ocorrer por backend seguro.

### Agente 4 — Testes, bugs e segurança
- Controles com rótulos acessíveis e estados de botão anunciados por `aria-pressed`.
- Limite de 240 caracteres no registro pessoal.
- Contador de hidratação limitado a 30 registros na demonstração e ação para desfazer.
- Tratamento de falha de leitura/gravação do armazenamento local.
- Aviso explícito para não guardar dados médicos ou sensíveis neste protótipo.

### Agente 5 — Auditoria e aperfeiçoamento
- Escopo revisado: demonstração, não conta real nem prontuário.
- Próximos bloqueios antes de produção: autenticação, backend, banco protegido, consentimento, política de privacidade/LGPD, exclusão/exportação de dados, testes reais em navegadores e revisão profissional do conteúdo de saúde.

## Como validar manualmente
1. Abrir a página inicial e concluir o onboarding como adulto.
2. Clicar em “Conhecer meu painel”.
3. Marcar e desmarcar hábitos e observar o progresso.
4. Adicionar e desfazer um copo de água.
5. Selecionar um check-in e escrever uma pequena vitória.
6. Atualizar a página e confirmar que os dados demonstrativos permanecem no mesmo navegador.
7. Usar “Reiniciar demonstração” e confirmar a limpeza.

## Limitações conhecidas
- Dados não sincronizam entre dispositivos e não ficam associados a uma conta.
- Não há IA, login, API, servidor ou acompanhamento clínico.
- A demonstração usa armazenamento local do navegador; apagar dados do navegador pode apagá-los.
