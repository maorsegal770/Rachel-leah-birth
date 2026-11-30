import React, { useRef, useState } from "react";
import { SectionIcon } from "./icons";

// Card looks, cycled per slide: lavender sky, peach, navy.
const THEMES = [
  { card: "bg-gradient-to-br from-sky to-card text-foreground", icon: "bg-card text-primary", title: "text-primary", body: "text-muted-foreground", meta: "text-gold" },
  { card: "bg-gradient-to-br from-secondary to-card text-foreground", icon: "bg-card text-gold", title: "text-primary", body: "text-muted-foreground", meta: "text-gold" },
  { card: "bg-gradient-to-br from-primary to-[hsl(220_25%_26%)] text-primary-foreground", icon: "bg-primary-foreground/15 text-primary-foreground", title: "text-primary-foreground", body: "text-primary-foreground/90", meta: "text-[hsl(32_60%_78%)]" },
];

/**
 * Instagram-style carousel: one card at a time, dots below.
 * Tap the card for the next slide, tap a dot to jump, swipe on phones,
 * arrow keys on a keyboard. `active`/`onChange` let the parent stay in sync.
 */
export default function StoryCarousel({ items, active, onChange, label }) {
  const [inner, setInner] = useState(0);
  const index = Math.min(active ?? inner, Math.max(items.length - 1, 0));
  const setIndex = (i) => {
    const n = (i + items.length) % items.length;
    setInner(n);
    onChange?.(n);
  };
  const touch = useRef(null);

  if (!items.length) return null;
  const item = items[index];
  const theme = THEMES[index % THEMES.length];

  const onTouchStart = (e) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      e.preventDefault(); // a swipe, not a tap
      // Right-to-left page: swiping right brings the next card.
      setIndex(index + (dx > 0 ? 1 : -1));
    }
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); setIndex(index + 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); setIndex(index - 1); }
  };

  return (
    <div role="region" aria-roledescription="קרוסלה" aria-label={label} onKeyDown={onKeyDown} className="w-full max-w-md mx-auto">
      <button
        type="button"
        onClick={() => setIndex(index + 1)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label={`${item.title}. ${index + 1} מתוך ${items.length}. לחיצה לנושא הבא`}
        className={`relative block w-full aspect-[4/5] rounded-[2rem] shadow-xl shadow-primary/15 overflow-hidden text-right select-none ${theme.card}`}
      >
        {/* story-style progress segments */}
        <span className="absolute top-4 inset-x-5 flex gap-1.5" aria-hidden="true">
          {items.map((_, i) => (
            <span key={i} className={`h-1 flex-1 rounded-full ${i <= index ? "bg-accent" : "bg-current opacity-20"}`} />
          ))}
        </span>

        <span key={item.id} className="story-in absolute inset-0 flex flex-col justify-center px-8 sm:px-10" aria-live="polite">
          <span className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm ${theme.icon}`}>
            <SectionIcon name={item.icon} className="w-8 h-8" />
          </span>
          <span className={`mt-8 text-sm font-medium tabular-nums ${theme.meta}`}>
            נושא {index + 1} מתוך {items.length}
          </span>
          <span className={`mt-2 block font-display text-3xl sm:text-4xl font-bold leading-tight ${theme.title}`}>{item.title}</span>
          <span className={`mt-4 block text-lg leading-relaxed ${theme.body}`}>{item.body}</span>
        </span>

        <span className={`absolute bottom-5 inset-x-0 text-center text-sm ${theme.meta}`} aria-hidden="true">
          לחצי להמשך ←
        </span>
      </button>

      <div className="mt-5 flex items-center justify-center gap-2" role="group" aria-label="בחירת נושא">
        {items.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${t.title} (${i + 1} מתוך ${items.length})`}
            aria-current={i === index ? "true" : undefined}
            className="p-1.5 -m-0.5 rounded-full"
          >
            <span className={`block h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/50"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
