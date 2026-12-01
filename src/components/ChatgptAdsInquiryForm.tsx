import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { openWhatsappAfterSavedForm } from "@/lib/contactNavigation";
import { useWhatsappNumber } from "@/lib/whatsapp";

const initialForm = { name: "", business: "", phone: "", message: "" };

export default function ChatgptAdsInquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);
  const whatsappNumber = useWhatsappNumber();
  const update = (field: keyof typeof initialForm, value: string) => setForm((c) => ({ ...c, [field]: value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number");
      return;
    }
    setBusy(true);
    const message = [
      `Hi, I'm ${form.name.trim()}.`,
      form.business.trim() ? `Business: ${form.business.trim()}` : "",
      `Phone/WhatsApp: ${form.phone.trim()}`,
      form.message.trim() ? `\n${form.message.trim()}` : "",
      "\nI'm interested in ChatGPT Ads services.",
    ].filter(Boolean).join("\n");
    try {
      const { error } = await supabase.from("inquiries").insert({
        name: form.name.trim(),
        phone: form.phone.trim(),
        message,
        service: "ChatGPT Ads",
        source_path: window.location.pathname + window.location.search,
        extra: { cta: "ChatGPT Ads Quote Form", placement: "ChatGPT Ads Sri Lanka", business: form.business.trim() || null },
      });
      if (error) throw error;
    } catch (error) {
      console.error("Failed to save ChatGPT ads inquiry", error);
      toast.error("Could not save your inquiry. Please try again.");
      setBusy(false);
      return;
    }
    const opened = await openWhatsappAfterSavedForm(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "Get my quote", "ChatGPT Ads quote form");
    setBusy(false);
    if (!opened) return;
    toast.success("Opening WhatsApp...");
    setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="ChatGPT ads quote form">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cga-name">Name *</Label>
          <Input id="cga-name" autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} maxLength={100} required className="bg-background" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cga-business">Business name</Label>
          <Input id="cga-business" autoComplete="organization" value={form.business} onChange={(e) => update("business", e.target.value)} maxLength={150} className="bg-background" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="cga-phone">Phone/WhatsApp *</Label>
        <Input id="cga-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={30} required className="bg-background" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="cga-message">What do you want to promote?</Label>
        <Textarea id="cga-message" value={form.message} onChange={(e) => update("message", e.target.value)} maxLength={1500} className="min-h-[110px] bg-background" />
      </div>
      <Button type="submit" disabled={busy} className="w-full bg-cta text-cta-foreground hover:bg-cta/90 border-none font-semibold">
        <Send className="w-4 h-4" /> {busy ? "Saving…" : "Get my quote"}
      </Button>
    </form>
  );
}
