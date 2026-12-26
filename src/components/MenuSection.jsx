import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, Leaf, Flame, Sparkles } from "lucide-react";
import { Reveal, Eyebrow, EASE } from "./Reveal";
import { scrollToHash } from "../lib/scroll";

const TAG_ICON = { Coastal: Flame, Satvik: Leaf, Signature: Sparkles, Pairing: Star };

export const DISHES = [
    { id: 1, name: "Mahodadhi Lobster Rasam", odia: "ମହୋଦଧି ଲବଷ୍ଟର ରସମ", cat: "coastal", course: "Shuruwat · First Course", price: "₹1,850",
      desc: "Butter-poached Bay of Bengal rock lobster, clarified black-pepper and roasted-tamarind rasam, crisp curry leaf.",
      pairing: "Sommelier's pour: aged Grüner Veltliner · Zero-proof: smoked kokum sherbet", tags: ["Coastal", "Signature"],
      img: "https://images.unsplash.com/photo-1623073284788-0d846f75e329?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 2, name: "Chilika Tiger Prawn Kasundi", odia: "ଚିଲିକା ଚିଙ୍ଗୁଡ଼ି କାସୁଣ୍ଡି", cat: "coastal", course: "Shuruwat · First Course", price: "₹1,650",
      desc: "Charred lagoon tiger prawns, aged mustard kasundi, raw-mango glaze and axone honey.",
      pairing: "Sommelier's pour: coastal Albariño · Zero-proof: vetiver & lime infusion", tags: ["Coastal", "Pairing"],
      img: "https://images.pexels.com/photos/31860143/pexels-photo-31860143.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
    { id: 3, name: "Gondhoraj Golden Cone", odia: "ଗୋନ୍ଧୋରାଜ କୋନ୍", cat: "tasting", course: "Kalinga Tasting · Hors d'œuvre", price: "₹1,200",
      desc: "Hand-folded heirloom pastry cone, spiced wild jackfruit, pomegranate pearls, gondhoraj lime mist.",
      pairing: "Sommelier's pour: sparkling Riesling · Zero-proof: gondhoraj cooler", tags: ["Signature"],
      img: "https://images.unsplash.com/photo-1676471932681-45fa972d848a?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 4, name: "Pahala Chenna & Smoked Ghee Pithau", odia: "ଛେନା ପିଠା ଓ ଧୂଆଁ ଘିଅ", cat: "tasting", course: "Mukhya · Main Signature", price: "₹1,450",
      desc: "Artisanal chenna curd braised over sal-wood embers, saffron emulsion, green cardamom foam, edible marigold.",
      pairing: "Sommelier's pour: glass Amphora Chardonnay · Zero-proof: saffron milk ritual", tags: ["Signature", "Satvik"],
      img: "https://images.unsplash.com/photo-1621494268492-d01b98eba7e4?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 5, name: "Kalinga Royal Thali Degustation", odia: "କଳିଙ୍ଗ ରାଜକୀୟ ଥାଳି", cat: "tasting", course: "Chef's Tasting Journey", price: "₹3,900",
      desc: "Seven progressive interpretations of coastal Odisha temple gastronomy, served on hand-beaten Kansa bell-metal.",
      pairing: "Sommelier's pour: Indian single malt flight · Zero-proof: temple-herb infusion", tags: ["Signature", "Pairing"],
      img: "https://images.unsplash.com/photo-1559561724-732dbca7be1e?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 6, name: "Temple Heirloom Dalma", odia: "ମନ୍ଦିର ଦାଲମା", cat: "veg", course: "Mukhya · Royal Vegetarian", price: "₹980",
      desc: "Kalinga heirloom lentils slow-simmered with raw papaya, yam and roasted cumin, finished with cold-pressed ghee.",
      pairing: "Sommelier's pour: smoked oolong pairing · Zero-proof: buttermilk kadhi spritz", tags: ["Satvik"],
      img: "https://images.unsplash.com/photo-1588644525273-f37b60d78512?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 7, name: "Kadali Heart & Santula", odia: "କଦଳୀ ଅନ୍ତଃପୁଟ ସନ୍ତୁଳା", cat: "veg", course: "Mukhya · Royal Vegetarian", price: "₹1,150",
      desc: "Tender banana-heart santula, smoked tomato chutney, badi crumble and curry-leaf oil.",
      pairing: "Sommelier's pour: mountain Nebbiolo · Zero-proof: curry-leaf soda", tags: ["Satvik"],
      img: "https://images.pexels.com/photos/36885763/pexels-photo-36885763.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
    { id: 8, name: "Kheer Mohan Rasa", odia: "ଖୀର ମୋହନ ରସ", cat: "sweets", course: "Sacred Sweets", price: "₹750",
      desc: "Warm chenna dumplings folded into jaggery-milk rasa, saffron threads and pistachio snow.",
      pairing: "Sommelier's pour: late-harvest Muscat · Zero-proof: jaggery chai cream", tags: ["Satvik"],
      img: "https://images.unsplash.com/photo-1589778655375-3e622a9fc91c?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 9, name: "Chhena Poda Brûlée", odia: "ଛେନା ପୋଡ଼ ବ୍ରୁଲି", cat: "sweets", course: "Sacred Sweets", price: "₹850",
      desc: "Caramelised baked-chhena classic, burnt-cane-jelly crust and charred orange.",
      pairing: "Sommelier's pour: tawny-style dessert wine · Zero-proof: palm-jaggery nectar", tags: ["Signature"],
      img: "https://images.unsplash.com/photo-1742281257687-092746ad6021?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { id: 10, name: "Kokum & Vetiver Infusion", odia: "କୋକୁମ ବିଳାୟତୀ ବାଉଁଶ କ୍ୱାଥ", cat: "sweets", course: "Infusions · To Close", price: "₹550",
      desc: "Slow kokum infusion, vetiver ice and a single sacred-basil bloom.",
      pairing: "A digestive ritual to close the journey", tags: ["Satvik", "Pairing"],
      img: "https://images.pexels.com/photos/39044714/pexels-photo-39044714.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
];

const TABS = [
    { key: "all", label: "All", id: "menu-tab-all" },
    { key: "tasting", label: "Tasting Journeys", id: "menu-tab-tasting" },
    { key: "coastal", label: "Coastal Seafood", id: "menu-tab-coastal" },
    { key: "veg", label: "Royal Vegetarian", id: "menu-tab-vegetarian" },
    { key: "sweets", label: "Sweets & Infusions", id: "menu-tab-sweets" },
];

export default function MenuSection() {
    const [tab, setTab] = useState("all");
    const [active, setActive] = useState(null);
    const shown = tab === "all" ? DISHES : DISHES.filter((d) => d.cat === tab);

    const close = () => {
        setActive(null);
        window.__lenis?.start();
    };

    return (
        <section id="menu" className="relative py-24 sm:py-32 bg-stone2/60 border-y border-gold/15">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="text-center max-w-3xl mx-auto">
                    <Reveal>
                        <Eyebrow>The Degustation Menu · ମେନୁ</Eyebrow>
                        <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-bark">
                            Crafted like temple offerings,{" "}
                            <em className="italic text-terra">plated like jewels</em>.
                        </h2>
                    </Reveal>
                </div>

                <Reveal delay={0.15}>
                    <div className="mt-12 flex flex-wrap justify-center gap-2.5" data-testid="menu-tabs">
                        {TABS.map((t) => (
                            <button
                                key={t.key}
                                data-testid={t.id}
                                onClick={() => setTab(t.key)}
                                className={`rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
                                    tab === t.key
                                        ? "bg-terra text-ivory shadow-[0_10px_25px_rgba(140,59,26,0.3)]"
                                        : "bg-white/70 text-inkbody border border-bark/10 hover:border-terra/40 hover:text-terra"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </Reveal>

                <motion.div layout className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    <AnimatePresence mode="popLayout">
                        {shown.map((d, i) => (
                            <motion.article
                                layout
                                key={d.id}
                                data-testid={`menu-dish-item-${d.id}`}
                                onClick={() => { setActive(d); window.__lenis?.stop(); }}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
                                className="cursor-pointer group h-full flex flex-col rounded-[24px] bg-white border border-bark/5 overflow-hidden shadow-[0_18px_45px_rgba(30,26,23,0.08)] hover:shadow-[0_28px_60px_rgba(30,26,23,0.14)] hover:border-gold/40 transition-all duration-500"
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <img
                                        src={d.img}
                                        alt={d.name}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <span className="absolute top-4 left-4 rounded-full bg-ivory/90 backdrop-blur px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-terra">
                                        {d.course}
                                    </span>
                                </div>
                                <div className="flex flex-col flex-1 p-6">
                                    <p className="font-odia text-sm text-terra/85">{d.odia}</p>
                                    <h3 className="mt-1.5 font-display text-2xl font-medium text-bark leading-snug">
                                        {d.name}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-inkbody flex-1">{d.desc}</p>
                                    <div className="mt-5 flex items-center justify-between border-t border-gold/20 pt-4">
                                        <span className="font-display text-xl text-terra">{d.price}</span>
                                        <button
                                            data-testid="menu-view-details-btn"
                                            onClick={() => { setActive(d); window.__lenis?.stop(); }}
                                            className="text-[13px] font-semibold tracking-wide text-olive underline-offset-4 hover:underline"
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <AnimatePresence>
                {active && (
                    <motion.div
                        data-testid="menu-dish-modal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
                    >
                        <div className="absolute inset-0 bg-bark/60 backdrop-blur-sm" onClick={close} />
                        <motion.div
                            initial={{ opacity: 0, y: 40, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 30, scale: 0.97 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-ivory shadow-2xl"
                        >
                            <div className="relative h-56 sm:h-72">
                                <img src={active.img} alt={active.name} className="h-full w-full object-cover" />
                                <button
                                    data-testid="menu-modal-close-btn"
                                    onClick={close}
                                    className="absolute top-4 right-4 rounded-full bg-ivory/90 p-2.5 text-bark hover:bg-white transition-colors"
                                    aria-label="Close"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="p-7 sm:p-10">
                                <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-terra">{active.course}</p>
                                <div className="mt-2 flex flex-wrap items-baseline gap-x-4">
                                    <h3 className="font-display text-3xl sm:text-4xl font-medium text-bark">{active.name}</h3>
                                    <span className="font-odia text-lg text-terra/85">{active.odia}</span>
                                </div>
                                <p className="mt-4 text-base leading-relaxed text-inkbody">{active.desc}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {active.tags.map((t) => {
                                        const Icon = TAG_ICON[t] || Sparkles;
                                        return (
                                            <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-sage/50 border border-olive/15 px-3.5 py-1.5 text-xs font-medium text-olive">
                                                <Icon size={13} /> {t}
                                            </span>
                                        );
                                    })}
                                </div>
                                <div className="mt-6 rounded-2xl bg-white border border-gold/25 p-5">
                                    <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">Sommelier's Pairing</p>
                                    <p className="mt-2 text-sm leading-relaxed text-inkbody">{active.pairing}</p>
                                </div>
                                <div className="mt-8 flex items-center justify-between">
                                    <span className="font-display text-3xl text-terra">{active.price}</span>
                                    <button
                                        data-testid="menu-modal-reserve-btn"
                                        onClick={() => { close(); setTimeout(() => scrollToHash("#reservation"), 60); }}
                                        className="rounded-full bg-terra text-ivory text-sm font-semibold px-6 py-3 hover:bg-bark transition-colors"
                                    >
                                        Reserve This Experience
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
