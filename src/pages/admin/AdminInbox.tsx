import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string | null;
  created_at: string;
}

export default function AdminInbox({ preview = false }: { preview?: boolean }) {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    if (preview) {
      setLeads([
        {
          id: "l1",
          name: "Sample Buyer",
          email: "buyer@example.com",
          phone: "96890000000",
          subject: "Used JCB 3CX enquiry",
          created_at: new Date().toISOString(),
        },
      ]);
      return;
    }
    supabase
      .from("leads")
      .select("id, name, email, phone, subject, created_at")
      .order("created_at", { ascending: false })
      .then(({ data }) => setLeads((data ?? []) as Lead[]));
  }, [preview]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Inbox</h1>
      <p className="text-sm text-[#f4efe6]/65">Inquiries and replies</p>
      <div className="space-y-3">
        {leads.map((lead) => (
          <article key={lead.id} className="rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{lead.name}</p>
                <p className="text-sm text-[#f4efe6]/70">{lead.phone} · {lead.email}</p>
                <p className="mt-2 text-sm">{lead.subject || "General enquiry"}</p>
                <p className="mt-1 text-xs text-[#f99532]">Status: new</p>
              </div>
              <div className="flex gap-2">
                <Button asChild className="bg-[#f99532] text-[#0e0d0c] hover:bg-[#C88A2E]">
                  <a href={`https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${lead.name}, this is ADNEX regarding ${lead.subject || "your enquiry"}.`)}`} target="_blank" rel="noreferrer">
                    WhatsApp reply
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-[#f99532]/40 bg-transparent text-[#f4efe6]">
                  <a href={`mailto:${lead.email}`}>Email reply</a>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
