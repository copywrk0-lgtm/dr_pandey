import { BUSINESS, CONTACT } from "@/lib/constants";

export default function MobileActionBar() {
  const message = `Hello, I would like to enquire about an appointment at ${BUSINESS.name}.`;
  return (
    <nav aria-label="Quick contact actions" className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-3 border-t border-hairline bg-enamel md:hidden">
      <a href={CONTACT.call} className="flex min-h-[60px] items-center justify-center bg-terracotta text-[10px] font-bold uppercase tracking-widest text-enamel">Call</a>
      <a href={`${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="flex min-h-[60px] items-center justify-center border-r border-hairline text-[10px] font-bold uppercase tracking-widest">WhatsApp</a>
      <a href={CONTACT.directions} target="_blank" rel="noreferrer" className="flex min-h-[60px] items-center justify-center text-[10px] font-bold uppercase tracking-widest">Directions</a>
    </nav>
  );
}
