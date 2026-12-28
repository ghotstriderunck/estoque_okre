-- Execute no SQL Editor do projeto Supabase; pode ser reexecutado para atualizar o schema.
-- O estoque inteiro e compartilhado fica em um documento versionado.
-- Somente usuarios incluidos em stockroom_members podem acessar os dados.
-- A primeira conta administradora que entrar inicializa o documento com os dados
-- locais desse navegador; as contas seguintes passam a ler o mesmo documento.

create table if not exists public.stockroom_members (
    user_id uuid primary key references auth.users(id) on delete cascade,
    created_at timestamptz not null default now()
);

alter table public.stockroom_members
    add column if not exists role text,
    add column if not exists store_id text;

-- Existing authorized accounts retain their current administrator access.
update public.stockroom_members
set role = 'admin'
where role is null;

alter table public.stockroom_members
    alter column role set default 'requester',
    alter column role set not null;

do $$
begin
    if not exists (
        select 1
        from pg_constraint
        where conname = 'stockroom_members_role_store_check'
          and conrelid = 'public.stockroom_members'::regclass
    ) then
        alter table public.stockroom_members
            add constraint stockroom_members_role_store_check
            check (
                (role = 'admin' and store_id is null)
                or (role = 'requester' and store_id is not null
                    and store_id in ('centro', 'norte', 'sul', 'leste'))
            );
    end if;
end;
$$;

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

create table if not exists public.stockroom_requests (
    id uuid primary key default gen_random_uuid(),
    requester_id uuid not null references auth.users(id) on delete cascade,
    requester_email text not null,
    store_id text not null check (store_id in ('centro', 'norte', 'sul', 'leste')),
    items jsonb not null check (jsonb_typeof(items) = 'array'),
    note text not null default '' check (char_length(note) <= 500),
    status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
    approved_items jsonb check (approved_items is null or jsonb_typeof(approved_items) = 'array'),
    transfer_ids jsonb check (transfer_ids is null or jsonb_typeof(transfer_ids) = 'array'),
    review_note text not null default '' check (char_length(review_note) <= 500),
    created_at timestamptz not null default now(),
    reviewed_at timestamptz,
    reviewed_by uuid references auth.users(id) on delete set null
);

create index if not exists stockroom_requests_requester_created_idx
    on public.stockroom_requests (requester_id, created_at desc);
create index if not exists stockroom_requests_status_created_idx
    on public.stockroom_requests (status, created_at desc);

alter table public.stockroom_requests enable row level security;
revoke all on table public.stockroom_requests from anon, authenticated;
grant select on table public.stockroom_requests to authenticated;

drop policy if exists "Requesters and admins can read stock requests"
    on public.stockroom_requests;
create policy "Requesters and admins can read stock requests"
    on public.stockroom_requests
    for select
    to authenticated
    using (
        exists (
            select 1
            from public.stockroom_members as m
            where m.user_id = (select auth.uid())
              and (
                  m.role = 'admin'
                  or (m.role = 'requester' and m.store_id = stockroom_requests.store_id
                      and stockroom_requests.requester_id = (select auth.uid()))
              )
        )
    );

create table if not exists public.stockroom_counts (
    id uuid primary key default gen_random_uuid(),
    requester_id uuid not null references auth.users(id) on delete cascade,
    requester_email text not null,
    store_id text not null check (store_id in ('centro', 'norte', 'sul', 'leste')),
    items jsonb not null check (jsonb_typeof(items) = 'array'),
    status text not null default 'pending',
    created_at timestamptz not null default now(),
    reviewed_at timestamptz,
    reviewed_by uuid references auth.users(id) on delete set null
);

alter table public.stockroom_counts
    add column if not exists status text not null default 'pending',
    add column if not exists reviewed_at timestamptz,
    add column if not exists reviewed_by uuid references auth.users(id) on delete set null;

do $$
begin
    if not exists (
        select 1
        from pg_constraint
        where conname = 'stockroom_counts_status_check'
          and conrelid = 'public.stockroom_counts'::regclass
    ) then
        alter table public.stockroom_counts
            add constraint stockroom_counts_status_check
            check (status in ('pending', 'applied', 'rejected'));
    end if;
end;
$$;

create index if not exists stockroom_counts_store_created_idx
    on public.stockroom_counts (store_id, created_at desc);
create index if not exists stockroom_counts_requester_created_idx
    on public.stockroom_counts (requester_id, created_at desc);

alter table public.stockroom_counts enable row level security;
revoke all on table public.stockroom_counts from anon, authenticated;
grant select on table public.stockroom_counts to authenticated;

drop policy if exists "Requesters and admins can read stock counts"
    on public.stockroom_counts;
create policy "Requesters and admins can read stock counts"
    on public.stockroom_counts
    for select
    to authenticated
    using (
        exists (
            select 1
            from public.stockroom_members as m
            where m.user_id = (select auth.uid())
              and (
                  m.role = 'admin'
                  or (m.role = 'requester' and m.store_id = stockroom_counts.store_id
                      and stockroom_counts.requester_id = (select auth.uid()))
              )
        )
    );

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
              and m.role = 'admin'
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
              and m.role = 'admin'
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
          and m.role = 'admin'
    ) then
        raise exception 'Only stockroom administrators can initialize the inventory.';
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
          and m.role = 'admin'
    ) then
        raise exception 'Only stockroom administrators can save inventory changes.';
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

create or replace function public.get_stockroom_request_catalog()
returns table(product_id text, product_name text, category text, unit text)
language plpgsql
security definer
set search_path = ''
as $$
begin
    if auth.uid() is null or not exists (
        select 1
        from public.stockroom_members as m
        where m.user_id = auth.uid()
          and m.role = 'requester'
          and m.store_id is not null
    ) then
        raise exception 'Only authorized store requesters can view the request catalog.';
    end if;

    return query
        select
            p.value->>'id',
            p.value->>'name',
            p.value->>'category',
            p.value->>'unit'
        from public.stockroom_state as s
        cross join lateral jsonb_array_elements(
            coalesce(s.state->'products', '[]'::jsonb)
        ) as p(value)
        where s.id = 'main'
          and p.value->>'id' is not null
          and p.value->>'name' is not null
        order by p.value->>'name';
end;
$$;

create or replace function public.create_stockroom_request(
    p_items jsonb,
    p_note text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
    requester_store text;
    request_id uuid;
begin
    select m.store_id
    into requester_store
    from public.stockroom_members as m
    where m.user_id = auth.uid()
      and m.role = 'requester';

    if auth.uid() is null or requester_store is null then
        raise exception 'Only authorized store requesters can submit requests.';
    end if;

    if p_items is null or jsonb_typeof(p_items) is distinct from 'array' then
        raise exception 'A request must include a JSON array of products.';
    end if;

    if jsonb_array_length(p_items) < 1
       or jsonb_array_length(p_items) > 50 then
        raise exception 'A request must include between 1 and 50 products.';
    end if;

    if char_length(coalesce(p_note, '')) > 500 then
        raise exception 'Request notes cannot exceed 500 characters.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as i(value)
        where jsonb_typeof(i.value) <> 'object'
           or coalesce(i.value->>'productId', '') = ''
           or coalesce(i.value->>'quantity', '') !~ '^[1-9][0-9]{0,4}$'
    ) then
        raise exception 'Each requested product must have a valid product ID and quantity.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as i(value)
        group by i.value->>'productId'
        having count(*) > 1
    ) then
        raise exception 'A product can only appear once in each request.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as i(value)
        where not exists (
            select 1
            from public.stockroom_state as s
            cross join lateral jsonb_array_elements(
                coalesce(s.state->'products', '[]'::jsonb)
            ) as p(value)
            where s.id = 'main'
              and p.value->>'id' = i.value->>'productId'
        )
    ) then
        raise exception 'A requested product is not in the current catalog.';
    end if;

    insert into public.stockroom_requests (
        requester_id, requester_email, store_id, items, note
    )
    values (
        auth.uid(),
        coalesce(auth.jwt()->>'email', ''),
        requester_store,
        p_items,
        btrim(coalesce(p_note, ''))
    )
    returning id into request_id;

    return request_id;
end;
$$;

create or replace function public.create_stockroom_count_report(
    p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
    requester_store text;
    current_state jsonb;
    product_count integer;
    count_report_id uuid;
begin
    select m.store_id
    into requester_store
    from public.stockroom_members as m
    where m.user_id = auth.uid()
      and m.role = 'requester';

    if auth.uid() is null or requester_store is null then
        raise exception 'Only authorized store requesters can submit stock counts.';
    end if;

    if p_items is null or jsonb_typeof(p_items) is distinct from 'array' then
        raise exception 'A stock count must include a JSON array of product quantities.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as i(value)
        where jsonb_typeof(i.value) <> 'object'
           or coalesce(i.value->>'productId', '') = ''
           or jsonb_typeof(i.value->'quantity') <> 'number'
           or coalesce(i.value->>'quantity', '') !~ '^(0|[1-9][0-9]{0,4})(\.[0-9]{1,2})?$'
    ) then
        raise exception 'Each counted product must have a valid product ID and a quantity from 0 to 99999.99.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as i(value)
        group by i.value->>'productId'
        having count(*) > 1
    ) then
        raise exception 'A product can only appear once in each stock count.';
    end if;

    select s.state
    into current_state
    from public.stockroom_state as s
    where s.id = 'main'
    for share;

    if not found then
        raise exception 'The shared inventory has not been initialized.';
    end if;

    select count(*)::integer
    into product_count
    from jsonb_array_elements(coalesce(current_state->'products', '[]'::jsonb)) as p(value)
    where p.value->>'id' is not null;

    if product_count = 0 or jsonb_array_length(p_items) <> product_count then
        raise exception 'A stock count must include every product in the current catalog.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_items) as i(value)
        where not exists (
            select 1
            from jsonb_array_elements(coalesce(current_state->'products', '[]'::jsonb)) as p(value)
            where p.value->>'id' = i.value->>'productId'
        )
    ) or exists (
        select 1
        from jsonb_array_elements(coalesce(current_state->'products', '[]'::jsonb)) as p(value)
        where p.value->>'id' is not null
          and not exists (
              select 1
              from jsonb_array_elements(p_items) as i(value)
              where i.value->>'productId' = p.value->>'id'
          )
    ) then
        raise exception 'A stock count must match the current product catalog.';
    end if;

    insert into public.stockroom_counts (
        requester_id, requester_email, store_id, items
    )
    values (
        auth.uid(),
        coalesce(auth.jwt()->>'email', ''),
        requester_store,
        p_items
    )
    returning id into count_report_id;

    return count_report_id;
end;
$$;

create or replace function public.review_stockroom_count_report(
    p_count_id uuid,
    p_decision text
)
returns table(app_state jsonb, inventory_revision bigint, count_status text)
language plpgsql
security definer
set search_path = ''
as $$
declare
    count_row public.stockroom_counts%rowtype;
    current_state jsonb;
    current_revision bigint;
    saved_revision bigint;
    store_name text;
    product_index integer;
    product_row jsonb;
    updated_product jsonb;
    current_quantity numeric;
    counted_quantity numeric;
    adjustment_quantity numeric;
    count_item record;
begin
    if auth.uid() is null or not exists (
        select 1
        from public.stockroom_members as m
        where m.user_id = auth.uid()
          and m.role = 'admin'
    ) then
        raise exception 'Only stockroom administrators can review stock counts.';
    end if;

    if p_decision is null or p_decision not in ('applied', 'rejected') then
        raise exception 'Decision must be applied or rejected.';
    end if;

    select c.*
    into count_row
    from public.stockroom_counts as c
    where c.id = p_count_id
    for update;

    if not found or count_row.status <> 'pending' then
        raise exception 'This stock count does not exist or has already been reviewed.';
    end if;

    if p_decision = 'applied' and exists (
        select 1
        from public.stockroom_counts as newer
        where newer.store_id = count_row.store_id
          and newer.created_at > count_row.created_at
          and newer.status <> 'rejected'
    ) then
        raise exception 'A newer stock count exists for this store. Review the latest count first.';
    end if;

    select s.state, s.revision
    into current_state, current_revision
    from public.stockroom_state as s
    where s.id = 'main'
    for update;

    if not found then
        raise exception 'The shared inventory has not been initialized.';
    end if;

    if p_decision = 'rejected' then
        update public.stockroom_counts
        set status = 'rejected',
            reviewed_at = now(),
            reviewed_by = auth.uid()
        where id = p_count_id;

        return query select current_state, current_revision, 'rejected'::text;
        return;
    end if;

    store_name := case count_row.store_id
        when 'centro' then 'Loja Botafogo'
        when 'norte' then 'Loja Copacabana'
        when 'sul' then 'Loja Ipanema'
        when 'leste' then 'Loja Leblon'
    end;

    for count_item in
        select i.value
        from jsonb_array_elements(count_row.items) as i(value)
    loop
        select (p.ordinality - 1)::integer, p.value
        into product_index, product_row
        from jsonb_array_elements(coalesce(current_state->'products', '[]'::jsonb))
            with ordinality as p(value, ordinality)
        where p.value->>'id' = count_item.value->>'productId';

        if not found then
            raise exception 'A counted product is no longer in the inventory.';
        end if;

        current_quantity := coalesce((product_row->'stock'->>count_row.store_id)::numeric, 0);
        counted_quantity := (count_item.value->>'quantity')::numeric;
        adjustment_quantity := counted_quantity - current_quantity;

        if adjustment_quantity <> 0 then
            updated_product := jsonb_set(
                product_row,
                array['stock', count_row.store_id],
                to_jsonb(counted_quantity),
                true
            );
            current_state := jsonb_set(
                current_state,
                array['products', product_index::text],
                updated_product,
                false
            );
            current_state := jsonb_set(
                current_state,
                '{movements}',
                coalesce(current_state->'movements', '[]'::jsonb)
                    || jsonb_build_array(jsonb_build_object(
                        'id', 'm-count-' || gen_random_uuid()::text,
                        'createdAt', now(),
                        'type', 'contagem',
                        'productId', count_item.value->>'productId',
                        'quantity', adjustment_quantity,
                        'from', case when adjustment_quantity < 0 then store_name else 'Ajuste de contagem' end,
                        'to', case when adjustment_quantity < 0 then 'Ajuste de contagem' else store_name end,
                        'note', 'Contagem semanal confirmada · ' || left(p_count_id::text, 8)
                    )),
                true
            );
        end if;
    end loop;

    update public.stockroom_state
    set state = current_state,
        revision = revision + 1,
        updated_at = now()
    where id = 'main'
    returning revision into saved_revision;

    update public.stockroom_counts
    set status = 'applied',
        reviewed_at = now(),
        reviewed_by = auth.uid()
    where id = p_count_id;

    return query select current_state, saved_revision, 'applied'::text;
end;
$$;

create or replace function public.review_stockroom_request(
    p_request_id uuid,
    p_decision text,
    p_approved_items jsonb default '[]'::jsonb,
    p_review_note text default ''
)
returns table(request_status text, inventory_revision bigint)
language plpgsql
security definer
set search_path = ''
as $$
declare
    request_row public.stockroom_requests%rowtype;
    current_state jsonb;
    current_revision bigint;
    saved_revision bigint;
    next_transfer_number integer;
    reserved_quantity numeric;
    central_quantity numeric;
    requested_quantity numeric;
    approved_quantity integer;
    approved_item record;
    new_transfer_id text;
    transfer_record jsonb;
    created_transfer_ids jsonb := '[]'::jsonb;
begin
    if auth.uid() is null or not exists (
        select 1
        from public.stockroom_members as m
        where m.user_id = auth.uid()
          and m.role = 'admin'
    ) then
        raise exception 'Only stockroom administrators can review requests.';
    end if;

    if p_decision is null or p_decision not in ('approved', 'rejected') then
        raise exception 'Decision must be approved or rejected.';
    end if;

    if char_length(coalesce(p_review_note, '')) > 500 then
        raise exception 'Review notes cannot exceed 500 characters.';
    end if;

    select r.*
    into request_row
    from public.stockroom_requests as r
    where r.id = p_request_id
    for update;

    if not found or request_row.status <> 'pending' then
        raise exception 'This request does not exist or has already been reviewed.';
    end if;

    if p_decision = 'rejected' then
        update public.stockroom_requests
        set status = 'rejected',
            review_note = btrim(coalesce(p_review_note, '')),
            reviewed_at = now(),
            reviewed_by = auth.uid()
        where id = p_request_id;

        return query select 'rejected'::text, null::bigint;
        return;
    end if;

    if p_approved_items is null
       or jsonb_typeof(p_approved_items) is distinct from 'array' then
        raise exception 'Approved products must be provided as a JSON array.';
    end if;

    if jsonb_array_length(p_approved_items) < 1
       or jsonb_array_length(p_approved_items) > jsonb_array_length(request_row.items) then
        raise exception 'Select at least one requested product to approve.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_approved_items) as i(value)
        where jsonb_typeof(i.value) <> 'object'
           or coalesce(i.value->>'productId', '') = ''
           or coalesce(i.value->>'quantity', '') !~ '^[1-9][0-9]{0,4}$'
    ) then
        raise exception 'Approved products must have a valid product ID and quantity.';
    end if;

    if exists (
        select 1
        from jsonb_array_elements(p_approved_items) as i(value)
        group by i.value->>'productId'
        having count(*) > 1
    ) then
        raise exception 'An approved product can only appear once.';
    end if;

    select s.state, s.revision
    into current_state, current_revision
    from public.stockroom_state as s
    where s.id = 'main'
    for update;

    if not found then
        raise exception 'The shared inventory has not been initialized.';
    end if;

    next_transfer_number := coalesce((current_state->>'nextTransferNumber')::integer, 1049);

    for approved_item in
        select i.value
        from jsonb_array_elements(p_approved_items) as i(value)
    loop
        if not exists (
            select 1
            from jsonb_array_elements(request_row.items) as requested(value)
            where requested.value->>'productId' = approved_item.value->>'productId'
        ) then
            raise exception 'An approved product was not included in the request.';
        end if;

        approved_quantity := (approved_item.value->>'quantity')::integer;
        select (requested.value->>'quantity')::numeric
        into requested_quantity
        from jsonb_array_elements(request_row.items) as requested(value)
        where requested.value->>'productId' = approved_item.value->>'productId';

        if approved_quantity > requested_quantity then
            raise exception 'An approved quantity cannot exceed the requested quantity.';
        end if;

        select coalesce((p.value->'stock'->>'central')::numeric, 0)
        into central_quantity
        from jsonb_array_elements(coalesce(current_state->'products', '[]'::jsonb)) as p(value)
        where p.value->>'id' = approved_item.value->>'productId';

        if not found then
            raise exception 'A requested product is no longer in the inventory.';
        end if;

        select coalesce(sum((t.value->>'quantity')::numeric), 0)
        into reserved_quantity
        from jsonb_array_elements(coalesce(current_state->'transfers', '[]'::jsonb)) as t(value)
        where t.value->>'productId' = approved_item.value->>'productId'
          and t.value->>'status' in ('separating', 'shipped');

        if approved_quantity > central_quantity - reserved_quantity then
            raise exception 'Insufficient available stock for product %.', approved_item.value->>'productId';
        end if;

        new_transfer_id := 'TR-' || next_transfer_number::text;
        transfer_record := jsonb_build_object(
            'id', new_transfer_id,
            'productId', approved_item.value->>'productId',
            'storeId', request_row.store_id,
            'quantity', approved_quantity,
            'status', 'draft',
            'createdAt', now(),
            'notes', 'Solicitação ' || left(p_request_id::text, 8),
            'receivedQuantity', null
        );
        current_state := jsonb_set(
            current_state,
            '{transfers}',
            coalesce(current_state->'transfers', '[]'::jsonb) || jsonb_build_array(transfer_record),
            true
        );
        created_transfer_ids := created_transfer_ids || jsonb_build_array(new_transfer_id);
        next_transfer_number := next_transfer_number + 1;
    end loop;

    current_state := jsonb_set(
        current_state,
        '{nextTransferNumber}',
        to_jsonb(next_transfer_number),
        true
    );

    update public.stockroom_state
    set state = current_state,
        revision = revision + 1,
        updated_at = now()
    where id = 'main'
    returning revision into saved_revision;

    update public.stockroom_requests
    set status = 'approved',
        approved_items = p_approved_items,
        transfer_ids = created_transfer_ids,
        review_note = btrim(coalesce(p_review_note, '')),
        reviewed_at = now(),
        reviewed_by = auth.uid()
    where id = p_request_id;

    return query select 'approved'::text, saved_revision;
end;
$$;

revoke all on function public.get_stockroom_request_catalog() from public, anon;
revoke all on function public.create_stockroom_request(jsonb, text) from public, anon;
revoke all on function public.create_stockroom_count_report(jsonb) from public, anon, authenticated;
revoke all on function public.review_stockroom_count_report(uuid, text) from public, anon, authenticated;
revoke all on function public.review_stockroom_request(uuid, text, jsonb, text) from public, anon, authenticated;
grant execute on function public.get_stockroom_request_catalog() to authenticated;
grant execute on function public.create_stockroom_request(jsonb, text) to authenticated;
grant execute on function public.create_stockroom_count_report(jsonb) to authenticated;
grant execute on function public.review_stockroom_count_report(uuid, text) to authenticated;
grant execute on function public.review_stockroom_request(uuid, text, jsonb, text) to authenticated;
