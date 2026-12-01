import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export interface Followup { record_kind: string; record_id: string; status: string; contacted_by: string; updated_at: string }
export const FOLLOWUP_STAFF = ["Amanda", "Ronali"];
export const FOLLOWUP_STATUSES: Record<string, string> = { contacted: "Contacted", proposal_sent: "Proposal sent" };

export default function ContactFollowupCell({ kind, id, followup, onSaved }: { kind: string; id: string; followup?: Followup; onSaved: (f: Followup | null) => void }) {
  const [by, setBy] = useState(followup?.contacted_by || FOLLOWUP_STAFF[0]);
  const [status, setStatus] = useState(followup?.status || "contacted");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    const { data: u } = await supabase.auth.getUser();
    const row = { record_kind: kind, record_id: id, status, contacted_by: by, updated_by: u.user?.id ?? null, updated_at: new Date().toISOString() };
    const { error } = await supabase.from("contact_followups").upsert(row, { onConflict: "record_kind,record_id" });
    setSaving(false);
    if (error) return toast.error("Could not save: " + error.message);
    onSaved(row); setEditing(false); toast.success("Marked as " + FOLLOWUP_STATUSES[status].toLowerCase());
  };
  const clear = async () => {
    const { error } = await supabase.from("contact_followups").delete().eq("record_kind", kind).eq("record_id", id);
    if (error) return toast.error("Could not undo: " + error.message);
    onSaved(null); setEditing(false);
  };

  if (followup && !editing) return <div className="text-sm">
    <span className="inline-block rounded bg-primary/10 text-primary px-2 py-0.5 font-medium">✓ {FOLLOWUP_STATUSES[followup.status] || followup.status}</span>
    <span className="block mt-1">by {followup.contacted_by}</span>
    <span className="block text-xs text-muted-foreground">{new Date(followup.updated_at).toLocaleString("en-GB", { timeZone: "Asia/Colombo" })}</span>
    <button className="text-xs text-primary hover:underline mt-1" onClick={() => setEditing(true)}>Change</button>
  </div>;

  return <div className="space-y-1.5 text-sm min-w-40">
    {!followup && <span className="inline-block rounded bg-muted px-2 py-0.5 text-muted-foreground">Not contacted</span>}
    <select aria-label="Contacted by" className="block w-full rounded border border-input bg-background px-2 py-1" value={by} onChange={e => setBy(e.target.value)}>
      {FOLLOWUP_STAFF.map(s => <option key={s}>{s}</option>)}
    </select>
    <select aria-label="Follow-up status" className="block w-full rounded border border-input bg-background px-2 py-1" value={status} onChange={e => setStatus(e.target.value)}>
      {Object.entries(FOLLOWUP_STATUSES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
    <div className="flex gap-2">
      <Button size="sm" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
      {followup && <Button size="sm" variant="ghost" onClick={clear}>Undo</Button>}
      {followup && <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>}
    </div>
  </div>;
}
