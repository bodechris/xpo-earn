BEGIN;
CREATE TABLE IF NOT EXISTS earn_applicants (
 id text PRIMARY KEY, application jsonb NOT NULL,
 submitted_at timestamptz NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','onboarding','active')),
 note text NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS earn_review_events (
 id text PRIMARY KEY, applicant_id text NOT NULL REFERENCES earn_applicants(id),
 status text NOT NULL CHECK(status IN ('pending','approved','rejected','onboarding','active')),
 actor text NOT NULL, note text NOT NULL DEFAULT '', created_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS earn_mail_receipts (
 notification_key text PRIMARY KEY, message_id text NOT NULL, accepted_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS earn_applicants_status_idx ON earn_applicants(status);
CREATE INDEX IF NOT EXISTS earn_applicants_email_idx ON earn_applicants(lower(application->>'email'));
COMMIT;
