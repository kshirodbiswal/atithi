import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export const MaskedLines = ({ lines, className = "", lineClass = "", delay = 0 }) => (
    <span className={className}>
        {lines.map((l, i) => (
            <span key={i} className="mask-line">
                <motion.span
                    className={`block ${lineClass}`}
                    initial={{ y: "112%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.15, ease: EASE, delay: delay + i * 0.13 }}
                >
                    {l}
                </motion.span>
            </span>
        ))}
    </span>
);

export const Reveal = ({ children, delay = 0, y = 30, className = "" }) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
    >
        {children}
    </motion.div>
);

export const Eyebrow = ({ children, className = "" }) => (
    <p className={`text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-terra ${className}`}>
        {children}
    </p>
);
