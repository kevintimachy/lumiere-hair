"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <>
            <nav className="w-full border-b border-tan/30 px-14 py-7 flex items-center justify-between relative z-50">

                {/* Logo */}
                <Link href="/" className="font-display text-xl font-light tracking-[0.22em] uppercase text-deep-brown">
                    Lumi<em className="not-italic text-warm-brown">è</em>re
                    <span className="ml-2 text-sm tracking-[0.1em] text-tan">Hair</span>
                </Link>

                {/* Desktop Nav Links */}
                <ul className="hidden md:flex items-center gap-10 list-none">
                    {["Services", "About", "Work", "Contact"].map((item) => (
                        <li key={item}>
                            <Link
                                href={`#${item.toLowerCase()}`}
                                className="text-[10px] tracking-[0.24em] uppercase text-darkest/50 hover:text-warm-brown transition-colors duration-200"
                            >
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <Link
                    href="#contact"
                    className="hidden md:block text-[10px] tracking-[0.22em] uppercase bg-warm-brown text-cream px-6 py-3 hover:bg-deep-brown transition-colors duration-200 font-medium"
                >
                    Book Now
                </Link>

                {/* Hamburger Button */}
                <button
                    className="md:hidden flex flex-col gap-1.5 cursor-pointer z-50"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    <span className={`w-6 h-px bg-darkest/60 transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
                    <span className={`w-4 h-px bg-darkest/60 transition-all duration-300 ${open ? "opacity-0 w-0" : ""}`} />
                    <span className={`w-6 h-px bg-darkest/60 transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                </button>

            </nav>

            {/* Overlay */}
            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 bg-darkest/30 z-40 transition-opacity duration-300 md:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-72 bg-cream z-50 flex flex-col px-10 py-12 gap-8 shadow-lg transition-transform duration-300 ease-in-out md:hidden ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* Close Button */}
                <button
                    onClick={() => setOpen(false)}
                    className="self-end text-darkest/40 hover:text-warm-brown transition-colors duration-200"
                    aria-label="Close menu"
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                </button>

                {/* Logo in drawer */}
                <p className="font-display text-2xl font-light tracking-[0.22em] uppercase text-deep-brown">
                    Lumi<em className="not-italic text-warm-brown">è</em>re
                </p>

                {/* Links */}
                <ul className="flex flex-col gap-6 list-none mt-4">
                    {["Services", "About", "Work", "Contact"].map((item) => (
                        <li key={item}>
                            <Link
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setOpen(false)}
                                className="text-[11px] tracking-[0.28em] uppercase text-darkest/50 hover:text-warm-brown transition-colors duration-200"
                            >
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <Link
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-auto text-[10px] tracking-[0.22em] uppercase bg-warm-brown text-cream px-6 py-4 hover:bg-deep-brown transition-colors duration-200 font-medium text-center"
                >
                    Book Now
                </Link>

            </div>
        </>
    )
}