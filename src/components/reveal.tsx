import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
    as?: ElementType;
    delay?: number;
    className?: string;
    style?: CSSProperties;
    children: ReactNode;
    [key: string]: unknown;
};

/** Fades + lifts its children in the first time they scroll into view. */
const Reveal = ({ as: Tag = "div", delay = 0, className, style, children, ...rest }: RevealProps) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("is-visible");
                    observer.disconnect();
                }
            },
            { rootMargin: "0px 0px -10% 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms`, ...style }} {...rest}>
            {children}
        </Tag>
    );
};

export default Reveal;
