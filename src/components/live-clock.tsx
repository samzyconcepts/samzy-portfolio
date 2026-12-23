import { useEffect, useState } from "react";
import { site } from "@/site";

const format = (date: Date) =>
    new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: site.timeZone,
    }).format(date);

const LiveClock = ({ className }: { className?: string }) => {
    const [now, setNow] = useState(() => format(new Date()));

    useEffect(() => {
        const id = setInterval(() => setNow(format(new Date())), 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <span className={className}>
            {site.location} <span className="tabular-nums text-foreground">{now}</span>
        </span>
    );
};

export default LiveClock;
