# Backend — preparação com Supabase

## Por que Supabase
O projeto atual é um site estático no GitHub Pages. Para ter contas, autenticação e dados sincronizados, precisamos de um serviço de backend. Supabase oferece Auth e PostgreSQL, com políticas Row Level Security (RLS) para restringir cada linha ao usuário autenticado.

## Estado desta etapa
- Esquema inicial versionado em `supabase/schema.sql`.
- Tabelas `profiles` e `daily_logs`.
- Perfil criado automaticamente quando uma conta é cadastrada.
- RLS ativada e políticas por usuário.
- Campos limitados ao perfil básico e aos hábitos já existentes.
- Nenhuma chave ou credencial foi adicionada ao repositório.
- O painel ainda não está conectado ao Supabase; a publicação no GitHub Pages continua sendo somente o protótipo local.

## Como preparar o projeto Supabase
1. Acesse https://supabase.com/dashboard e crie uma conta ou entre.
2. Crie um projeto chamado `vida-inteligente`. Escolha uma senha forte para o banco e guarde-a em local seguro; não a envie no chat nem coloque no GitHub.
3. Aguarde a criação do banco.
4. No painel do projeto, abra **SQL Editor**.
5. Abra o arquivo `supabase/schema.sql` neste repositório, copie todo o conteúdo e execute no SQL Editor.
6. Em **Project Settings → API Keys**, localize a Project URL e a chave **publishable**. Não copie nem compartilhe secret/service_role keys.
7. Ainda não coloque as chaves em arquivos públicos. Primeiro vamos configurar o fluxo de autenticação e testar as políticas com uma conta de teste.

## Segurança obrigatória
- RLS deve permanecer ativa em todas as tabelas expostas.
- A chave publishable pode estar no frontend somente junto com RLS e permissões mínimas.
- Chaves secret/service_role nunca podem estar no browser, GitHub ou mensagens.
- Não guardar dados clínicos ou sensíveis nesta primeira versão.
- Antes de abrir cadastro ao público, testar leitura, gravação e tentativa de acesso cruzado entre duas contas.
- Definir política de privacidade, exclusão/exportação e retenção de dados antes do lançamento.

## Próxima entrega
Criar a tela de cadastro/login e conectar o perfil e o histórico ao Supabase usando somente a chave publishable. Depois testar isolamento de dados com duas contas distintas.
