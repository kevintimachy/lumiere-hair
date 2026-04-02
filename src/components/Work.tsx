import Image from "next/image"
import { workItems } from "@/data/work"

export default function Work() {
    return (
        <section id="work" className="bg-eggshell px-14 py-24">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 border-b border-tan/30 pb-10">
                <div className="flex flex-col gap-4">
                    <p className="text-[9px] tracking-[0.32em] uppercase text-warm-brown">
                        Our portfolio
                    </p>
                    <h2 className="font-display text-6xl font-light leading-tight text-darkest">
                        Our <em className="text-warm-brown">Work</em>
                    </h2>
                </div>
                <p className="text-[12px] tracking-[0.1em] leading-[1.9] text-darkest/60 max-w-sm">
                    A curated selection of transformations — each one a story of artistry and care.
                </p>
            </div>

            {/* Masonry Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                {workItems.map((item, i) => (
                    <div
                        key={item.id}
                        className="relative w-full break-inside-avoid overflow-hidden group"
                        style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/5" : "1/1" }}
                    >
                        <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-darkest/0 group-hover:bg-darkest/30 transition-colors duration-300 flex items-end p-6">
                            <span className="text-[9px] tracking-[0.22em] uppercase text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {item.category}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    )
}