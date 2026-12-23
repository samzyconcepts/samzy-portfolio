import type { ReactNode } from "react";
import Reveal from "./reveal";

type SectionHeadingProps = {
    index: string;
    label: string;
    title: ReactNode;
    accent?: ReactNode;
    aside?: ReactNode;
};

/**
 * "02 — Selected work" eyebrow, then a two-part headline:
 * a plain line and a serif-italic accent line.
 */
const SectionHeading = ({ index, label, title, accent, aside }: SectionHeadingProps) => (
    <div className="grid gap-8 pb-12 border-b hairline md:pb-16 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
            <p className="eyebrow">
                <span className="text-orange">{index}</span>
                <span className="w-8 h-px bg-foreground/20" />
                {label}
            </p>
            <h2 className="mt-6 headline">
                {title}
                {accent && (
                    <>
                        <br />
                        <span className="serif-accent text-foreground/60">{accent}</span>
                    </>
                )}
            </h2>
        </Reveal>
        {aside && (
            <Reveal delay={120} className="text-base leading-relaxed lg:col-span-4 text-muted-foreground">
                {aside}
            </Reveal>
        )}
    </div>
);

export default SectionHeading;
