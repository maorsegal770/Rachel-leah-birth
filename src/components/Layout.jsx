import React, { useEffect, useRef, useState } from "react";
import { installClickTracking, trackView } from "@/lib/track";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Phone, LogOut, MessageCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { DOULA } from "@/lib/config";

const sectionLinks = [
  { hash: "journey", label: "המסע" },
  { hash: "about", label: "קצת עליי" },
  { hash: "course", label: "הקורס" },
  { hash: "faq", label: "שאלות" },
  { hash: "contact", label: "יצירת קשר" },
];

export default function Layout() {
  const { isAuthenticated, isAdmin, loading, signOut } = useAuth();
  const isAdminRef = useRef(false);
  isAdminRef.current = isAdmin;
  useEffect(() => installClickTracking(isAdminRef), []);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  useEffect(() => {
    if (!loading && onHome) trackView(isAdmin);
  }, [loading, onHome, isAdmin]);

  const logout = async () => {
    await signOut();
    window.location.href = "/";
  };

  const links = (
    <>
      {sectionLinks.map((l) => (
        <a key={l.hash} href={onHome ? `#${l.hash}` : `/#${l.hash}`} className="hover:text-primary">{l.label}</a>
      ))}
      <a href={DOULA.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 font-medium hover:opacity-90">
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        וואטסאפ
      </a>
      {isAuthenticated && (
        <button onClick={logout} className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <LogOut className="w-4 h-4" aria-hidden="true" />
          יציאה
        </button>
      )}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 bg-card p-2 rounded z-50">דילוג לתוכן</a>
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src="/images/boat-mark.png" alt="" width="40" height="40" className="w-10 h-10 rounded-full border border-border" />
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold text-primary">{DOULA.name}</span>
              <span className="block text-xs text-muted-foreground">{DOULA.title}</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="ניווט ראשי">{links}</nav>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="תפריט" aria-expanded={open} aria-controls="mobile-nav">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" className="md:hidden border-t border-border px-4 py-4 flex flex-col gap-4 text-sm" onClick={() => setOpen(false)} aria-label="ניווט ראשי">
            {links}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-primary text-primary-foreground/75 border-t border-primary-foreground/10 pb-20 md:pb-0">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-center">
          <p>© {new Date().getFullYear()} {DOULA.name} · {DOULA.title}</p>
          <p className="text-xs">התכנים באתר אינם מהווים תחליף לייעוץ רפואי.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href={DOULA.phoneHref} className="inline-flex items-center gap-2 hover:text-primary-foreground">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span dir="ltr">{DOULA.phone}</span>
            </a>
            <Link to="/accessibility" className="underline-offset-4 hover:underline hover:text-primary-foreground">הצהרת נגישות</Link>
            <Link to="/privacy" className="underline-offset-4 hover:underline hover:text-primary-foreground">פרטיות</Link>
            {!isAuthenticated && <Link to="/login" className="text-xs hover:text-primary-foreground">כניסת מנהלת</Link>}
          </div>
        </div>
      </footer>

      {onHome && (
        <aside aria-label="יצירת קשר מהירה">
          {/* Desktop: floating WhatsApp button */}
          <a
            href={DOULA.whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="שליחת הודעת וואטסאפ לרחל לאה"
            className="hidden md:flex fixed z-40 w-14 h-14 rounded-full bg-[#15803d] text-white shadow-lg items-center justify-center hover:scale-105 transition"
            style={{ left: "calc(24px + env(safe-area-inset-left, 0px))", bottom: "calc(24px + env(safe-area-inset-bottom, 0px))" }}
          >
            <MessageCircle className="w-7 h-7" aria-hidden="true" />
          </a>
          {/* Phone: contact bar always within reach */}
          <div
            className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-background/95 backdrop-blur border-t border-border px-4 pt-3 grid grid-cols-[1fr_auto] gap-3"
            style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
          >
            <a href={DOULA.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803d] text-white h-12 font-semibold">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />וואטסאפ לרחל לאה
            </a>
            <a href={DOULA.phoneHref} aria-label={`התקשרות ${DOULA.phone}`} className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-primary/40 text-primary">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </aside>
      )}
    </div>
  );
}
