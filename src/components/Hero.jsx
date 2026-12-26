import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Award, Compass, ArrowDownRight } from "lucide-react";
import { MaskedLines, EASE } from "./Reveal";
import { scrollToHash } from "../lib/scroll";

const HERO_DISH =
    "https://images.unsplash.com/photo-1689672235271-727de51355e6?crop=entropy&cs=srgb&fm=jpg&q=85";
const CHIPS = [
    { label: "Green Cardamom", className: "left-[-8%] top-[40%]", anim: "animate-float-y" },
    { label: "Saffron Threads", className: "right-[-6%] top-[42%]", anim: "animate-float-y [animation-delay:1.2s]" },
    { label: "Star Anise", className: "left-[-4%] bottom-[16%]", anim: "animate-float-y [animation-delay:2.1s]" },
];

export default function Hero() {
    const ref = useRef(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
    const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });

    const onMove = (e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20"
        >
            <span
                aria-hidden
                className="pointer-events-none select-none absolute -right-8 top-1/2 -translate-y-1/2 font-odia text-[38vw] lg:text-[24vw] leading-none text-terra/[0.05] animate-breathe"
            >
                ଅତିଥି
            </span>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full grid lg:grid-cols-12 gap-14 lg:gap-8 items-center relative">
                <div className="lg:col-span-7 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
                        className="flex items-center gap-3 mb-7"
                    >
                        <span className="h-px w-10 bg-gold" />
                        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-terra">
                            Indian Fine Dining · Bhubaneswar
                        </p>
                    </motion.div>

                    <h1 className="font-display font-light text-bark text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.4rem] leading-[1.04] tracking-tight">
                        <MaskedLines
                            lines={[
                                "The Sacred Art",
                                <>
                                    of{" "}
                                    <em className="italic text-terra font-medium">Feasting.</em>
                                </>,
                            ]}
                            delay={0.25}
                        />
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
                        className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-inkbody"
                    >
                        Atithi translates the ancient Vedic grace of{" "}
                        <span className="font-deva text-terra">अतिथि देवो भव</span> — the guest is
                        God — into contemporary Indian gastronomy: coastal Odisha temple
                        traditions, heirloom grains and hand-ground spice, plated like jewels on
                        Carrara marble.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
                        className="mt-10 flex flex-wrap items-center gap-4"
                    >
                        <button
                            data-testid="hero-explore-menu-btn"
                            onClick={() => scrollToHash("#menu")}
                            className="group inline-flex items-center gap-2 rounded-full bg-terra text-ivory text-sm font-semibold px-7 py-3.5 hover:bg-bark transition-colors duration-300 shadow-[0_12px_30px_rgba(140,59,26,0.25)]"
                        >
                            Explore The Tasting Menu
                            <ArrowDownRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                        </button>
                        <button
                            data-testid="hero-reserve-btn"
                            onClick={() => scrollToHash("#reservation")}
                            className="inline-flex items-center rounded-full border border-bark/20 text-bark text-sm font-semibold px-7 py-3.5 hover:border-terra hover:text-terra transition-colors duration-300"
                        >
                            Direct Table Inquiries
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.1 }}
                        className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-wide text-inkbody/80"
                    >
                        {[
                            { icon: Sparkles, t: "Coastal Odia Gastronomy" },
                            { icon: Award, t: "Chef's Degustation Journeys" },
                            { icon: Compass, t: "Temple-Inspired Rituals" },
                        ].map(({ icon: Icon, t }) => (
                            <span key={t} className="inline-flex items-center gap-2">
                                <Icon size={14} className="text-gold" /> {t}
                            </span>
                        ))}
                    </motion.div>
                </div>

                <div className="lg:col-span-5 relative z-10" ref={ref} onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
                    <motion.div
                        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
                        initial={{ opacity: 0, scale: 0.94, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
                        className="relative mx-auto w-[82%] sm:w-[70%] lg:w-full"
                    >
                        <div className="rounded-t-[999px] rounded-b-[28px] bg-white p-3 shadow-[0_40px_90px_rgba(30,26,23,0.18)] border border-gold/30">
                            <div className="rounded-t-[999px] rounded-b-[20px] overflow-hidden aspect-[3/4]">
                                <img
                                    src={HERO_DISH}
                                    alt="Signature plated dish at Atithi"
                                    className="h-full w-full object-cover"
                                    data-testid="hero-dish-image"
                                />
                            </div>
                        </div>

                        <motion.div
                            style={{ transform: "translateZ(50px)" }}
                            className="absolute -left-6 sm:-left-12 top-[12%] rounded-2xl bg-ivory/85 backdrop-blur-md border border-gold/40 px-4 py-3 shadow-lg animate-float-y"
                        >
                            <p className="font-odia text-sm text-terra">କଳିଙ୍ଗ ରାଜକୀୟ ଥାଳି</p>
                            <p className="text-[11px] tracking-[0.18em] uppercase text-inkbody mt-0.5">
                                Chef's Degustation · ₹3,900
                            </p>
                        </motion.div>

                        {CHIPS.map((c) => (
                            <span
                                key={c.label}
                                className={`absolute ${c.className} ${c.anim} hidden sm:inline-flex rounded-full bg-white/90 backdrop-blur border border-olive/15 px-3.5 py-1.5 text-[11px] tracking-wide text-olive shadow-md`}
                            >
                                {c.label}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
