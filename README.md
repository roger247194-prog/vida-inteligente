# Vida Inteligente

Aplicativo web instalável (PWA) para apoiar a construção de hábitos saudáveis, acompanhar pequenas evoluções e organizar ideias de movimento e alimentação.

## Modelo do aplicativo

O Vida Inteligente foi definido para funcionar **sem cadastro, sem login e sem banco de dados**.

- Os dados do painel são armazenados localmente no navegador do próprio dispositivo.
- O aplicativo não sincroniza informações entre aparelhos.
- Limpar os dados do navegador, trocar de navegador ou perder o dispositivo pode apagar o histórico.
- O gerador de planos funciona no próprio navegador e usa sugestões educativas pré-definidas.
- A versão atual não possui uma IA conectada nem envia as respostas do gerador para um servidor.

## Páginas

- index.html: apresentação e início da jornada.
- dashboard.html: painel local de hábitos e histórico semanal.
- planner.html: gerador educativo de sugestões de movimento e refeições.

## Desenvolvimento

A equipe de cinco frentes trabalha em saúde e conteúdo, experiência visual, engenharia frontend, testes e auditoria. A arquitetura deve continuar simples, local e sem exigir conta.

## Cuidados

O aplicativo oferece apoio educativo e não substitui médicos, nutricionistas ou profissionais de educação física. Evite registrar informações médicas ou sensíveis. Antes de divulgar amplamente, faça testes reais em celulares e navegadores, revise acessibilidade, conteúdo, privacidade e direitos das imagens.

## Instalar

Abra o site em um navegador compatível e use “Instalar aplicativo” ou “Adicionar à tela inicial”. O uso offline básico depende de uma primeira visita com conexão e do suporte do navegador ao service worker.
