import Marquee from "react-fast-marquee";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";

// Edit freely: each group renders as its own numbered column.
const groups = [
    { label: "Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python"] },
    { label: "Frameworks", items: ["React", "Next.js", "Vue", "Redux"] },
    { label: "Styling", items: ["Tailwind CSS", "Sass", "shadcn/ui"] },
    { label: "Backend", items: ["Express", "FastAPI"] },
    { label: "Design", items: ["Figma", "UI/UX", "Prototyping"] },
];

const Stack = () => (
    <section id="stack" className="py-24 md:py-32">
        <div className="container">
            <SectionHeading index="04" label="Stack" title="Tools I reach for," accent="every day." />

            <div className="grid grid-cols-2 gap-px pt-12 md:grid-cols-3 lg:grid-cols-5 md:pt-16">
                {groups.map((group, i) => (
                    <Reveal key={group.label} delay={i * 80} className="py-6 pr-6 border-t hairline">
                        <p className="eyebrow">
                            <span className="text-orange">{String(i + 1).padStart(2, "0")}</span>
                            {group.label}
                        </p>
                        <ul className="mt-5 space-y-2">
                            {group.items.map((item) => (
                                <li key={item} className="text-lg tracking-tight font-display text-foreground/85">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </div>

        <div className="mt-20 border-y hairline">
            <Marquee gradient={false} speed={40} autoFill pauseOnHover className="py-6">
                {groups
                    .flatMap((g) => g.items)
                    .map((item) => (
                        <span key={item} className="flex items-center gap-8 pr-8 text-4xl font-medium tracking-tight md:text-6xl font-display">
                            {item}
                            <span className="text-2xl text-orange md:text-3xl">✦</span>
                        </span>
                    ))}
            </Marquee>
        </div>
    </section>
);

export default Stack;
