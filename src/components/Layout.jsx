import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Flower2, Menu, X, Phone, LogOut, MessageCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { DOULA } from "@/lib/config";

const sectionLinks = [
  { hash: "services", label: "שירותים" },
  { hash: "course", label: "מה לומדים" },
  { hash: "faq", label: "שאלות נפוצות" },
  { hash: "contact", label: "יצירת קשר" },
];

export default function Layout() {
  const { isAuthenticated, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";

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
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center">
              <Flower2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold">{DOULA.name}</span>
              <span className="block text-xs text-muted-foreground">{DOULA.title}</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="ניווט ראשי">{links}</nav>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="תפריט" aria-expanded={open}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {open && (
          <nav className="md:hidden border-t border-border px-4 py-4 flex flex-col gap-4 text-sm" onClick={() => setOpen(false)} aria-label="ניווט ראשי">
            {links}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {DOULA.name} · {DOULA.title}</p>
          <p className="text-xs">התכנים באתר אינם מהווים תחליף לייעוץ רפואי.</p>
          <div className="flex items-center gap-4">
            <a href={DOULA.phoneHref} className="inline-flex items-center gap-2 hover:text-foreground">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span dir="ltr">{DOULA.phone}</span>
            </a>
            {!isAuthenticated && <Link to="/login" className="text-xs opacity-70 hover:opacity-100">כניסת מנהלת</Link>}
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button, mainly for phones */}
      {onHome && (
        <a
          href={DOULA.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="שליחת הודעת וואטסאפ לרחל לאה"
          className="fixed z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition"
          style={{ left: "calc(16px + env(safe-area-inset-left, 0px))", bottom: "calc(16px + env(safe-area-inset-bottom, 0px))" }}
        >
          <MessageCircle className="w-7 h-7" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
