import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import Logo from "./Logo";
import { scrollToHash } from "../lib/scroll";

const LINKS = [
    { label: "The Story", hash: "#story", id: "nav-link-story" },
    { label: "Degustation Menu", hash: "#menu", id: "nav-link-menu" },
    { label: "Sanctuary", hash: "#gallery", id: "nav-link-gallery" },
    { label: "Contact", hash: "#contact", id: "nav-link-contact" },
];

const go = (hash) => scrollToHash(hash);

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const jump = (hash) => {
        setOpen(false);
        setTimeout(() => go(hash), open ? 250 : 0);
    };

    return (
        <header className="fixed top-4 sm:top-5 inset-x-0 z-50 px-4 flex justify-center">
            <nav className="w-full max-w-6xl flex items-center justify-between rounded-full border border-terra/15 bg-ivory/85 backdrop-blur-xl pl-5 pr-2.5 py-2.5 shadow-[0_8px_32px_rgba(140,59,26,0.08)]">
                <button
                    data-testid="nav-brand"
                    onClick={() => window.__lenis ? window.__lenis.scrollTo(0, { duration: 0.9 }) : window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="flex items-center gap-2.5 text-terra"
                >
                    <Logo className="h-8 w-8 sm:h-9 sm:w-9" />
                    <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-wide text-bark">
                        Restro
                    </span>
                    <span className="hidden md:inline font-odia text-lg text-terra/80 -mt-1">RESTRO</span>
                </button>

                <div className="hidden lg:flex items-center gap-7">
                    {LINKS.map((l) => (
                        <button
                            key={l.hash}
                            data-testid={l.id}
                            onClick={() => jump(l.hash)}
                            className="text-[13px] font-medium tracking-wide text-inkbody hover:text-terra transition-colors duration-300"
                        >
                            {l.label}
                        </button>
                    ))}
                    <button
                        data-testid="nav-link-reserve"
                        onClick={() => jump("#reservation")}
                        className="rounded-full bg-terra text-ivory text-[13px] font-semibold tracking-wide px-5 py-2.5 hover:bg-bark transition-colors duration-300"
                    >
                        Inquire &amp; Reserve
                    </button>
                </div>

                <button
                    data-testid="nav-mobile-toggle"
                    className="lg:hidden text-bark p-2"
                    onClick={() => setOpen((o) => !o)}
                    aria-label="Toggle menu"
                >
                    {open ? <X size={22} /> : <MenuIcon size={22} />}
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="lg:hidden absolute top-full mt-2 inset-x-4 rounded-3xl border border-terra/15 bg-ivory/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(30,26,23,0.15)] p-6 flex flex-col gap-4"
                    >
                        {LINKS.map((l) => (
                            <button
                                key={l.hash}
                                data-testid={l.id}
                                onClick={() => jump(l.hash)}
                                className="text-left font-display text-2xl text-bark hover:text-terra transition-colors"
                            >
                                {l.label}
                            </button>
                        ))}
                        <button
                            data-testid="nav-link-reserve"
                            onClick={() => jump("#reservation")}
                            className="mt-1 rounded-full bg-terra text-ivory text-sm font-semibold px-5 py-3 text-center"
                        >
                            Inquire &amp; Reserve
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
