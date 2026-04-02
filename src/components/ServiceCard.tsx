import type { Service } from "@/data/services"

type Props = {
    service: Service
}

export default function ServiceCard({ service }: Props) {
    return (
        <div className="bg-eggshell p-10 flex flex-col gap-4 hover:bg-cream transition-colors duration-300 group">
            <span className="font-display text-5xl font-light text-tan group-hover:text-warm-brown transition-colors duration-300">
                {service.number}
            </span>
            <h3 className="font-display text-2xl font-light text-darkest">
                {service.title}
            </h3>
            <p className="text-[11px] tracking-widest leading-[1.9] text-darkest/55">
                {service.description}
            </p>

        </div>
    )
}