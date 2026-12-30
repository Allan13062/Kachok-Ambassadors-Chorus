import React from "react";
import { ArrowRight } from "lucide-react";
import type { GalleryPhoto, ItineraryItem } from "../types";

interface HeroProps {
  onAskAI: () => void;
  webLogo?: string;
  photos?: GalleryPhoto[];
  events?: ItineraryItem[];
}

export default function Hero({ photos = [], events = [] }: HeroProps) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Main image: first gallery photo if there is one, otherwise public/hero.jpg
  const photo = photos.find((p) => p.url && (!p.mediaType || p.mediaType === "image"));
  const image = photo?.url || "/hero.jpg";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const next = [...events]
    .filter((e) => e.status !== "Past" && !Number.isNaN(new Date(e.date).getTime()) && new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  const nextDate = next
    ? new Date(next.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";

  return (
    <section id="home">
      <div className="hero-stage">
        <img src={image} alt="Kachamba Chorus performing" decoding="async" referrerPolicy="no-referrer" />
        <div className="hero-copy">
          <h1 className="hero-title">Sounds of Togetherness</h1>
          <p>Kachamba Chorus is an Adventist youth ministry of Kachok SDA Church, Kisumu, serving through worship and outreach to bring the lost sheep back into the fold.</p>
          <div className="hero-actions">
            <button type="button" onClick={() => go("music")} className="hero-btn hero-btn-main">Listen to our music</button>
            <button type="button" onClick={() => go("contact")} className="hero-btn">Invite the chorus</button>
          </div>
        </div>
      </div>

      <button type="button" onClick={() => go("itinerary")} className="next-event group">
        <span>
          <small>{next ? "Next event" : "Events"}</small>
          <strong>{next ? next.event : "See our programme"}</strong>
        </span>
        {next && (
          <span className="next-meta">
            {[nextDate, next.time].filter(Boolean).join(", ")}
            {next.location && <em>{next.location}</em>}
          </span>
        )}
        <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" aria-hidden="true" />
      </button>
    </section>
  );
}
