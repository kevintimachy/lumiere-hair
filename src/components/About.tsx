import Image from "next/image"
import { about } from "@/data/about"

export default function About() {
    return (
        <section id="about" className="bg-cream px-14 py-24">

            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:items-stretch">


                {/* Left — Image */}
                <div className="relative min-h-[24rem] w-full self-stretch">
                    <Image
                        src="/about.jpg"
                        alt="Isabelle Laurent, founder of Lumière Hair"
                        fill
                        loading="eager"
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                    />
                    {/* Corner decorations */}
                    <div className="absolute top-6 left-6 w-10 h-10 border-t border-l border-tan/60 z-10" />
                    <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-tan/60 z-10" />
                </div>

                {/* Right — Content */}
                <div className="flex flex-col gap-8">

                    <p className="text-[9px] tracking-[0.32em] uppercase text-warm-brown">
                        {about.eyebrow}
                    </p>

                    <h2 className="font-display text-6xl font-light leading-tight text-darkest">
                        {about.heading}
                        <br />
                        <em className="text-warm-brown">{about.headingEm}</em>
                    </h2>

                    <p className="text-[12px] tracking-widest leading-[1.9] text-darkest/60 max-w-sm">
                        {about.bio}
                    </p>

                    {/* Quote */}
                    <blockquote className="border-l-2 border-warm-brown pl-6 flex flex-col gap-2">
                        <p className="font-display text-xl font-light italic text-darkest">
                            &quot;{about.quote}&quot;
                        </p>
                        <cite className="text-[9px] tracking-[0.2em] uppercase text-warm-brown not-italic">
                            — {about.author}
                        </cite>
                    </blockquote>

                    {/* Stats */}
                    <div className="grid grid-cols-3 border-t border-tan/30 pt-8 mt-2">
                        {about.stats.map((stat, i) => (
                            <div key={i} className="flex flex-col gap-1">
                                <span className="font-display text-3xl font-light text-warm-brown">
                                    {stat.num}
                                </span>
                                <span className="text-[9px] tracking-[0.18em] uppercase text-darkest/50">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

        </section>
    )
}
