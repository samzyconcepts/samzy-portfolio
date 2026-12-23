export type Project = {
    name: string;
    category: string;
    description: string;
    link: string;
    image: string;
    status?: "Live" | "In progress" | "Archived";
    tags?: string[];
};

const projects: Project[] = [
    {
        name: "Instaflow",
        category: "Fintech · Marketing site",
        description: "Effortlessly send money, settle bills, and convert currencies instantly — limitless possibilities, zero hassle.",
        link: "https://instaflow.ca",
        image: "/images/instaflow-design.png",
        status: "Live",
    },
    {
        name: "Instaskool",
        category: "EdTech · Platform",
        description: "An online learning platform delivering educational content from basic through secondary school level.",
        link: "https://instaskool.com",
        image: "/images/instaskool.png",
        status: "Live",
    },
    {
        name: "Shortly",
        category: "Utility · Web app",
        description: "A single-page link shortener that talks to a shortening API and keeps your recent links on hand.",
        link: "https://url-shortening-api-landing-page-rho.vercel.app/",
        image: "/images/shortly.png",
        status: "Live",
    },
    {
        name: "Get your age",
        category: "Utility · Web app",
        description: "Work out exactly how old you are in days, weeks and years.",
        link: "https://kibo-web-dev-fundamentals-july-23.github.io/wdf-jul-23-final-project-code-addicts/",
        image: "/images/age-calc.png",
        status: "Live",
    },
];

export default projects;
