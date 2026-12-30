-- Registro de compras de Code Framework (Supabase / Postgres).
-- Correr una vez en el SQL editor del proyecto. Lo usa api/_lib/store.js con la service role key (solo servidor).
create table if not exists public.cf_compras (
  id                text primary key,            -- "stripe:<checkout_session_id>" o "mp:<payment_id>" (idempotencia)
  medio             text not null check (medio in ('stripe','mercadopago')),
  pago_id           text not null,
  referencia        text,                        -- client_reference_id (Stripe) o external_reference (MP)
  monto             numeric(12,2) not null,
  moneda            text not null,
  comprado_en       timestamptz not null,
  sesion            boolean not null default false, -- compró el combo con la sesión 1:1 de 1 hora
  email             text,                        -- dato personal: solo en esta tabla, nunca en logs
  github_usuario    text,
  copia_repo        text,                        -- "<owner>/code-framework-<usuario>": copia privada del comprador
  invitacion_estado text not null default 'pendiente' check (invitacion_estado in ('pendiente','enviada','ya_tenia_acceso')),
  invitacion_en     timestamptz,
  mails             jsonb not null default '{}'::jsonb,  -- { tipo: { id, programado, enviado_en, cancelado? } }
  creado_en         timestamptz not null default now(),
  actualizado_en    timestamptz not null default now()
);

-- Sin políticas: con RLS activo, anon y authenticated no leen ni escriben. La service role lo saltea.
alter table public.cf_compras add column if not exists copia_repo text; -- por si la tabla se creó con la versión anterior
alter table public.cf_compras add column if not exists sesion boolean not null default false; -- oferta 2026-12-21
alter table public.cf_compras add column if not exists producto text not null default 'framework'; -- 'framework' o 'pack' (pack suelto), 2026-12-21
alter table public.cf_compras add column if not exists packs jsonb not null default '[]'::jsonb;  -- packs sumados al framework: ["marketing"]
alter table public.cf_compras add column if not exists idioma text;  -- 'en' = compró el kit en inglés, 2026-12-30
alter table public.cf_compras add column if not exists pack_repo text;                            -- "<owner>/pack-marketing-<usuario>"
alter table public.cf_compras add column if not exists pack_invitacion_estado text;
alter table public.cf_compras add column if not exists packs_entrega jsonb not null default '{}'::jsonb;  -- { video: { repo, estado } }, 2026-12-28
alter table public.cf_compras add column if not exists baja_en timestamptz; -- pidió no recibir más mails de seguimiento, 2026-12-28
alter table public.cf_compras enable row level security;

create index if not exists cf_compras_creado_en on public.cf_compras (creado_en desc);
