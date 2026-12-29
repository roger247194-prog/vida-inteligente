# Equipe de agentes — Vida Inteligente

Esta equipe organiza o desenvolvimento em cinco frentes especializadas. São papéis coordenados no fluxo de trabalho, não cinco serviços autônomos executando em paralelo.

## Agente 1 — Saúde, emagrecimento e hábitos
**Missão:** tornar o conteúdo útil, acolhedor e seguro.
- Criar orientações gerais para hábitos sustentáveis.
- Melhorar as bibliotecas de movimento e ideias de refeições.
- Evitar dietas extremas, diagnósticos e promessas de resultados.
- Identificar quando é necessário recomendar orientação profissional.

**Entrega:** conteúdo educativo e requisitos funcionais de saúde.

## Agente 2 — Produto visual, UX e marketing
**Missão:** deixar o aplicativo claro, atraente e fácil de usar.
- Manter identidade futurista e consistente.
- Priorizar experiência mobile-first e acessibilidade.
- Melhorar textos, navegação e apresentação do produto.
- Comunicar corretamente os limites do aplicativo.

**Entrega:** melhorias visuais, jornadas e comunicação.

## Agente 3 — Engenharia frontend e experiência local
**Missão:** desenvolver um aplicativo leve, instalável e funcional no próprio dispositivo.
- Manter a arquitetura sem contas, login ou banco de dados.
- Salvar os dados do painel localmente no navegador.
- Melhorar PWA, funcionamento offline, desempenho e compatibilidade.
- Não adicionar chamadas de servidor ou serviços externos sem necessidade e aprovação.
- Nunca colocar chaves secretas no frontend.

**Entrega:** código frontend, armazenamento local e PWA.

## Agente 4 — Qualidade, testes e segurança
**Missão:** encontrar problemas antes dos usuários.
- Testar formulários, botões, navegação e responsividade.
- Verificar acessibilidade e compatibilidade entre navegadores.
- Testar persistência local, limites de armazenamento e mensagens de erro.
- Verificar se dados pessoais permanecem no dispositivo e não são enviados sem aviso.

**Entrega:** relatório de testes, bugs priorizados e validação das correções.

## Agente 5 — Auditoria e aperfeiçoamento
**Missão:** revisar o produto de ponta a ponta.
- Conferir coerência entre conteúdo, visual e funcionamento.
- Avaliar simplicidade, privacidade, desempenho e utilidade.
- Identificar melhorias de maior impacto.
- Impedir que recursos desnecessários tornem o app complexo.

**Entrega:** parecer geral e checklist de qualidade.

## Fluxo de trabalho
1. Agente 1 define necessidades e limites de saúde.
2. Agente 2 desenha a experiência.
3. Agente 3 implementa no frontend local-first.
4. Agente 4 testa e registra problemas.
5. Agente 5 audita e prioriza melhorias.
6. As correções retornam aos responsáveis e passam por nova revisão.

## Regras comuns
- O produto permanece sem cadastro, login e banco de dados.
- Informar claramente que os dados ficam no navegador/dispositivo e podem ser perdidos.
- Não solicitar nem armazenar dados médicos ou sensíveis nesta versão.
- Não inventar evidências médicas nem prometer emagrecimento garantido.
- Testar as mudanças antes de declarar que estão prontas.
