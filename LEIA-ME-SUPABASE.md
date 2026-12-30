# Estoque OKRE: colocar online e compartilhar os dados

O site funciona localmente sem conta. Para que outras pessoas vejam o mesmo
estoque, e necessario conectar um projeto Supabase e publicar estes arquivos.

## 1. Criar o banco compartilhado

1. Crie um projeto no [Supabase](https://supabase.com/dashboard).
2. Abra **SQL Editor** no projeto, crie uma consulta, cole todo o conteúdo de
   `supabase-setup.sql` e execute. Se o projeto já usa a versão anterior,
   execute o arquivo atualizado novamente para aplicar os perfis, as regras
   das solicitações e a tabela de contagens semanais.
   **Execute essa atualização antes de publicar a nova versão do site**; o
   login e os formulários passam a consultar esses recursos.
3. Em **Project Settings > API Keys** (ou **Connect**), copie a **Project URL**
   e a chave **anon/public** ou **publishable**. Nunca use `service_role` nem
   `secret key` no navegador.
4. Cole esses dois valores em `supabase-config.js`, nos campos `url` e
   `anonKey`.

## 2. Criar e atribuir os acessos

1. No Supabase, abra **Authentication > Users > Add user** e crie as contas
   com e-mail e senha.
2. No **SQL Editor**, conceda o perfil de administrador somente à sua conta.
   Troque o endereço pelo e-mail exato cadastrado:

   ```sql
   insert into public.stockroom_members (user_id, role, store_id)
   select id, 'admin', null
   from auth.users
   where lower(email) = lower('seu-email@empresa.com')
   on conflict (user_id) do update
   set role = excluded.role, store_id = excluded.store_id;
   ```

   Para as pessoas que só vão pedir produtos, use o perfil `requester` e
   associe cada conta à loja correspondente. Execute uma vez por loja,
   trocando o e-mail:

   ```sql
   insert into public.stockroom_members (user_id, role, store_id)
   select id, 'requester', 'centro'
   from auth.users
   where lower(email) = lower('pessoa@empresa.com')
   on conflict (user_id) do update
   set role = excluded.role, store_id = excluded.store_id;
   ```

   IDs de loja: `centro` = Botafogo, `norte` = Copacabana, `sul` = Ipanema e
   `leste` = Leblon. Usuários já autorizados antes da atualização são mantidos
   como administradores; execute a consulta de `requester` para cada pessoa que
   deve deixar de editar o estoque.

3. Em **Authentication > URL Configuration**, adicione aos endereços
   permitidos `https://ghotstriderunck.github.io/estoque_okre/`. Inclua também
   a URL local do Live Server se for usar localmente e configure o site
   publicado como **Site URL**.

## 3. Publicar no GitHub Pages

1. Copie `index.html`, `script.js`, `style.css`, `supabase-config.js` e
   `logo-okre.png` para a pasta raiz da branch, junto com
   `manifest.webmanifest` e a pasta `icons`, do repositório configurado em
   **Settings > Pages**. O `supabase-setup.sql` e este guia são instruções; não
   precisam ser enviados ao site publicado.
2. Faça commit e push pelo GitHub Desktop ou VS Code. O Pages publica os
   arquivos após o deploy terminar.
3. Abra o endereço do Pages e entre com uma das contas incluídas em
   `stockroom_members`.

## Instalar no celular sem loja de aplicativos

- **Android:** abra o site publicado no Chrome, toque em **Instalar app** ou
  **Adicionar à tela inicial** no menu do navegador e confirme.
- **iPhone:** abra o site no Safari, toque em **Compartilhar > Adicionar à Tela
  de Início** e confirme.
- A instalação cria um ícone na tela inicial e abre o site em uma janela própria.
  Não é preciso publicar na Play Store ou App Store.
- O aplicativo precisa de internet para entrar e consultar o estoque. Os dados
  continuam no Supabase; não há funcionamento offline.

## Pedidos de reposição das lojas

- Contas com perfil `requester` veem apenas a tela de solicitações da loja
  associada. Podem escolher um produto, informar a quantidade e acompanhar se
  o pedido está aguardando análise, aprovado ou recusado.
- Solicitantes não leem o saldo completo, custos, transferências ou dados de
  outras lojas. Também não podem alterar estoque nem aprovar pedidos; essas
  restrições são aplicadas no Supabase, não apenas escondidas na interface.
- Administradores analisam os pedidos em **Solicitações**. Podem ajustar ou
  remover quantidades e aprovar, o que cria transferências como rascunhos; o
  saldo só é reservado quando o administrador inicia a separação. Também
  podem recusar o pedido e deixar uma observação para a loja.
- Solicitantes também podem abrir **Enviar contagem semanal** e informar quanto
  restou de cada produto na loja. O envio fica aguardando a conferência do
  administrador e não altera o saldo; somente a confirmação atualiza os saldos
  daquela loja. Cada loja só consulta os próprios envios.
- Administradores veem as contagens em **Contagens semanais**. O consumo
  estimado entre duas contagens confirmadas é calculado como saldo contado
  anteriormente, mais recebimentos e ajustes registrados, menos o saldo contado
  agora. Os ajustes gerados pela confirmação da própria contagem não entram na
  fórmula. Perdas e diferenças não registradas separadamente podem aparecer
  como consumo.
- A primeira contagem de cada loja cria a referência inicial; a estimativa de
  consumo começa a aparecer após a próxima contagem confirmada. Contagens
  aguardando revisão ou marcadas como inválidas não entram no cálculo. Contagens
  incluem todos os produtos do catálogo e aceitam frações de até duas casas
  decimais para itens abertos.
- Em **Lojas**, a seção **Consumo por loja** permite escolher uma
  loja e o período entre duas contagens confirmadas, comparando cada produto com
  o período anterior quando disponível. Os períodos podem ter durações
  diferentes. A consulta considera as 100 contagens mais recentes carregadas,
  e não altera os saldos.
- O resumo automático agrupa os produtos exibidos conforme o consumo aumentou,
  diminuiu ou permaneceu igual em relação ao período anterior. Produtos sem
  dados suficientes ou com aumento de saldo não são comparados. O resumo é
  calculado pelo aplicativo, sem serviço de inteligência artificial, e reflete
  a busca aplicada na tela.

## Primeira carga dos dados

O primeiro administrador autorizado que entrar será perguntado se quer iniciar o
estoque compartilhado com os dados reais salvos naquele navegador. Um navegador
sem dados cadastrados inicia somente com as lojas, sem produtos, saldos,
transferências ou movimentações de exemplo; cadastre os produtos e saldos reais
depois de inicializar.
Confirme apenas no computador que contém os dados que devem ser compartilhados.
Depois que o banco for inicializado, os outros usuários carregam o estado do
Supabase; dados locais diferentes não substituem nem são mesclados
automaticamente com o estoque compartilhado.

As alterações administrativas de produto, saldo, transferências e recebimentos
são enviadas ao Supabase. A tela atualiza mudanças feitas por outra sessão em
até alguns segundos. Uma proteção de revisão impede que uma edição concorrente
substitua silenciosamente o estado mais recente. Pedidos de reposição são
salvos separadamente e não alteram o estoque até a aprovação do administrador.

## Segurança e funcionamento local

- O script SQL limita o acesso a usuários autenticados cadastrados em
  `stockroom_members`; as tabelas têm RLS habilitado. Apenas administradores
  leem ou alteram o estoque completo; solicitantes acessam somente o catálogo
  reduzido e os próprios pedidos.
- A chave pública configurada no navegador não substitui as regras RLS. Não
  coloque uma chave `service_role` ou `secret key` no site.
- Sem valores em `supabase-config.js`, o site permanece no modo local e grava
  no `localStorage` daquele navegador, sem sincronizar entre dispositivos.
- A pasta de trabalho original não deve conter `.git` nem necessariamente ser
  a pasta já configurada no GitHub Desktop. Confirme que os quatro arquivos do
  site serão copiados para a raiz do repositório correto antes do commit.
