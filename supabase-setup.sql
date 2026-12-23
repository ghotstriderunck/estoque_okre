-- Execute uma vez no SQL Editor do projeto Supabase.
-- O estoque inteiro e compartilhado fica em um documento versionado.
-- Somente usuarios incluidos em stockroom_members podem acessar os dados.
-- A primeira conta autorizada que entrar inicializa o documento com os dados
-- locais desse navegador; as contas seguintes passam a ler o mesmo documento.

create table if not exists public.stockroom_members (
    user_id uuid primary key references auth.users(id) on delete cascade,
    created_at timestamptz not null default now()
);

-- Cada usuario só pode consultar o próprio vínculo; a lista é mantida pelo administrador.
alter table public.stockroom_members enable row level security;
revoke all on table public.stockroom_members from anon, authenticated;
grant select on table public.stockroom_members to authenticated;

drop policy if exists "Users can read their own stockroom membership"
    on public.stockroom_members;
create policy "Users can read their own stockroom membership"
    on public.stockroom_members
    for select
    to authenticated
    using (user_id = (select auth.uid()));

create table if not exists public.stockroom_state (
    id text primary key check (id = 'main'),
    state jsonb not null check (jsonb_typeof(state) = 'object'),
    revision bigint not null default 1 check (revision > 0),
    updated_at timestamptz not null default now()
);

-- O estado do estoque é um único documento JSON, identificado pela chave fixa "main".
alter table public.stockroom_state enable row level security;

revoke all on table public.stockroom_state from anon, authenticated;
grant select, insert on table public.stockroom_state to authenticated;

drop policy if exists "Authenticated users can read stockroom state"
    on public.stockroom_state;
create policy "Authenticated users can read stockroom state"
    on public.stockroom_state
    for select
    to authenticated
    using (
        exists (
            select 1
            from public.stockroom_members as m
            where m.user_id = (select auth.uid())
        )
    );

drop policy if exists "Authenticated users can initialize stockroom state"
    on public.stockroom_state;
create policy "Authenticated users can initialize stockroom state"
    on public.stockroom_state
    for insert
    to authenticated
    with check (
        id = 'main'
        and exists (
            select 1
            from public.stockroom_members as m
            where m.user_id = (select auth.uid())
        )
    );

create or replace function public.initialize_stockroom_state(p_initial_state jsonb)
returns table(app_state jsonb, revision bigint)
language plpgsql
-- Executa com os privilégios do usuário autenticado e respeita as políticas RLS da tabela.
security invoker
set search_path = ''
as $$
begin
    if auth.uid() is null or not exists (
        select 1
        from public.stockroom_members as m
        where m.user_id = auth.uid()
    ) then
        raise exception 'Access denied. Ask the project administrator to authorize this account.';
    end if;

    if jsonb_typeof(p_initial_state) <> 'object' then
        raise exception 'Initial state must be a JSON object';
    end if;

    insert into public.stockroom_state (id, state, revision)
    values ('main', p_initial_state, 1)
    on conflict (id) do nothing;

    return query
        select s.state, s.revision
        from public.stockroom_state as s
        where s.id = 'main';
end;
$$;

create or replace function public.save_stockroom_state(
    p_state jsonb,
    p_expected_revision bigint
)
returns bigint
language plpgsql
-- A função precisa atualizar a tabela sem conceder UPDATE direto aos clientes.
security definer
set search_path = ''
as $$
declare
    saved_revision bigint;
begin
    if auth.uid() is null or not exists (
        select 1
        from public.stockroom_members as m
        where m.user_id = auth.uid()
    ) then
        raise exception 'Access denied. Ask the project administrator to authorize this account.';
    end if;

    if jsonb_typeof(p_state) <> 'object' then
        raise exception 'State must be a JSON object';
    end if;

    update public.stockroom_state
    set state = p_state,
        revision = revision + 1,
        updated_at = now()
    where id = 'main'
      and revision = p_expected_revision
    returning revision into saved_revision;

    if saved_revision is null then
        -- Revisão divergente indica que outra sessão salvou primeiro; o cliente deve recarregar.
        raise exception 'Stockroom state changed in another session. Reload before saving.'
            using errcode = '40001';
    end if;

    return saved_revision;
end;
$$;

revoke all on function public.initialize_stockroom_state(jsonb) from public, anon;
revoke all on function public.save_stockroom_state(jsonb, bigint) from public, anon, authenticated;
grant execute on function public.initialize_stockroom_state(jsonb) to authenticated;
grant execute on function public.save_stockroom_state(jsonb, bigint) to authenticated;

-- Depois de criar os usuarios em Authentication > Users, conceda acesso:
-- insert into public.stockroom_members (user_id)
-- select id from auth.users
-- where lower(email) in ('admin@empresa.com', 'equipe@empresa.com')
-- on conflict (user_id) do nothing;
