# Revisão de lançamento — Vida Inteligente

## Modelo confirmado
O produto será mantido sem cadastro, login, contas ou banco de dados. O painel guarda seus registros apenas no armazenamento local do navegador/dispositivo. Não há sincronização ou recuperação de histórico entre aparelhos.

## O que existe nesta versão
- Página inicial e onboarding demonstrativo destinado a adultos.
- Painel de hábitos com histórico semanal local.
- Perfil simples salvo localmente no navegador.
- Gerador educativo de sugestões semanais de movimento e ideias de refeições.
- Demonstrações visuais de alguns exercícios, com créditos às fontes.
- Identidade visual responsiva.
- Manifesto PWA, ícone e service worker para instalação e uso offline básico após a primeira visita.

## Limites atuais
- Não há cadastro, login, sincronização, backup automático ou recuperação de dados.
- Limpar os dados do navegador, usar outro navegador ou trocar de dispositivo pode apagar ou não mostrar o histórico.
- O gerador usa conteúdo pré-definido; não existe IA conectada.
- Não há pagamentos, assinatura ou área administrativa.
- As imagens de exercícios dependem de sites externos e podem não carregar offline.
- O domínio personalizado ainda precisa ser registrado e configurado pelo proprietário.

## Checklist antes de divulgar
1. Testar todos os fluxos do início, painel e gerador em desktop e celular.
2. Testar instalação PWA, atualização de versão e funcionamento offline após a primeira visita.
3. Verificar armazenamento local, comportamento quando o navegador bloqueia armazenamento e ação de reiniciar o dia.
4. Considerar uma função de exportar/importar backup local, explicando que o arquivo fica sob controle da pessoa.
5. Revisar acessibilidade, contraste, navegação por teclado e leitores de tela.
6. Revisar conteúdo de saúde com profissionais qualificados e manter avisos claros.
7. Verificar fontes, direitos e alternativas para imagens que não carregarem.
8. Publicar uma política de privacidade simples e coerente com o funcionamento local.
9. Confirmar o domínio próprio antes de configurar DNS e endereço personalizado.

## Como instalar
Abra o site em um navegador compatível e use a opção “Instalar aplicativo” ou “Adicionar à tela inicial”. O modo offline básico só funciona depois que os arquivos do app forem carregados pela primeira vez.

## Regra de produto
Não adicionar autenticação, banco de dados ou sincronização por padrão. Qualquer mudança futura nessa decisão precisa ser discutida explicitamente antes de alterar a arquitetura.
