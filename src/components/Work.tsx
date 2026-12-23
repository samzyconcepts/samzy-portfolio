import { ArrowUpRight } from "lucide-react";
import projects from "../projectsData";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";

const host = (url: string) => {
    try {
        return new URL(url).host.replace(/^www\./, "");
    } catch {
        return url;
    }
};

const Work = () => (
    <section id="work" className="container py-24 md:py-32">
        <SectionHeading
            index="02"
            label="Selected web work"
            title="Things I've built,"
            accent="and shipped."
            aside="Production sites and apps, from fintech marketing pages to learning platforms. Each one links to the live build."
        />

        <div className="grid gap-x-6 gap-y-16 pt-12 md:grid-cols-2 md:pt-16">
            {projects.map((project, i) => (
                <Reveal key={project.name} delay={(i % 2) * 120}>
                    <a href={project.link} target="_blank" rel="noreferrer" className="block group">
                        {/* Browser window */}
                        <div className="overflow-hidden transition-all duration-700 border rounded-2xl hairline bg-background group-hover:border-orange/50 group-hover:-translate-y-1">
                            <div className="flex items-center gap-3 px-4 border-b h-9 hairline">
                                <span className="flex gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-foreground/15 group-hover:bg-orange transition-colors" />
                                </span>
                                <span className="flex-1 truncate font-mono text-[10px] text-muted-foreground text-center">{host(project.link)}</span>
                                <span className="w-10" />
                            </div>
                            <div className="aspect-[16/10] overflow-hidden bg-muted">
                                <img
                                    src={project.image}
                                    alt={`${project.name} screenshot`}
                                    loading="lazy"
                                    className="object-cover object-top w-full h-full transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.03]"
                                />
                            </div>
                        </div>

                        {/* Meta */}
                        <div className="flex items-start justify-between gap-6 mt-6">
                            <div>
                                <div className="flex items-center gap-3 eyebrow">
                                    <span className="text-orange">{String(i + 1).padStart(2, "0")}</span>
                                    <span>{project.category}</span>
                                </div>
                                <h3 className="mt-3 text-3xl font-medium tracking-tight font-display md:text-4xl">{project.name}</h3>
                                <p className="max-w-md mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
                                {project.tags && project.tags.length > 0 && (
                                    <ul className="flex flex-wrap gap-2 mt-4">
                                        {project.tags.map((t) => (
                                            <li key={t} className="font-mono text-[11px] text-foreground/60">
                                                #{t}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div className="flex flex-col items-end gap-4 shrink-0">
                                {project.status && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full border hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider">
                                        <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                                        {project.status}
                                    </span>
                                )}
                                <span className="grid w-10 h-10 transition-all duration-500 border rounded-full place-items-center hairline group-hover:bg-orange group-hover:border-orange group-hover:text-white">
                                    <ArrowUpRight className="w-4 h-4" />
                                </span>
                            </div>
                        </div>
                    </a>
                </Reveal>
            ))}
        </div>
    </section>
);

export default Work;
