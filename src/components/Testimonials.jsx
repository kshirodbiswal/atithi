import { Reveal, Eyebrow } from "./Reveal";

const QUOTES = [
    {
        q: "Atithi strips Indian fine dining of cliché velvet curtains and replaces it with architectural purity, temple poetry and breathless flavour balance.",
        s: "Vogue Hospitality Review",
    },
    {
        q: "A monumental leap forward for Eastern Indian culinary heritage. The lobster rasam alone justifies international pilgrimage.",
        s: "The World's 50 Best · Taste Notes",
    },
    {
        q: "Stepping into Atithi feels like entering an enlightened coastal palace where you are revered as royalty.",
        s: "Condé Nast Traveller",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 sm:py-32">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="text-center">
                    <Reveal>
                        <Eyebrow>Critics' Whispers · ପ୍ରଶଂସାପତ୍ର</Eyebrow>
                        <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl text-bark">
                            Praise, <em className="italic text-terra">quietly earned</em>.
                        </h2>
                    </Reveal>
                </div>
                <div className="mt-14 grid md:grid-cols-3 gap-6">
                    {QUOTES.map((t, i) => (
                        <Reveal key={t.s} delay={i * 0.12} className="h-full">
                            <figure className="h-full flex flex-col rounded-[24px] bg-white border border-gold/25 p-8 shadow-[0_18px_45px_rgba(30,26,23,0.07)] hover:shadow-[0_26px_60px_rgba(30,26,23,0.12)] transition-shadow duration-500">
                                <span className="font-display text-6xl leading-none text-gold/60 select-none">"</span>
                                <blockquote className="mt-2 font-display italic text-lg sm:text-xl leading-relaxed text-bark flex-1">
                                    {t.q}
                                </blockquote>
                                <figcaption className="mt-6 border-t border-gold/20 pt-4 text-[11px] font-semibold tracking-[0.22em] uppercase text-terra">
                                    {t.s}
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
