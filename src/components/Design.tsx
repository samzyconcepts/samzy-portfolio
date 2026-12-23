import { useMemo, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import designWork, { type DesignWork } from "../designData";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { cn } from "@/lib/utils";

const DesignCard = ({ work, index, featured, onOpen }: { work: DesignWork; index: number; featured: boolean; onOpen: () => void }) => (
    <button type="button" onClick={onOpen} className="block w-full text-left group">
        <div
            className={cn(
                "relative overflow-hidden border rounded-3xl hairline transition-all duration-700 group-hover:border-orange/50",
                featured ? "aspect-[16/10] md:aspect-[21/10]" : "aspect-[4/3]"
            )}
            style={{ backgroundColor: work.tint ?? "hsl(var(--muted))" }}>
            <img
                src={work.cover}
                alt={`${work.title} design`}
                loading="lazy"
                className="absolute inset-0 object-cover object-top w-full h-full transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:opacity-100" />
            <span className="absolute grid w-12 h-12 text-white transition-all duration-500 scale-75 rounded-full opacity-0 right-5 bottom-5 place-items-center bg-orange group-hover:opacity-100 group-hover:scale-100">
                <Plus className="w-5 h-5" />
            </span>
        </div>
        <div className="flex items-baseline justify-between gap-4 mt-5">
            <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-orange">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-medium tracking-tight font-display md:text-3xl">{work.title}</h3>
            </div>
            <span className="eyebrow shrink-0">
                {work.discipline}
                {work.year && ` Â· ${work.year}`}
            </span>
        </div>
    </button>
);

const Design = () => {
    const disciplines = useMemo(() => ["All", ...Array.from(new Set(designWork.map((w) => w.discipline)))], []);
    const [filter, setFilter] = useState("All");
    const [active, setActive] = useState<DesignWork | null>(null);

    const visible = filter === "All" ? designWork : designWork.filter((w) => w.discipline === filter);

    return (
        <section id="design" className="py-24 border-y hairline bg-background/60 md:py-32">
            <div className="container">
                <SectionHeading
                    index="03"
                    label="Design portfolio"
                    title="Beyond the code,"
                    accent="the design work."
                    aside="Interfaces, landing pages and visual work, designed with the build in mind. Click any piece for details."
                />

                {disciplines.length > 2 && (
                    <Reveal className="flex flex-wrap gap-2 pt-10" role="tablist" aria-label="Filter design work">
                        {disciplines.map((d) => (
                            <button
                                key={d}
                                type="button"
                                role="tab"
                                aria-selected={filter === d}
                                onClick={() => setFilter(d)}
                                className={cn(
                                    "rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors",
                                    filter === d ? "border-orange bg-orange text-white" : "hairline text-foreground/70 hover:border-foreground/40"
                                )}>
                                {d}
                            </button>
                        ))}
                    </Reveal>
                )}

                <div className="grid gap-x-6 gap-y-14 pt-12 md:grid-cols-2">
                    {visible.map((work, i) => {
                        // First piece spans full width; also widen a lone trailing card so the grid never ends half-empty.
                        const featured = i === 0 || (i === visible.length - 1 && (visible.length - 1) % 2 === 1);
                        return (
                            <Reveal key={work.title} delay={(i % 2) * 120} className={featured ? "md:col-span-2" : undefined}>
                                <DesignCard work={work} index={i} featured={featured} onOpen={() => setActive(work)} />
                            </Reveal>
                        );
                    })}
                </div>
            </div>

            <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
                <DialogContent className="max-w-5xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto rounded-3xl gap-0">
                    {active && (
                        <>
                            <div className="grid gap-8 p-8 md:grid-cols-3 md:p-10">
                                <div className="md:col-span-2">
                                    <p className="eyebrow">{active.discipline}</p>
                                    <DialogTitle className="mt-3 text-4xl font-medium tracking-tight font-display">{active.title}</DialogTitle>
                                    <DialogDescription className="mt-4 text-base leading-relaxed">{active.summary}</DialogDescription>
                                </div>
                                <dl className="space-y-4 text-sm">
                                    {active.client && (
                                        <div className="pb-3 border-b hairline">
                                            <dt className="eyebrow">Client</dt>
                                            <dd className="mt-1">{active.client}</dd>
                                        </div>
                                    )}
                                    {active.role && (
                                        <div className="pb-3 border-b hairline">
                                            <dt className="eyebrow">Role</dt>
                                            <dd className="mt-1">{active.role}</dd>
                                        </div>
                                    )}
                                    {active.year && (
                                        <div className="pb-3 border-b hairline">
                                            <dt className="eyebrow">Year</dt>
                                            <dd className="mt-1">{active.year}</dd>
                                        </div>
                                    )}
                                    {active.tools && active.tools.length > 0 && (
                                        <div className="pb-3 border-b hairline">
                                            <dt className="eyebrow">Tools</dt>
                                            <dd className="mt-1">{active.tools.join(", ")}</dd>
                                        </div>
                                    )}
                                    {active.link && (
                                        <a href={active.link.href} target="_blank" rel="noreferrer" className="mt-2 pill-primary">
                                            {active.link.label} <ArrowUpRight className="w-4 h-4" />
                                        </a>
                                    )}
                                </dl>
                            </div>
                            <div style={{ backgroundColor: active.tint ?? "hsl(var(--muted))" }}>
                                {(active.gallery?.length ? active.gallery : [active.cover]).map((src) => (
                                    <img key={src} src={src} alt={`${active.title} design`} loading="lazy" className="w-full" />
                                ))}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
};

export default Design;
