import { services } from "@/data/services"
import ServiceCard from "@/components/ServiceCard"

export default function Services() {
    return (
        <section id="services" className="bg-eggshell px-14 py-24">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 border-b border-tan/30 pb-10">
                <div className="flex flex-col gap-4">
                    <p className="text-[9px] tracking-[0.32em] uppercase text-warm-brown">
                        What we offer
                    </p>
                    <h2 className="font-display text-6xl font-light leading-tight text-darkest">
                        Our <em className="text-warm-brown">Services</em>
                    </h2>
                </div>
                <p className="text-[12px] tracking-widest leading-[1.9] text-darkest/60 max-w-sm">
                    Every service is a bespoke experience — designed around you, delivered with care.
                </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-tan/20">
                {services.map((service) => (
                    <ServiceCard key={service.number} service={service} />
                ))}
            </div>

        </section>
    )
}