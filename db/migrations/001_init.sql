CREATE OR REPLACE FUNCTION touch_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE services (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        text NOT NULL UNIQUE,
  title       text NOT NULL,
  summary     text NOT NULL,
  description text NOT NULL,
  icon        text NOT NULL,
  features    jsonb NOT NULL DEFAULT '[]',
  deliverables jsonb NOT NULL DEFAULT '[]',
  sort_order  integer NOT NULL DEFAULT 0,
  published   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE pricing_plans (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  price_inr   integer NOT NULL CHECK (price_inr >= 0),
  description text NOT NULL,
  features    jsonb NOT NULL DEFAULT '[]',
  highlighted boolean NOT NULL DEFAULT false,
  sort_order  integer NOT NULL DEFAULT 0,
  published   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE case_studies (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        text NOT NULL UNIQUE,
  title       text NOT NULL,
  industry    text NOT NULL,
  summary     text NOT NULL,
  challenge   text NOT NULL,
  approach    jsonb NOT NULL DEFAULT '[]',
  metrics     jsonb NOT NULL DEFAULT '[]',
  services    jsonb NOT NULL DEFAULT '[]',
  is_demo     boolean NOT NULL DEFAULT true,
  sort_order  integer NOT NULL DEFAULT 0,
  published   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE testimonials (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote          text NOT NULL,
  author_name    text NOT NULL,
  author_role    text NOT NULL DEFAULT '',
  company        text NOT NULL DEFAULT '',
  is_placeholder boolean NOT NULL DEFAULT false,
  sort_order     integer NOT NULL DEFAULT 0,
  published      boolean NOT NULL DEFAULT false,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE blog_posts (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text NOT NULL UNIQUE,
  title        text NOT NULL,
  excerpt      text NOT NULL,
  body         text NOT NULL,
  author       text NOT NULL,
  published_at date NOT NULL DEFAULT CURRENT_DATE,
  published    boolean NOT NULL DEFAULT false,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE inquiries (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name      text NOT NULL,
  business_name  text NOT NULL,
  email          text NOT NULL,
  phone          text NOT NULL,
  website_url    text NOT NULL DEFAULT '',
  service        text NOT NULL,
  budget         text NOT NULL,
  message        text NOT NULL DEFAULT '',
  intent         text NOT NULL DEFAULT 'general' CHECK (intent IN ('general', 'consultation')),
  preferred_date date,
  preferred_time text NOT NULL DEFAULT '',
  timezone       text NOT NULL DEFAULT '',
  source_path    text NOT NULL DEFAULT '',
  email_status   text NOT NULL DEFAULT 'pending'
                   CHECK (email_status IN ('pending', 'sent', 'failed', 'not_configured')),
  email_error    text NOT NULL DEFAULT '',
  created_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX inquiries_created_idx ON inquiries (created_at DESC);

CREATE TABLE leads (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name     text NOT NULL,
  business_name text NOT NULL DEFAULT '',
  email         text NOT NULL DEFAULT '',
  phone         text NOT NULL DEFAULT '',
  service       text NOT NULL DEFAULT '',
  budget        text NOT NULL DEFAULT '',
  status        text NOT NULL DEFAULT 'new'
                  CHECK (status IN ('new', 'contacted', 'qualified', 'converted', 'lost')),
  source        text NOT NULL DEFAULT 'manual' CHECK (source IN ('website', 'manual')),
  notes         text NOT NULL DEFAULT '',
  inquiry_id    uuid REFERENCES inquiries (id) ON DELETE SET NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX leads_status_idx ON leads (status, created_at DESC);
CREATE INDEX leads_email_idx ON leads (lower(email));

CREATE TABLE site_settings (
  key        text PRIMARY KEY,
  value      text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE admin_users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email         text NOT NULL,
  password_hash text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX admin_users_email_idx ON admin_users (lower(email));

CREATE TABLE admin_sessions (
  token_hash text PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES admin_users (id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE rate_limits (
  key          text PRIMARY KEY,
  count        integer NOT NULL,
  window_start timestamptz NOT NULL DEFAULT now()
);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['services','pricing_plans','case_studies','testimonials','blog_posts','leads']
  LOOP
    EXECUTE format('CREATE TRIGGER %I_touch BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION touch_updated_at()', t, t);
  END LOOP;
END $$;
