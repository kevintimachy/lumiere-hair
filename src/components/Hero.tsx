import Image from "next/image";

export default function Hero() {
  const stats = [
    { num: "12+", label: "Years of craft" },
    { num: "4", label: "Expert stylists" },
    { num: "500+", label: "Happy clients" },
    { num: "100%", label: "Bespoke service" },
  ];

  return (
    <section className="flex flex-col flex-1">
      <div className="flex flex-col md:grid md:grid-cols-2 flex-1">
        <div className="flex flex-col justify-center px-14 py-20 gap-8">
          <p className="text-[9px] tracking-[0.32em] uppercase text-warm-brown">
            Est. 2024 · Toronto
          </p>
          <h1 className="font-display text-7xl font-light leading-[1.05] text-darkest">
            Where light
            <br />
            <em className="text-warm-brown">meets</em>
            <br />
            the strand.
          </h1>
          <p className="text-[12px] tracking-[0.12em] leading-[1.9] text-darkest/60 max-w-xs">
            Precision cuts, bespoke colour, and rituals of care — crafted for those who value artistry above all.
          </p>
          <div className="flex items-center gap-8 mt-2">
            <a
              href="#contact"
              className="text-[10px] tracking-[0.22em] uppercase bg-warm-brown text-cream px-9 py-4 hover:bg-deep-brown transition-colors duration-200 font-medium"
            >
              Book a Consultation
            </a>
            <a
              href="#work"
              className="text-[10px] tracking-[0.22em] uppercase text-warm-brown underline underline-offset-4 hover:text-deep-brown transition-colors duration-200"
            >
              View Our Work →
            </a>
          </div>
        </div>

        <div className="relative hidden md:flex min-h-[500px]">
          <div className="absolute top-10 right-10 w-10 h-10 border-t border-r border-tan/40 z-10" />
          <div className="absolute bottom-10 left-10 w-10 h-10 border-b border-l border-tan/40 z-10" />
          <Image
            src="/hero.jpg"
            alt="Lumière Hair salon"
            fill
            sizes="(min-width: 768px) 50vw, 0px"
            className="object-cover"
            priority
          />
        </div>
      </div >

      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-tan/20">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col gap-1 px-8 py-6 border-r border-tan/20 last:border-r-0"
          >
            <span className="font-display text-4xl font-light text-warm-brown leading-none">
              {stat.num}
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-darkest/50">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section >
  );
}
