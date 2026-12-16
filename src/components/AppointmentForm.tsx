"use client";

import { useState } from "react";
import { BUSINESS, CONTACT, COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function AppointmentForm() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState("");
  const [preferred, setPreferred] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      `Hello, I would like to enquire about an appointment at ${BUSINESS.name}.`,
      `Name: ${name.trim()}`,
      treatment ? `Treatment enquiry: ${treatment}` : "",
      preferred ? `Preferred date/time: ${preferred}` : "",
      message.trim() ? `Message: ${message.trim()}` : "",
    ].filter(Boolean);
    window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="appointment" className="py-20 md:py-28">
      <div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div><p className="eyebrow text-terracotta">Fig. 08 / Enquiry</p><h2 className="display-font mt-4 text-5xl leading-none sm:text-6xl">{c.appointment}</h2><p className="mt-6 max-w-sm text-sm leading-7 text-muted-ink">{c.appointmentIntro}</p><p className="mt-8 text-xs text-muted-ink">{BUSINESS.phone}</p></div>
        <form onSubmit={submit} className="border-t border-hairline pt-7">
          <label className="mb-2 block text-xs font-semibold" htmlFor="name">{c.name} *</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="mb-6 min-h-12 w-full border border-hairline bg-transparent px-4 text-sm" autoComplete="name" />
          <label className="mb-2 block text-xs font-semibold" htmlFor="treatment">{c.treatment}</label>
          <select id="treatment" value={treatment} onChange={(e) => setTreatment(e.target.value)} className="mb-6 min-h-12 w-full border border-hairline bg-transparent px-4 text-sm">
            <option value="">Select a treatment (optional)</option>
            {BUSINESS.treatments.map((item) => <option key={item.id} value={language === "hi" ? item.hi : item.en}>{language === "hi" ? item.hi : item.en}</option>)}
          </select>
          <label className="mb-2 block text-xs font-semibold" htmlFor="preferred">{c.preferred}</label>
          <input id="preferred" value={preferred} onChange={(e) => setPreferred(e.target.value)} className="mb-6 min-h-12 w-full border border-hairline bg-transparent px-4 text-sm" placeholder="e.g. Tomorrow evening" />
          <label className="mb-2 block text-xs font-semibold" htmlFor="message">{c.message}</label>
          <textarea id="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="mb-6 w-full border border-hairline bg-transparent px-4 py-3 text-sm" />
          <button type="submit" className="cta-primary w-full sm:w-auto">{c.send} ↗</button>
          <p className="mt-4 text-[10px] leading-5 text-muted-ink">{c.disclaimer}</p>
        </form>
      </div>
    </section>
  );
}
