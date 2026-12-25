-- Ad landing pages: attribution, a fuller pipeline and advertising spend. Adds only; no data is removed.

ALTER TABLE inquiries
  ADD COLUMN business_type text NOT NULL DEFAULT '',
  ADD COLUMN submission_id uuid,
  ADD COLUMN landing_page  text NOT NULL DEFAULT '',
  ADD COLUMN referrer      text NOT NULL DEFAULT '',
  ADD COLUMN utm_source    text NOT NULL DEFAULT '',
  ADD COLUMN utm_medium    text NOT NULL DEFAULT '',
  ADD COLUMN utm_campaign  text NOT NULL DEFAULT '',
  ADD COLUMN utm_content   text NOT NULL DEFAULT '',
  ADD COLUMN utm_term      text NOT NULL DEFAULT '',
  ADD COLUMN gclid         text NOT NULL DEFAULT '',
  ADD COLUMN gbraid        text NOT NULL DEFAULT '',
  ADD COLUMN wbraid        text NOT NULL DEFAULT '';
CREATE UNIQUE INDEX inquiries_submission_idx ON inquiries (submission_id);

ALTER TABLE leads DROP CONSTRAINT leads_status_check;
ALTER TABLE leads
  ADD CONSTRAINT leads_status_check CHECK (status IN
    ('new', 'contacted', 'follow_up', 'qualified', 'proposal_sent', 'negotiation', 'converted', 'lost', 'spam')),
  ADD COLUMN business_type     text NOT NULL DEFAULT '',
  ADD COLUMN landing_page      text NOT NULL DEFAULT '',
  ADD COLUMN referrer          text NOT NULL DEFAULT '',
  ADD COLUMN utm_source        text NOT NULL DEFAULT '',
  ADD COLUMN utm_medium        text NOT NULL DEFAULT '',
  ADD COLUMN utm_campaign      text NOT NULL DEFAULT '',
  ADD COLUMN utm_content       text NOT NULL DEFAULT '',
  ADD COLUMN utm_term          text NOT NULL DEFAULT '',
  ADD COLUMN gclid             text NOT NULL DEFAULT '',
  ADD COLUMN gbraid            text NOT NULL DEFAULT '',
  ADD COLUMN wbraid            text NOT NULL DEFAULT '',
  ADD COLUMN assigned_to       text NOT NULL DEFAULT '',
  ADD COLUMN follow_up_on      date,
  ADD COLUMN deal_value_inr    integer NOT NULL DEFAULT 0 CHECK (deal_value_inr >= 0),
  ADD COLUMN monthly_value_inr integer NOT NULL DEFAULT 0 CHECK (monthly_value_inr >= 0),
  ADD COLUMN qualified_at      timestamptz,
  ADD COLUMN converted_at      timestamptz;
UPDATE leads SET qualified_at = updated_at WHERE status IN ('qualified', 'converted');
UPDATE leads SET converted_at = updated_at WHERE status = 'converted';

-- When a lead first qualified or converted, however the status was changed.
CREATE OR REPLACE FUNCTION stamp_lead_stage() RETURNS trigger AS $$
BEGIN
  IF NEW.status IN ('qualified', 'proposal_sent', 'negotiation', 'converted') THEN
    NEW.qualified_at = COALESCE(NEW.qualified_at, now());
  ELSIF NEW.status <> 'lost' THEN
    NEW.qualified_at = NULL;
  END IF;
  IF NEW.status = 'converted' THEN
    NEW.converted_at = COALESCE(NEW.converted_at, now());
  ELSE
    NEW.converted_at = NULL;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
CREATE TRIGGER leads_stage BEFORE INSERT OR UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION stamp_lead_stage();

CREATE TABLE ad_spend (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  spend_date date NOT NULL,
  channel    text NOT NULL,
  campaign   text NOT NULL DEFAULT '',
  amount_inr integer NOT NULL CHECK (amount_inr >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER ad_spend_touch BEFORE UPDATE ON ad_spend FOR EACH ROW EXECUTE FUNCTION touch_updated_at();
