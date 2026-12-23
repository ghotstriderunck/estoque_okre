# Estoque OKRE: colocar online e compartilhar os dados

O site funciona localmente sem conta. Para que outras pessoas vejam o mesmo
estoque, e necessario conectar um projeto Supabase e publicar estes arquivos.

## 1. Criar o banco compartilhado

1. Crie um projeto no [Supabase](https://supabase.com/dashboard).
2. Abra **SQL Editor** no projeto, crie uma consulta, cole todo o conteúdo de
   `supabase-setup.sql` e execute.
3. Em **Project Settings > API Keys** (ou **Connect**), copie a **Project URL**
   e a chave **anon/public** ou **publishable**. Nunca use `service_role` nem
   `secret key` no navegador.
4. Cole esses dois valores em `supabase-config.js`, nos campos `url` e
   `anonKey`.

## 2. Criar os acessos da equipe

1. No Supabase, abra **Authentication > Users > Add user** e crie as contas
   com e-mail e senha. Crie todas as contas antes da consulta seguinte.
2. No **SQL Editor**, execute a consulta abaixo trocando os e-mails pelos
   usuários que podem acessar o estoque:

   ```sql
   insert into public.stockroom_members (user_id)
   select id
   from auth.users
   where lower(email) in ('admin@empresa.com', 'equipe@empresa.com')
   on conflict (user_id) do nothing;
   ```

3. Em **Authentication > URL Configuration**, adicione aos **Redirect URLs**
   o endereço do site publicado e a URL local que o Live Server mostrar no
   navegador, se também for usar o ambiente local. Configure o site publicado
   como **Site URL**.

## 3. Publicar no GitHub Pages

1. Copie `index.html`, `script.js`, `style.css` e `supabase-config.js` para a
   pasta raiz da branch e do repositório configurados em **Settings > Pages**.
   O `supabase-setup.sql` e este guia são instruções; não precisam ser enviados
   ao site publicado.
2. Faça commit e push pelo GitHub Desktop ou VS Code. O Pages publica os
   arquivos após o deploy terminar.
3. Abra o endereço do Pages e entre com uma das contas que foram incluídas em
   `stockroom_members`.

## Primeira carga dos dados

O primeiro usuário autorizado que entrar será perguntado se quer iniciar o
estoque compartilhado com os produtos e saldos carregados naquele navegador.
Confirme apenas no computador que contém os dados que devem ser compartilhados.
Depois que o banco for inicializado, os outros usuários carregam o estado do
Supabase; dados locais diferentes não substituem nem são mesclados
automaticamente com o estoque compartilhado.

As alterações de produto, saldo, transferências e recebimentos são enviadas ao
Supabase. A tela atualiza mudanças feitas por outra sessão em até alguns
segundos. Uma proteção de revisão impede que uma edição concorrente substitua
silenciosamente o estado mais recente.

## Segurança e funcionamento local

- O script SQL limita o acesso a usuários autenticados que também constam em
  `stockroom_members`; as tabelas têm RLS habilitado.
- A chave pública configurada no navegador não substitui as regras RLS. Não
  coloque uma chave `service_role` ou `secret key` no site.
- Sem valores em `supabase-config.js`, o site permanece no modo local e grava
  no `localStorage` daquele navegador, sem sincronizar entre dispositivos.
- A pasta de trabalho original não deve conter `.git` nem necessariamente ser
  a pasta já configurada no GitHub Desktop. Confirme que os quatro arquivos do
  site serão copiados para a raiz do repositório correto antes do commit.
