/**
 * Design portfolio.
 *
 * To add a piece:
 *   1. Drop the cover image in /public/images/design/ (landscape ~4:3 works best).
 *   2. Add an entry below. `cover` is the card thumbnail. `gallery` (optional) is what the
 *      detail view shows instead, e.g. a full-page export; without it the cover is shown.
 *   3. `link` is optional — point it at Behance, Dribbble, a Figma prototype, etc.
 *
 * `discipline` drives the filter chips, so reuse the same spelling for related work.
 */
export type DesignWork = {
    title: string;
    client?: string;
    role?: string;
    year?: string;
    discipline: "Product design" | "Mobile app" | "Web design" | "UI/UX" | "Branding" | "Graphic design";
    summary: string;
    tools?: string[];
    cover: string;
    gallery?: string[];
    link?: { label: string; href: string };
    /** Background behind the cover image in cards. */
    tint?: string;
};

const designWork: DesignWork[] = [
    {
        title: "Kennyfem Foundation",
        client: "Kennyfem Foundation (NGO)",
        role: "Product & brand designer",
        year: "2024",
        discipline: "Web design",
        summary:
            "Landing page for a charity foundation supporting less privileged children and families. A bold hero with a hand-drawn heart sets a warm, human tone, and the rest of the page builds trust: mission and vision, sponsors, the projects behind the work, a transparent breakdown of where donations go, and upcoming events, all leading to clear volunteer and donate calls to action.",
        tools: ["Figma"],
        cover: "/images/design/kennyfem-hero.jpg",
        gallery: ["/images/design/kennyfem-full.jpg"],
        tint: "#0A0820",
    },
    {
        title: "STP Alumni",
        client: "STP Alumni",
        role: "Product designer",
        year: "2025",
        discipline: "Product design",
        summary:
            "A community platform where alumni connect, share ideas and do business. The landing page sells the network with a warm, people-first hero. Inside, members get a social newsfeed, a networking hub that suggests people by skill and sector, messaging, events, resources, and a deal room and marketplace for promoting their products and services. A short profile setup (sector, cohort, skills, goals) powers the recommendations.",
        tools: ["Figma"],
        cover: "/images/design/stp-alumni/cover.jpg",
        gallery: [
            "/images/design/stp-alumni/landing.jpg",
            "/images/design/stp-alumni/dashboard.jpg",
            "/images/design/stp-alumni/networking.jpg",
            "/images/design/stp-alumni/profile-setup.jpg",
        ],
        tint: "#1B2A6B",
    },
    {
        title: "WIFT Africa",
        client: "WIFT Africa",
        role: "Product designer",
        year: "2025",
        discipline: "Product design",
        summary:
            "A members' platform for a pan-African community, built to help people across the continent connect and share information. Members get a personal feed, upcoming events, direct messaging, and chapter pages (like WIFT Nigeria) where each local chapter publishes its own news and updates, with a consistent pink-accented system across every screen.",
        tools: ["Figma"],
        cover: "/images/design/wift-africa/cover.jpg",
        gallery: ["/images/design/wift-africa/dashboard.jpg", "/images/design/wift-africa/chapter.jpg", "/images/design/wift-africa/messaging.jpg"],
        tint: "#FFF4F7",
    },
    {
        title: "Commuta",
        client: "Commuta",
        role: "Product designer",
        year: "2025 – 2026",
        discipline: "Mobile app",
        summary:
            "A ride-sharing app that lets riders share their trip with other people heading the same way. I designed the mobile app (a home screen built around finding your nearest ride and recent trips, plus an account area with wallet, verification and payments) and the driver-facing landing page, which walks drivers through how to earn and why to drive with Commuta.",
        tools: ["Figma"],
        cover: "/images/design/commuta/cover.jpg",
        gallery: ["/images/design/commuta/app-screens.jpg", "/images/design/commuta/landing.jpg"],
        tint: "#E7F3E1",
    },
    {
        title: "Instaflow",
        client: "Instaflow",
        discipline: "UI/UX",
        summary:
            "Marketing site for a cross-border payments app: a clear hero story, a live exchange-rate converter and feature sections that make sending money from Canada feel simple.",
        cover: "/images/instaflow-design.png",
        link: { label: "Visit live site", href: "https://instaflow.ca" },
        tint: "#0E5E6F",
    },
    {
        title: "AgroCap Token",
        client: "AgroCap Global",
        discipline: "Web design",
        summary:
            "Landing page for a tokenised agriculture asset. Oversized editorial type wrapped around a single arched photo carries the idea of real-world assets on-chain.",
        cover: "/images/agrocap.png",
        tint: "#E9F7EA",
    },
];

export default designWork;
