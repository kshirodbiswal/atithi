import { Reveal, Eyebrow } from "./Reveal";

const GALLERY = [
    { title: "The Amber Sanctuary", tag: "Grand Dining Hall", cls: "col-span-2 row-span-2",
      img: "https://images.unsplash.com/photo-1774989423979-6a7bf5add3f0?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { title: "The Conservatory", tag: "Private Dining", cls: "col-span-2",
      img: "https://images.pexels.com/photos/34707253/pexels-photo-34707253.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
    { title: "Marble Table for Two", tag: "Table Art", cls: "",
      img: "https://images.unsplash.com/photo-1602232037779-30b01ac3c457?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { title: "The Plating Table", tag: "Culinary Craft", cls: "",
      img: "https://images.unsplash.com/photo-1621494268492-d01b98eba7e4?crop=entropy&cs=srgb&fm=jpg&q=85" },
    { title: "Saffron Evening", tag: "Ambience", cls: "col-span-2",
      img: "https://images.pexels.com/photos/156650/pexels-photo-156650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
    { title: "The Botanical Hall", tag: "Architecture", cls: "col-span-2",
      img: "https://images.unsplash.com/photo-1667388969250-1c7220bf3f37?crop=entropy&cs=srgb&fm=jpg&q=85" },
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 sm:py-32 bg-stone2/60 border-y border-gold/15">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <Reveal>
                        <Eyebrow>The Sanctuary · ପରିସର</Eyebrow>
                        <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl leading-[1.12] text-bark">
                            An architectural <em className="italic text-terra">act of welcome</em>.
                        </h2>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <p className="max-w-sm text-sm sm:text-base leading-relaxed text-inkbody">
                            Warm brass light, veined marble and botanical calm — every corner
                            composed to honour the guest.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] lg:auto-rows-[220px] gap-4 sm:gap-5">
                    {GALLERY.map((g, i) => (
                        <Reveal key={g.title} delay={i * 0.06} className={`${g.cls} h-full`}>
                            <div
                                data-testid={`gallery-item-${i + 1}`}
                                className="group relative h-full w-full overflow-hidden rounded-[20px] border border-bark/5"
                            >
                                <img
                                    src={g.img}
                                    alt={g.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-bark/70 via-bark/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute bottom-4 left-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <p className="text-[10px] tracking-[0.25em] uppercase text-gold">{g.tag}</p>
                                    <p className="font-display text-xl text-ivory">{g.title}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
