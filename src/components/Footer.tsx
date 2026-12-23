import { ArrowUp } from "lucide-react";
import LiveClock from "./live-clock";
import { sections, site } from "@/site";

const Footer = () => (
    <footer className="container pt-16 pb-8 border-t hairline">
        <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
                <p className="text-3xl font-medium tracking-tight font-display">
                    {site.handle}
                    <span className="text-orange">.</span>
                </p>
                <p className="max-w-sm mt-3 text-muted-foreground">
                    {site.roles.join(" & ")}. Designing and building for the web.
                </p>
            </div>
            <nav className="md:col-span-3" aria-label="Footer">
                <p className="eyebrow">Index</p>
                <ul className="mt-4 space-y-2">
                    {sections.map((s, i) => (
                        <li key={s.id}>
                            <a href={`#${s.id}`} className="flex gap-3 text-sm hover:text-orange">
                                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                                {s.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="md:col-span-3">
                <p className="eyebrow">Social</p>
                <ul className="mt-4 space-y-2">
                    {site.socials.map((s) => (
                        <li key={s.label}>
                            <a href={s.href} target="_blank" rel="noreferrer" className="text-sm hover:text-orange">
                                {s.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 mt-16 border-t hairline sm:flex-row sm:items-center sm:justify-between">
            <span className="eyebrow">
                &copy; {new Date().getFullYear()} {site.name}
            </span>
            <LiveClock className="eyebrow" />
            <a href="#top" className="eyebrow hover:text-foreground">
                Back to top <ArrowUp className="w-3.5 h-3.5" />
            </a>
        </div>
    </footer>
);
export default Footer;
