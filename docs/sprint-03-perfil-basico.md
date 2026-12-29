# Sprint 03 — Perfil básico

## Objetivo
Permitir que a pessoa escolha um nome/apelido opcional e um foco geral para a experiência, sem solicitar peso, idade, diagnóstico ou outros dados sensíveis.

## Entrega
- Campo de nome/apelido opcional, limitado a 30 caracteres.
- Foco selecionável entre rotina saudável, alimentação, movimento, bem-estar e emagrecimento sustentável.
- Persistência no mesmo armazenamento local já usado pelo painel.
- Compatibilidade com os registros existentes da Sprint 02.
- Cache atualizado dos arquivos CSS e JavaScript.

## Revisão das cinco frentes
1. Saúde e hábitos: objetivos escritos de forma não prescritiva e sem promessa de resultado.
2. Visual e marketing: cartão de perfil integrado ao tema futurista e responsivo.
3. Código e IA: perfil local preparado como preferência de experiência; nenhuma IA falsa ou chamada externa foi adicionada.
4. Qualidade e segurança: sem envio de dados; nome limitado; nenhum dado médico solicitado.
5. Auditoria: aviso de protótipo atualizado para explicar que perfil e registros permanecem no navegador.

## Limitações
Ainda não existe login, sincronização entre dispositivos, backend, política completa de privacidade ou IA conectada. Como o armazenamento é local, apagar os dados do navegador pode apagar o perfil. Não inserir informações médicas ou sensíveis.

## Teste manual
1. Abrir `dashboard.html` e preencher o nome opcional.
2. Escolher outro foco e atualizar a página.
3. Confirmar que as escolhas continuam salvas.
4. Marcar um hábito e conferir se o histórico semanal continua funcionando.
5. Testar em uma janela privada ou outro navegador e confirmar que o perfil local não é compartilhado entre eles.
