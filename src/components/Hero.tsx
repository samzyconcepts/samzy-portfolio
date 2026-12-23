import profileImg from "../assets/profileImg.png";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import ContactDialog from "./contact_me_dialog";
import Reveal from "./reveal";
import { site } from "@/site";

const Hero = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header id="top" className="container relative flex flex-col justify-between min-h-[100svh] pt-28 pb-10">
            {/* Meta row */}
            <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b hairline">
                <span className="inline-flex items-center gap-2.5 rounded-full border hairline px-3 py-1.5 text-xs">
                    <span className="w-2 h-2 rounded-full pulse-dot bg-orange" />
                    Available for select projects
                </span>
                <span className="eyebrow">Portfolio — {new Date().getFullYear()}</span>
            </Reveal>

            <div className="grid items-end gap-10 py-12 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-8">
                    <Reveal delay={80}>
                        <p className="eyebrow">{site.roles.join(" & ")}</p>
                    </Reveal>
                    <Reveal delay={160}>
                        <h1
                            className="mt-6 font-medium font-display tracking-[-0.045em]"
                            style={{ fontSize: "clamp(3.25rem, 10vw, 9.5rem)", lineHeight: 0.88 }}>
                            Samson
                            <br />
                            Oderinwale<span className="text-orange">.</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={260}>
                        <p className="max-w-2xl mt-8 text-xl leading-snug md:text-2xl text-foreground/80">
                            I design interfaces <span className="serif-accent text-foreground">and</span> build them. From the first Figma frame to
                            production React, I make products that feel as good as they look.
                        </p>
                    </Reveal>
                    <Reveal delay={340} className="flex flex-wrap gap-3 mt-10">
                        <a href="#work" className="pill-primary">
                            View my work <ArrowDown className="w-4 h-4" />
                        </a>
                        <button type="button" onClick={() => setIsOpen(true)} className="pill-ghost">
                            Let&apos;s work together
                        </button>
                        <a href={site.resume} target="_blank" rel="noreferrer" className="pill-ghost">
                            Resume <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </Reveal>
                </div>

                <Reveal delay={200} className="lg:col-span-4">
                    <figure className="relative overflow-hidden border aspect-[4/5] rounded-3xl hairline bg-orange/90 max-w-sm lg:ml-auto">
                        <img src={profileImg} alt={site.name} className="absolute inset-x-0 bottom-0 object-cover object-top w-full h-full" />
                        <figcaption className="absolute flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white left-4 right-4 bottom-4">
                            <span>{site.handle}</span>
                            <span>{site.location}</span>
                        </figcaption>
                    </figure>
                </Reveal>
            </div>

            <Reveal delay={420} className="flex items-center justify-between pt-6 border-t hairline">
                <a href="#about" className="eyebrow hover:text-foreground">
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" /> Scroll to explore
                </a>
                <span className="hidden eyebrow sm:inline-flex">Web · UI/UX · Brand</span>
            </Reveal>

            <ContactDialog isOpen={isOpen} setIsOpen={setIsOpen} />
        </header>
    );
};
export default Hero;
