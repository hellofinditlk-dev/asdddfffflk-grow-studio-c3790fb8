CREATE TABLE public.contact_followups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  record_kind text NOT NULL,
  record_id uuid NOT NULL,
  status text NOT NULL DEFAULT 'contacted',
  contacted_by text NOT NULL,
  updated_by uuid,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (record_kind, record_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_followups TO authenticated;
GRANT ALL ON public.contact_followups TO service_role;
ALTER TABLE public.contact_followups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage follow-ups" ON public.contact_followups FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));