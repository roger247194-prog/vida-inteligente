# Sprint 02 — Histórico semanal e consistência

## Objetivo
Aumentar o valor diário do painel sem esperar pela integração de backend: mostrar a consistência dos hábitos ao longo dos últimos sete dias, mantendo os dados apenas no navegador e deixando explícito que ainda é uma demonstração.

## Trabalho dos cinco agentes

### Agente 1 — Saúde e hábitos
- Acompanhamento semanal conta hábitos marcados, não peso, calorias ou resultados corporais.
- A visualização não classifica dias como fracasso e não cria metas clínicas.
- Hidratação continua sendo um registro pessoal, sem recomendação universal.

### Agente 2 — UX, visual e marketing
- Novo cartão “Últimos 7 dias” integrado ao painel futurista.
- Barras mostram de zero a três hábitos concluídos por dia.
- Rótulos de dia e contagem ajudam a interpretar a visualização.

### Agente 3 — Engenharia
- Histórico diário com chave de data local (AAAA-MM-DD).
- Dados limitados aos sete dias recentes.
- Migração de dados existentes da chave de demonstração v1 para a nova estrutura v2 quando o usuário interagir e salvar.
- Atualização automática da visão semanal após cada alteração.
- Nenhum serviço externo, conta ou IA foi conectado.

### Agente 4 — Qualidade e segurança
- Limite de 30 registros de hidratação mantido.
- Campo de anotação continua limitado a 240 caracteres.
- Histórico permanece no armazenamento local do navegador.
- O botão de reiniciar limpa os dados do dia atual, sem apagar os dias anteriores.
- Risco residual: limpar os dados do navegador pode apagar o histórico; não há sincronização ou backup.

### Agente 5 — Auditoria
- Entrega compatível com o escopo demonstrativo e sem alegações médicas.
- Antes de produção, ainda são necessários backend, autenticação, banco de dados protegido, consentimento e controles LGPD, exclusão/exportação de dados, testes automatizados e revisão de segurança.

## Validação manual recomendada
1. Abrir o painel e confirmar o cartão “Últimos 7 dias”.
2. Marcar um hábito e verificar se a contagem de hoje muda.
3. Atualizar a página e confirmar que os registros de hoje permanecem.
4. Adicionar e remover um copo de água.
5. Registrar humor e uma pequena vitória.
6. Usar “Reiniciar demonstração” e confirmar que apenas o dia atual é zerado.
7. Testar em tela estreita e em desktop.

## Próxima sprint sugerida
Construir uma experiência de perfil local clara e um plano técnico de backend seguro. Antes de conectar IA, escolher infraestrutura para autenticação, armazenamento e chamadas de modelo no servidor; nunca colocar segredos no frontend ou no repositório público.
