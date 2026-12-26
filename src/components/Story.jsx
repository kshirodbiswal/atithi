import { Reveal, Eyebrow } from "./Reveal";

const STORY_IMG =
    "https://images.pexels.com/photos/40530220/pexels-photo-40530220.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1000";
const DETAIL_IMG =
    "https://images.unsplash.com/photo-1552960226-639240203497?crop=entropy&cs=srgb&fm=jpg&q=85";

const METRICS = [
    { n: "56", l: "Chhappan Bhog sacred influences" },
    { n: "18", l: "Coastal spices hand-ground daily" },
    { n: "100%", l: "Heirloom grains & cold-pressed ghee" },
];

export default function Story() {
    return (
        <section id="story" className="relative py-24 sm:py-32 lg:py-36 overflow-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
                <div className="lg:col-span-6 relative">
                    <Reveal>
                        <div className="relative w-[88%] sm:w-[80%] rounded-[28px] overflow-hidden aspect-[4/5] shadow-[0_30px_70px_rgba(30,26,23,0.16)]">
                            <img
                                src={STORY_IMG}
                                alt="An elegant Atithi table setting"
                                className="h-full w-full object-cover"
                                data-testid="story-main-image"
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={0.2} className="absolute right-0 bottom-[6%] w-[46%] sm:w-[42%]">
                        <div className="rounded-[22px] overflow-hidden border-[6px] border-ivory shadow-[0_24px_50px_rgba(30,26,23,0.2)] aspect-[4/3]">
                            <img
                                src={DETAIL_IMG}
                                alt="Lamps glowing in the Atithi dining room"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={0.3} className="absolute -top-5 right-4 sm:right-10">
                        <div className="rounded-full bg-olive text-ivory/95 px-5 py-2.5 font-deva text-sm tracking-wider shadow-lg animate-float-y">
                            अतिथि देवो भव
                        </div>
                    </Reveal>
                </div>

                <div className="lg:col-span-6">
                    <Reveal>
                        <Eyebrow>Our Story · ଆମ କାହାଣୀ</Eyebrow>
                        <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl leading-[1.12] text-bark">
                            From temple rituals, a{" "}
                            <em className="italic text-terra">modern reverence</em>.
                        </h2>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <p className="mt-7 text-base sm:text-lg leading-relaxed text-inkbody">
                            In Odia homes, a guest was never asked who they were — only whether
                            they had eaten. Atithi carries that philosophy into a fine-dining
                            sanctuary: the temple feast traditions of coastal Odisha, reimagined
                            with contemporary technique and quiet luxury.
                        </p>
                        <p className="mt-5 text-base sm:text-lg leading-relaxed text-inkbody">
                            Every plate begins with heirloom grain, cold-pressed ghee and spices
                            stone-ground each dawn — the same devotion once offered to the gods,
                            now offered to you.
                        </p>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gold/25 pt-9">
                            {METRICS.map((m) => (
                                <div key={m.l}>
                                    <p className="font-display text-4xl sm:text-5xl text-terra">{m.n}</p>
                                    <p className="mt-2 text-[11px] sm:text-xs leading-relaxed tracking-wide uppercase text-inkbody/80">
                                        {m.l}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
