-- Run this in Supabase SQL Editor

create extension if not exists pgcrypto;

create table if not exists public.orders (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    order_type text not null check (order_type in ('delivery', 'pickup')),
    items jsonb not null,
    customer_name text not null,
    customer_phone text not null,
    customer_email text not null,
    delivery_address jsonb,
    payment_method text not null check (payment_method in ('cash', 'card', 'online')),
    comment text,
    subtotal numeric(10, 2) not null check (subtotal >= 0),
    delivery_fee numeric(10, 2) not null default 0 check (delivery_fee >= 0),
    total numeric(10, 2) not null check (total >= 0),
    status text not null default 'pending',
    payment_status text not null default 'unpaid',
    payment_id text,
    constraint orders_status_check
        check (status in ('pending', 'confirmed', 'preparing', 'delivered', 'cancelled')),
    constraint orders_payment_status_check
        check (payment_status in ('unpaid', 'pending', 'paid', 'failed', 'refunded'))
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);

alter table public.orders enable row level security;

-- Do not add public SELECT policies.
-- API route should use SUPABASE_SERVICE_ROLE_KEY for inserts/updates.
