# Revisão de lançamento — Vida Inteligente

## O que está disponível nesta versão
- Página inicial e onboarding demonstrativo para adultos.
- Painel de hábitos com histórico semanal armazenado localmente no navegador.
- Gerador de plano educativo com preferências de movimento e alimentação.
- Demonstrações visuais de alguns exercícios, com créditos às fontes.
- Identidade visual futurista e layout responsivo.
- Manifesto PWA, ícone e service worker para instalação/uso básico offline após a primeira visita.

## Limites importantes
Esta entrega é uma versão demonstrativa / MVP de frontend, não um serviço comercial pronto.
- Não há cadastro/login real, sincronização entre dispositivos ou recuperação de conta.
- O painel salva dados apenas no navegador e dispositivo atuais.
- O gerador de planos usa conteúdo pré-definido; não existe IA conectada.
- Não há pagamentos, assinatura, área administrativa ou suporte ao cliente.
- As imagens de exercícios dependem de sites externos e podem não carregar offline.
- O domínio personalizado ainda precisa ser registrado e configurado pelo proprietário.

## Antes de convidar usuários publicamente
1. Criar e configurar o projeto Supabase e executar `supabase/schema.sql`.
2. Implementar autenticação, recuperação de senha, exclusão/exportação e sincronização.
3. Implementar backend seguro para qualquer integração de IA; nunca expor chaves secretas no frontend.
4. Testar RLS com pelo menos duas contas e tentar acesso cruzado.
5. Criar política de privacidade, termos, consentimentos e fluxo LGPD.
6. Revisar conteúdo de saúde com profissionais qualificados e testar acessibilidade.
7. Validar imagens/licenças e garantir alternativas para imagens indisponíveis.
8. Executar testes reais em Android, iOS e navegadores desktop.
9. Confirmar monitoramento, backups, limites de uso e custos antes de cobrar.

## Como instalar a demonstração
Abra o site em um navegador compatível e use a opção do navegador “Instalar aplicativo” ou “Adicionar à tela inicial”. O modo offline básico só funciona depois que os arquivos do app forem carregados pela primeira vez. O GitHub Pages publica arquivos estáticos e não substitui um backend.
