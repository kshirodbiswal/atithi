import { useState } from "react";
import { toast } from "sonner";
import { Phone, MessageCircle, Mail, Clock, MapPin, CalendarHeart, Sparkles } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const SLOTS = ["12:30 PM", "01:30 PM", "07:00 PM", "08:30 PM", "10:00 PM"];

export default function Reservation() {
    const today = new Date().toISOString().split("T")[0];
    const [date, setDate] = useState("");
    const [time, setTime] = useState("07:00 PM");
    const [guests, setGuests] = useState("2");

    const request = (e) => {
        e.preventDefault();
        if (!date) {
            toast.error("Please choose a date for your visit.");
            return;
        }
        toast.success("Demo noted — our concierge will confirm your table by call or WhatsApp.", {
            description: `Party of ${guests} · ${time} · ${date}`,
        });
    };

    return (
        <section id="reservation" className="py-24 sm:py-32 bg-stone2/60 border-y border-gold/15">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <div className="lg:col-span-6">
                        <Reveal>
                            <Eyebrow>Reserve · ଆରକ୍ଷଣ</Eyebrow>
                            <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl leading-[1.12] text-bark">
                                A seat is held, <em className="italic text-terra">the lamp is lit</em>.
                            </h2>
                            <p className="mt-6 text-base sm:text-lg leading-relaxed text-inkbody max-w-xl">
                                Choose your evening and our concierge will confirm by call or
                                WhatsApp. For the Chef's Degustation, smart-elegant attire is
                                requested; the tasting journey welcomes guests aged 10 and above.
                            </p>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <form onSubmit={request} className="mt-10 grid sm:grid-cols-3 gap-4" data-testid="reservation-form">
                                <label className="block">
                                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-inkbody">Date</span>
                                    <input
                                        type="date"
                                        min={today}
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        data-testid="reservation-date-picker"
                                        className="mt-2 w-full rounded-2xl bg-white border border-bark/10 px-4 py-3 text-sm text-bark focus:outline-none focus:border-terra focus:ring-2 focus:ring-terra/20 transition"
                                    />
                                </label>
                                <label className="block">
                                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-inkbody">Seating</span>
                                    <select
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                        data-testid="reservation-time-select"
                                        className="mt-2 w-full rounded-2xl bg-white border border-bark/10 px-4 py-3 text-sm text-bark focus:outline-none focus:border-terra focus:ring-2 focus:ring-terra/20 transition"
                                    >
                                        {SLOTS.map((s) => <option key={s}>{s}</option>)}
                                    </select>
                                </label>
                                <label className="block">
                                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-inkbody">Guests</span>
                                    <select
                                        value={guests}
                                        onChange={(e) => setGuests(e.target.value)}
                                        data-testid="reservation-guests-select"
                                        className="mt-2 w-full rounded-2xl bg-white border border-bark/10 px-4 py-3 text-sm text-bark focus:outline-none focus:border-terra focus:ring-2 focus:ring-terra/20 transition"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
                                    </select>
                                </label>
                                <button
                                    type="submit"
                                    data-testid="reservation-submit-btn"
                                    className="sm:col-span-3 mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-terra text-ivory text-sm font-semibold px-7 py-4 hover:bg-bark transition-colors duration-300 shadow-[0_12px_30px_rgba(140,59,26,0.25)]"
                                >
                                    <CalendarHeart size={17} /> Request This Table
                                </button>
                            </form>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-6">
                        <Reveal delay={0.1}>
                            <div className="rounded-[30px] bg-olive text-ivory p-8 sm:p-10 shadow-[0_30px_70px_rgba(45,62,47,0.35)]">
                                <div className="flex items-center gap-2.5">
                                    <Sparkles size={16} className="text-gold" />
                                    <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">
                                        VIP Direct Concierge
                                    </p>
                                </div>
                                <h3 className="mt-4 font-display font-light text-3xl sm:text-4xl leading-snug">
                                    Prefer a human touch? Call us directly.
                                </h3>
                                <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                                    <a
                                        href="tel:+919820155220"
                                        data-testid="direct-call-reserve-btn"
                                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-ivory text-bark text-sm font-semibold px-6 py-3.5 hover:bg-gold hover:text-bark transition-colors duration-300"
                                    >
                                        <Phone size={16} /> +91 98201 55220
                                    </a>
                                    <a
                                        href="https://wa.me/919820155220"
                                        target="_blank"
                                        rel="noreferrer"
                                        data-testid="whatsapp-reserve-btn"
                                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 text-ivory text-sm font-semibold px-6 py-3.5 hover:border-gold hover:text-gold transition-colors duration-300"
                                    >
                                        <MessageCircle size={16} /> WhatsApp Concierge
                                    </a>
                                </div>
                                <div className="mt-9 grid sm:grid-cols-2 gap-6 border-t border-ivory/15 pt-8 text-sm leading-relaxed text-ivory/85">
                                    <p className="flex gap-3"><Clock size={17} className="text-gold shrink-0" /> Lunch 12:30–3:30 PM · Dinner 7–11:30 PM, Tue–Sun</p>
                                    <p className="flex gap-3"><MapPin size={17} className="text-gold shrink-0" /> Pavilion 7, Kalinga Heritage Enclave, Forest Park Rd, Bhubaneswar</p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>

                <div id="contact" className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[
                        { icon: Phone, label: "Call", value: "+91 (0674) 298-5522", href: "tel:+9106742985522", id: "contact-phone-link" },
                        { icon: Mail, label: "Concierge Email", value: "concierge@restro-dining.com", href: "mailto:concierge@restro-dining.com", id: "contact-email-link" },
                        { icon: MapPin, label: "Sanctuary", value: "Forest Park Road, Bhubaneswar · Bandra West, Mumbai", href: null },
                        { icon: Clock, label: "Hours of Seating", value: "Tue–Sun · Lunch 12:30 PM · Dinner 7:00 PM", href: null },
                    ].map((c) => (
                        <Reveal key={c.label} className="h-full">
                            <div className="h-full rounded-[20px] bg-white border border-bark/5 p-6 shadow-[0_14px_35px_rgba(30,26,23,0.06)]">
                                <c.icon size={19} className="text-terra" />
                                <p className="mt-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-inkbody/70">{c.label}</p>
                                {c.href ? (
                                    <a href={c.href} data-testid={c.id} className="mt-1.5 block text-sm font-semibold text-bark hover:text-terra transition-colors">
                                        {c.value}
                                    </a>
                                ) : (
                                    <p className="mt-1.5 text-sm font-semibold text-bark">{c.value}</p>
                                )}
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
