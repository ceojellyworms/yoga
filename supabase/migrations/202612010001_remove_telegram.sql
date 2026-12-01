alter table public.studios
  drop column if exists tg_bot_token,
  drop column if exists tg_chat_id,
  drop column if exists tg_started_at,
  drop column if exists tg_verified_chat_id;
