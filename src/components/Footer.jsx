import Logo from "./Logo";
import { scrollToHash } from "../lib/scroll";

export default function Footer() {
    return (
        <footer className="relative bg-bark text-ivory overflow-hidden">
            <span
                aria-hidden
                className="pointer-events-none select-none absolute inset-x-0 -bottom-[4vw] text-center font-display font-semibold text-[22vw] leading-none text-ivory/[0.06] tracking-tighter"
            >
                ATITHI
            </span>
            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-28">
                <div className="grid md:grid-cols-12 gap-12">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3 text-gold">
                            <Logo className="h-11 w-11" />
                            <span className="font-display text-3xl font-semibold text-ivory">Atithi</span>
                            <span className="font-odia text-xl text-gold/80">ଅତିଥି</span>
                        </div>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65">
                            The sacred art of feasting — coastal Odisha temple gastronomy,
                            reimagined for the modern Indian table.
                        </p>
                        <p className="mt-5 font-deva text-gold text-lg">अतिथि देवो भव</p>
                    </div>
                    <div className="md:col-span-3">
                        <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">Explore</p>
                        <ul className="mt-5 space-y-3 text-sm text-ivory/75">
                            {[["The Story", "#story"], ["Degustation Menu", "#menu"], ["Chef", "#chef"], ["Sanctuary", "#gallery"], ["Reserve", "#reservation"]].map(([l, h]) => (
                                <li key={h}>
                                    <button onClick={() => scrollToHash(h)} className="hover:text-gold transition-colors">
                                        {l}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="md:col-span-4">
                        <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">Visit</p>
                        <ul className="mt-5 space-y-3 text-sm text-ivory/75 leading-relaxed">
                            <li>Pavilion 7, Kalinga Heritage Enclave, Forest Park Road, Bhubaneswar</li>
                            <li>Concierge · +91 98201 55220</li>
                            <li>concierge@atithi-dining.com</li>
                            <li>Tue–Sun · Lunch 12:30 PM · Dinner 7:00 PM</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="relative border-t border-ivory/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row justify-between gap-2 text-[11px] tracking-wide text-ivory/45">
                    <p>© 2025 Atithi · Crafted with reverence for the guest.</p>
                    <p>Pitch demo — menu, prices and quotes are illustrative samples.</p>
                </div>
            </div>
        </footer>
    );
}
