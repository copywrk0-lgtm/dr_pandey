import { BUSINESS, CONTACT } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-hairline pb-20 pt-12 md:pb-12">
      <div className="section-wrap">
        <div className="grid gap-10 md:grid-cols-[1.3fr_.7fr] md:items-end">
          <div>
            <p className="eyebrow text-muted-ink">Dental care · Uttam Nagar</p>
            <h2 className="display-font mt-4 max-w-2xl text-4xl leading-[1.05] sm:text-5xl">{BUSINESS.name}</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-ink">{BUSINESS.address}</p>
          </div>
          <div className="flex flex-col items-start gap-3 text-sm">
            <a className="border-b border-hairline pb-1 hover:border-terracotta" href={CONTACT.call}>{BUSINESS.phone}</a>
            <a className="border-b border-hairline pb-1 hover:border-terracotta" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a className="border-b border-hairline pb-1 hover:border-terracotta" href={CONTACT.directions} target="_blank" rel="noreferrer">Directions ↗</a>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-5 text-[9px] uppercase tracking-[.15em] text-muted-ink sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Dr. Pandey&apos;s Dental Hospital</span>
          <span>Uttam Nagar · New Delhi</span>
        </div>
        <p className="mt-4 max-w-3xl text-[11px] leading-5 text-muted-ink">Information on this website is for general guidance only. Treatment suitability and care plans require an assessment by a dental professional.</p>
      </div>
    </footer>
  );
}
