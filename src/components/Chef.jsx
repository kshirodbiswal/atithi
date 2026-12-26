import { Quote } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const CHEF_IMG =
    "https://images.pexels.com/photos/36430031/pexels-photo-36430031.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1000";

export default function Chef() {
    return (
        <section id="chef" className="py-24 sm:py-32">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="relative rounded-[36px] bg-olive text-ivory overflow-hidden">
                    <span
                        aria-hidden
                        className="pointer-events-none select-none absolute -right-6 -bottom-14 font-odia text-[22rem] leading-none text-ivory/[0.05]"
                    >
                        ଆ
                    </span>
                    <div className="grid lg:grid-cols-12 gap-0 items-stretch relative">
                        <div className="lg:col-span-5 min-h-[380px]">
                            <img
                                src={CHEF_IMG}
                                alt="Chef at the fire in the Atithi kitchen"
                                className="h-full w-full object-cover"
                                data-testid="chef-portrait-image"
                            />
                        </div>
                        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
                            <Reveal>
                                <Eyebrow className="text-gold">The Alchemist · ଭୋଜନ ଶିଳ୍ପୀ</Eyebrow>
                                <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl leading-[1.12]">
                                    Chef Debashis Mohapatra
                                </h2>
                                <p className="mt-3 text-sm tracking-wide text-ivory/70">
                                    Former Head Chef, Oberoi Rajvilas · Bocuse d'Or India Finalist
                                </p>
                            </Reveal>
                            <Reveal delay={0.15}>
                                <div className="mt-8 flex gap-4">
                                    <Quote size={30} className="text-gold shrink-0" />
                                    <p className="font-display italic text-xl sm:text-2xl leading-relaxed text-ivory/90">
                                        In ancient Odia homes, no one asked "Who are you?" before
                                        serving food — only "Have you eaten?". At Atithi, we translate
                                        that sacred grace into modern culinary architecture.
                                    </p>
                                </div>
                            </Reveal>
                            <Reveal delay={0.3}>
                                <div className="mt-10 flex items-center gap-4">
                                    <span className="h-px w-14 bg-gold/60" />
                                    <span className="font-display italic text-2xl text-gold">Debashis</span>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
