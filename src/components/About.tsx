import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";

const sides = [
    {
        index: "01",
        title: "Engineer",
        body: "Fast, accessible frontends in React, TypeScript and Next.js: component systems, clean state and pixel-faithful builds.",
        points: ["React & Next.js", "TypeScript", "Design systems", "APIs & integrations"],
        href: "#work",
        cta: "See web projects",
    },
    {
        index: "02",
        title: "Designer",
        body: "Interfaces, landing pages and brand moments, designed with the build in mind so nothing gets lost in handoff.",
        points: ["UI/UX", "Web design", "Prototyping", "Visual identity"],
        href: "#design",
        cta: "See design work",
    },
];

const About = () => (
    <section id="about" className="container py-24 md:py-32">
        <SectionHeading
            index="01"
            label="About"
            title="Two crafts,"
            accent="one person."
            aside="I didn't wait for perfect conditions. I learned, built and shipped. Now I help teams and brands bring ideas to life, from the first sketch to the deployed site."
        />

        <div className="grid gap-4 pt-12 md:grid-cols-2 md:pt-16">
            {sides.map((side, i) => (
                <Reveal key={side.title} delay={i * 120}>
                    <a
                        href={side.href}
                        className="group flex flex-col justify-between h-full p-8 transition-colors duration-500 border rounded-3xl hairline md:p-10 hover:border-orange/60 hover:bg-orange/[0.04] min-h-[22rem]">
                        <div className="flex items-start justify-between">
                            <span className="font-mono text-xs text-orange">{side.index}</span>
                            <ArrowUpRight className="w-5 h-5 transition-transform duration-500 text-muted-foreground group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange" />
                        </div>
                        <div>
                            <h3 className="text-5xl font-medium tracking-tight font-display md:text-6xl">{side.title}</h3>
                            <p className="max-w-md mt-4 leading-relaxed text-muted-foreground">{side.body}</p>
                            <ul className="flex flex-wrap gap-2 mt-6">
                                {side.points.map((p) => (
                                    <li key={p} className="rounded-full border hairline px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-foreground/70">
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-8 text-sm font-medium link-underline w-fit">{side.cta}</p>
                        </div>
                    </a>
                </Reveal>
            ))}
        </div>
    </section>
);

export default About;
