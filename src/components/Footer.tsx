import Link from "next/link"

export default function Footer() {
    return (
        <footer className="bg-darkest px-14 py-16">
            <div className="mb-16 flex flex-col gap-12 md:flex-row md:justify-between">
                <div className="flex max-w-xs flex-col gap-4">
                    <p className="font-display text-2xl font-light uppercase tracking-[0.22em] text-parchment">
                        Lumi<em className="not-italic text-warm-brown">è</em>re
                        <span className="ml-2 text-sm tracking-[0.1em] text-tan/50">Hair</span>
                    </p>
                    <p className="text-[11px] leading-[1.9] tracking-[0.1em] text-parchment/40">
                        Precision cuts, bespoke colour, and rituals of care — crafted for those who value artistry above all.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-warm-brown">Navigate</p>
                    <ul className="flex list-none flex-col gap-3">
                        {["Services", "Work", "About", "Contact"].map((item) => (
                            <li key={item}>
                                <Link
                                    href={`#${item.toLowerCase()}`}
                                    className="text-[11px] uppercase tracking-[0.18em] text-parchment/40 transition-colors duration-200 hover:text-warm-brown"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-4">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-warm-brown">Find Us</p>
                    <div className="flex flex-col gap-3">
                        <p className="text-[11px] tracking-[0.1em] text-parchment/40">
                            128 Hazelton Avenue, Toronto, ON
                        </p>
                        <a
                            href="mailto:hello@lumierehair.com"
                            className="text-[11px] tracking-[0.1em] text-parchment/40 transition-colors duration-200 hover:text-warm-brown"
                        >
                            hello@lumierehair.com
                        </a>
                        <a
                            href="tel:+14165550192"
                            className="text-[11px] tracking-[0.1em] text-parchment/40 transition-colors duration-200 hover:text-warm-brown"
                        >
                            +1 (416) 555-0192
                        </a>
                    </div>
                </div>

                <div className="flex flex-col justify-start gap-4">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-warm-brown">Ready?</p>
                    <Link
                        href="#contact"
                        className="bg-warm-brown px-8 py-4 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-cream transition-colors duration-200 hover:bg-deep-brown"
                    >
                        Book Now
                    </Link>
                </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-parchment/10 pt-8 md:flex-row">
                <p className="text-[9px] uppercase tracking-[0.18em] text-parchment/25">
                    © {new Date().getFullYear()} Lumière Hair. All rights reserved.
                </p>
                <p className="text-[9px] uppercase tracking-[0.18em] text-parchment/25">
                    Toronto, Ontario
                </p>
            </div>
        </footer>
    )
}
