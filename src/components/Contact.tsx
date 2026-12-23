import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import ContactDialog from "./contact_me_dialog";
import Reveal from "./reveal";
import { site } from "@/site";

const Contact = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            toast.success("Email copied");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${site.email}`;
        }
    };

    return (
        <section id="contact" className="container py-24 md:py-32">
            <Reveal>
                <p className="eyebrow">
                    <span className="text-orange">05</span>
                    <span className="w-8 h-px bg-foreground/20" />
                    Contact
                </p>
            </Reveal>

            <Reveal delay={100}>
                <h2
                    className="mt-8 font-medium font-display tracking-[-0.045em]"
                    style={{ fontSize: "clamp(3rem, 9vw, 8.5rem)", lineHeight: 0.9 }}>
                    Have an idea?
                    <br />
                    <span className="serif-accent text-orange">Let&apos;s make it real.</span>
                </h2>
            </Reveal>

            <div className="grid gap-10 pt-12 mt-16 border-t hairline lg:grid-cols-12">
                <Reveal className="lg:col-span-7">
                    <p className="eyebrow">Email</p>
                    <button
                        type="button"
                        onClick={copyEmail}
                        className="flex items-center gap-4 mt-4 text-2xl tracking-tight text-left break-all group font-display sm:text-4xl">
                        <span className="link-underline">{site.email}</span>
                        <span className="grid w-10 h-10 transition-colors border rounded-full shrink-0 place-items-center hairline group-hover:bg-orange group-hover:border-orange group-hover:text-white">
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </span>
                    </button>
                    <div className="flex flex-wrap gap-3 mt-10">
                        <button type="button" onClick={() => setIsOpen(true)} className="pill-primary">
                            Send a message
                        </button>
                        <a href={site.resume} target="_blank" rel="noreferrer" className="pill-ghost">
                            Download CV <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </Reveal>

                <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
                    <p className="eyebrow">Elsewhere</p>
                    <ul className="mt-4">
                        {site.socials.map((s) => (
                            <li key={s.label} className="border-b hairline">
                                <a href={s.href} target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 text-lg group">
                                    {s.label}
                                    <ArrowUpRight className="w-4 h-4 transition-transform duration-500 text-muted-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>

            <ContactDialog isOpen={isOpen} setIsOpen={setIsOpen} />
        </section>
    );
};
export default Contact;
