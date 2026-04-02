import { contact } from "@/data/contact"

export default function Contact() {
    return (
        <section id="contact" className="bg-cream px-14 py-24">
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
                <div className="flex flex-col gap-8">
                    <p className="text-[9px] uppercase tracking-[0.32em] text-warm-brown">
                        {contact.eyebrow}
                    </p>

                    <h2 className="font-display text-6xl font-light leading-tight text-darkest">
                        {contact.heading}
                        <br />
                        <em className="text-warm-brown">{contact.headingEm}</em>
                    </h2>

                    <p className="max-w-sm text-[12px] leading-[1.9] tracking-[0.1em] text-darkest/60">
                        {contact.subheading}
                    </p>

                    <div className="flex flex-col gap-4 border-t border-tan/30 pt-8">
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                                Email
                            </span>
                            <a
                                href={`mailto:${contact.email}`}
                                className="text-[12px] tracking-[0.1em] text-darkest/70 transition-colors duration-200 hover:text-warm-brown"
                            >
                                {contact.email}
                            </a>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                                Phone
                            </span>
                            <a
                                href={`tel:${contact.phone}`}
                                className="text-[12px] tracking-[0.1em] text-darkest/70 transition-colors duration-200 hover:text-warm-brown"
                            >
                                {contact.phone}
                            </a>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                                Address
                            </span>
                            <p className="text-[12px] tracking-[0.1em] text-darkest/70">
                                {contact.address}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-tan/30 pt-8">
                        <span className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                            Hours
                        </span>
                        {contact.hours.map((hour) => (
                            <div
                                key={hour.day}
                                className="flex items-center justify-between border-b border-tan/20 pb-2 last:border-none"
                            >
                                <span className="text-[11px] tracking-[0.1em] text-darkest/60">
                                    {hour.day}
                                </span>
                                <span className="text-[11px] tracking-[0.1em] text-darkest">
                                    {hour.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col justify-center gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Isabelle Laurent"
                            className="border border-tan/40 bg-cream px-4 py-3 text-[12px] tracking-[0.1em] text-darkest placeholder:text-darkest/30 transition-colors duration-200 focus:border-warm-brown focus:outline-none"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="hello@example.com"
                            className="border border-tan/40 bg-cream px-4 py-3 text-[12px] tracking-[0.1em] text-darkest placeholder:text-darkest/30 transition-colors duration-200 focus:border-warm-brown focus:outline-none"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                            Service
                        </label>
                        <select className="border border-tan/40 bg-cream px-4 py-3 text-[12px] tracking-[0.1em] text-darkest transition-colors duration-200 focus:border-warm-brown focus:outline-none">
                            <option value="">Select a service</option>
                            <option>Haircut & Styling</option>
                            <option>Colour & Highlights</option>
                            <option>Balayage</option>
                            <option>Keratin Treatment</option>
                            <option>Bridal Hair</option>
                            <option>Hair Extensions</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-[0.22em] text-warm-brown">
                            Message
                        </label>
                        <textarea
                            rows={4}
                            placeholder="Tell us a little about what you're looking for..."
                            className="resize-none border border-tan/40 bg-cream px-4 py-3 text-[12px] tracking-[0.1em] text-darkest placeholder:text-darkest/30 transition-colors duration-200 focus:border-warm-brown focus:outline-none"
                        />
                    </div>

                    <button className="mt-2 bg-warm-brown px-8 py-4 text-[10px] font-medium uppercase tracking-[0.22em] text-cream transition-colors duration-200 hover:bg-deep-brown">
                        Send Message
                    </button>
                </div>
            </div>
        </section>
    )
}
