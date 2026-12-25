import { MessageCircle, Navigation, Phone } from "lucide-react";
import { directions, hello, tel } from "./links";

const item = "flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium active:opacity-60";
const out = { target: "_blank", rel: "noopener noreferrer" };

/* phones only: call, message or find the shop from any page */
export function ActionBar() {
  return (
    <nav aria-label="Call, WhatsApp, Directions" data-tone="dark" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-hair pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={tel} className={item}><Phone size={18} strokeWidth={1.5} aria-hidden />Call</a>
      <a href={hello} {...out} className={item}><MessageCircle size={18} strokeWidth={1.5} aria-hidden />WhatsApp</a>
      <a href={directions} {...out} className={item}><Navigation size={18} strokeWidth={1.5} aria-hidden />Directions</a>
    </nav>
  );
}
