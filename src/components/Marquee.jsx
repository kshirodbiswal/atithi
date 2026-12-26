import Marquee from "react-fast-marquee";

const ITEMS = [
    "ଆତିଥି ଦେବୋ ଭବ",
    "ATITHI DEVO BHAVA",
    "MAHODADHI LOBSTER RASAM",
    "CHILIKA TIGER PRAWN KASUNDI",
    "TEMPLE HEIRLOOM GRAINS",
    "CHEF'S DEGUSTATION",
    "SACRED SWEETS & KOKUM INFUSIONS",
];

export default function Ribbon() {
    return (
        <div
            data-testid="editorial-marquee"
            className="border-y border-gold/25 bg-stone2/80 py-4 sm:py-5 my-2"
        >
            <Marquee speed={45} gradient={false} pauseOnHover loop={0}>
                {ITEMS.map((item, i) => (
                    <span
                        key={i}
                        className="flex items-center font-display text-sm sm:text-base tracking-[0.22em] text-olive"
                    >
                        <span className="px-7 whitespace-nowrap">{item}</span>
                        <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold" />
                    </span>
                ))}
            </Marquee>
        </div>
    );
}
