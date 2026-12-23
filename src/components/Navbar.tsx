import { useEffect, useState } from "react";
import { ModeToggle } from "./mode-toggle";
import LiveClock from "./live-clock";
import { sections, site } from "@/site";
import { cn } from "@/lib/utils";

const Logo = () => (
    <a href="#top" className="flex items-center gap-2 font-display text-[15px] font-semibold tracking-tight">
        <svg className="w-5" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path
                d="M16.408 24.008L0.792 17.608V13.992L16.408 7.624V11.24L5.048 15.816L16.408 20.392V24.008ZM21.0995 27.432L17.5475 26.376L25.8675 0.519999L29.4195 1.576L21.0995 27.432Z"
                fill="#FD6303"
            />
        </svg>
        {site.handle}
    </a>
);

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
    }, [menuOpen]);

    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] pill-primary">
                Skip to content
            </a>
            <nav
                className={cn(
                    "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
                    scrolled || menuOpen ? "hairline bg-white-dark/80 backdrop-blur-xl dark:bg-black/80" : "border-transparent"
                )}>
                <div className="container flex items-center justify-between h-16">
                    <Logo />

                    <ul className="items-center hidden gap-8 text-sm md:flex">
                        {sections.map((s) => (
                            <li key={s.id}>
                                <a href={`#${s.id}`} className="link-underline text-foreground/70 hover:text-foreground">
                                    {s.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-4">
                        <LiveClock className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground lg:inline" />
                        <ModeToggle />
                        <button
                            type="button"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                            onClick={() => setMenuOpen((o) => !o)}
                            className="font-mono text-xs uppercase tracking-[0.16em] md:hidden">
                            {menuOpen ? "Close" : "Menu"}
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div id="mobile-menu" className="container h-[calc(100dvh-4rem)] pb-10 pt-6 md:hidden flex flex-col justify-between">
                        <ul className="space-y-2">
                            {sections.map((s, i) => (
                                <li key={s.id} className="border-b hairline">
                                    <a
                                        href={`#${s.id}`}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-baseline gap-4 py-4 text-4xl font-medium tracking-tight font-display">
                                        <span className="font-mono text-xs text-orange">0{i + 1}</span>
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <LiveClock className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground" />
                    </div>
                )}
            </nav>
        </>
    );
}

export default Navbar;
