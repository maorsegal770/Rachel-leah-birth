import React, { useEffect } from "react";
import { Link } from "react-router-dom";

/** Simple text page (accessibility statement, privacy). */
export default function InfoPage({ title, updated, children }) {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} · רחל לאה סגל`;
    return () => {
      document.title = prev;
    };
  }, [title]);

  return (
    <article className="max-w-3xl mx-auto px-4 py-12 md:py-16">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-primary">{title}</h1>
      {updated && <p className="mt-2 text-sm text-muted-foreground">עודכן לאחרונה: {updated}</p>}
      <div className="mt-8 space-y-8 leading-relaxed text-foreground/90 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pr-5 [&_ul]:space-y-1.5 [&_a]:text-primary [&_a]:underline">
        {children}
      </div>
      <p className="mt-12">
        <Link to="/" className="text-primary underline">חזרה לדף הבית</Link>
      </p>
    </article>
  );
}
