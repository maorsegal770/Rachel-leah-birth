import React, { useState } from "react";
import { Phone, MessageCircle, PencilLine, Eye, ChevronDown } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useTable } from "@/lib/useTable";
import { DOULA, FALLBACK_SECTIONS, CONTACT_TOPICS } from "@/lib/config";
import { Button } from "@/components/ui";
import { EditableBlock, AddBlockButton } from "@/components/Editable";
import { SectionIcon } from "@/components/icons";
import Rich from "@/components/Rich";

export default function Landing() {
  const { isAdmin } = useAuth();
  const sections = useTable("landing_sections", { fallback: FALLBACK_SECTIONS });
  const [editMode, setEditMode] = useState(false);

  const byKind = (kind) => sections.items.filter((s) => s.kind === kind).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const hero = byKind("hero")[0];
  const about = byKind("about")[0];
  const nextOrder = (kind) => Math.max(0, ...byKind(kind).map((s) => s.sort_order ?? 0)) + 1;

  const blockProps = (item, list = null, idx = 0) => ({
    item,
    editMode,
    onSave: (data) => sections.update(item.id, data),
    onDelete: () => sections.remove(item.id),
    onMoveUp: list && idx > 0 ? () => sections.swapOrder(item, list[idx - 1]) : undefined,
    onMoveDown: list && idx < list.length - 1 ? () => sections.swapOrder(item, list[idx + 1]) : undefined,
  });

  return (
    <div>
      {isAdmin && (
        <div className="sticky top-16 z-30 bg-secondary text-secondary-foreground border-b border-border">
          <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-3 text-sm">
            <span>{editMode ? "מצב עריכה – לחצי על העיפרון כדי לערוך, או על + כדי להוסיף תוכן." : "שלום רחל לאה, אפשר לערוך את תוכן הדף ישירות כאן."}</span>
            <Button size="sm" variant={editMode ? "primary" : "outline"} onClick={() => setEditMode((v) => !v)} disabled={Boolean(sections.error)}>
              {editMode ? <Eye className="w-4 h-4" aria-hidden="true" /> : <PencilLine className="w-4 h-4" aria-hidden="true" />}
              {editMode ? "סיום עריכה" : "עריכת הדף"}
            </Button>
          </div>
        </div>
      )}

      {/* Hero: the logo banner, then the editable headline and contact buttons */}
      <section className="bg-gradient-to-b from-sky via-sky/60 to-background">
        <div className="max-w-5xl mx-auto px-4 pt-6 md:pt-10 pb-14 md:pb-20 text-center">
          <img
            src="/images/logo-banner.webp"
            srcSet="/images/logo-banner-800.webp 800w, /images/logo-banner.webp 1600w"
            sizes="(max-width: 1024px) 100vw, 1024px"
            width="1600"
            height="734"
            alt="רחל לאה סגל – מרחב של התפתחות במסע ההריון, הלידה והאימהות. ידע, השראה וכלים מעשיים"
            className="w-full h-auto rounded-3xl"
            style={{ maskImage: "radial-gradient(ellipse 75% 90% at center, #000 70%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 75% 90% at center, #000 70%, transparent 100%)" }}
            fetchPriority="high"
          />
          {hero && (
            <EditableBlock {...blockProps(hero)} onDelete={undefined} className="mt-8 md:mt-10">
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-primary">{hero.title}</h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">{hero.body}</p>
            </EditableBlock>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={DOULA.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />לשיחת היכרות בוואטסאפ
            </a>
            <a href={DOULA.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-primary text-primary bg-card/70 px-6 py-3 font-medium hover:bg-card">
              <Phone className="w-5 h-5" aria-hidden="true" /><span dir="ltr">{DOULA.phone}</span>
            </a>
          </div>
        </div>
      </section>

      <Section id="services" eyebrow="איך אני יכולה ללוות אותך" title="השירותים שלי">
        <div className="grid md:grid-cols-3 gap-5">
          {byKind("service").map((s, i, list) => (
            <EditableBlock key={s.id} {...blockProps(s, list, i)} fields={["title", "body", "icon"]}>
              <Card icon={s.icon} title={s.title} body={s.body} />
            </EditableBlock>
          ))}
          {editMode && <AddBlockButton label="הוספת שירות" fields={["title", "body", "icon"]} defaults={{ kind: "service", icon: "heart", sort_order: nextOrder("service") }} onCreate={sections.create} />}
        </div>
      </Section>

      {about && (
        <section className="bg-secondary/60">
          <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
            <EditableBlock {...blockProps(about)} onDelete={undefined} className="min-w-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-5 text-primary">{about.title}</h2>
              <Rich className="text-lg text-foreground/85">{about.body}</Rich>
            </EditableBlock>
            <figure className="max-w-md mx-auto md:max-w-none w-full">
              <img
                src="/images/rachel-lea-birth.webp"
                srcSet="/images/rachel-lea-birth-600.webp 600w, /images/rachel-lea-birth.webp 1000w"
                sizes="(max-width: 768px) 90vw, 560px"
                width="1000"
                height="750"
                loading="lazy"
                alt="רחל לאה סגל לצד יולדת ותינוקה בחדר הלידה, רגע אחרי הלידה"
                className="w-full h-auto rounded-3xl shadow-md ring-1 ring-border"
              />
            </figure>
          </div>
        </section>
      )}

      <Section id="course" eyebrow="קורס הכנה ללידה" title="מה לומדים בקורס?">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {byKind("topic").map((s, i, list) => (
            <EditableBlock key={s.id} {...blockProps(s, list, i)} fields={["title", "body", "icon"]}>
              <Card icon={s.icon} title={s.title} body={s.body} subtle />
            </EditableBlock>
          ))}
          {editMode && <AddBlockButton label="הוספת נושא" fields={["title", "body", "icon"]} defaults={{ kind: "topic", icon: "sparkles", sort_order: nextOrder("topic") }} onCreate={sections.create} />}
        </div>
        <div className="mt-10 rounded-3xl bg-primary text-primary-foreground p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">רוצה לשמוע מתי נפתח הקורס הבא?</h3>
            <p className="opacity-90 mt-2">שלחי לי הודעה ואעדכן אותך על המועדים, המחיר ואיך זה עובד.</p>
          </div>
          <a href={CONTACT_TOPICS[0].href} target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-2 rounded-full bg-primary-foreground text-primary px-6 py-3 font-semibold hover:opacity-90">
            <MessageCircle className="w-4 h-4" aria-hidden="true" />לפרטים בוואטסאפ
          </a>
        </div>
      </Section>

      {(byKind("text").length > 0 || editMode) && (
        <Section>
          <div className="space-y-5 max-w-3xl mx-auto">
            {byKind("text").map((s, i, list) => (
              <EditableBlock key={s.id} {...blockProps(s, list, i)}>
                <article className="rounded-3xl bg-card border border-border p-6 md:p-8">
                  <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                  <Rich>{s.body}</Rich>
                </article>
              </EditableBlock>
            ))}
            {editMode && <AddBlockButton label="הוספת מקטע תוכן חופשי (טיפ, מאמר, עדכון)" fields={["title", "body"]} defaults={{ kind: "text", sort_order: nextOrder("text") }} onCreate={sections.create} className="w-full" />}
          </div>
        </Section>
      )}

      <Section id="faq" eyebrow="שאלות נפוצות" title="יש לך שאלה?">
        <div className="max-w-3xl mx-auto space-y-3">
          {byKind("faq").map((s, i, list) =>
            editMode ? (
              <EditableBlock key={s.id} {...blockProps(s, list, i)}>
                <div className="rounded-2xl bg-card border border-border p-5 pl-40">
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-muted-foreground mt-2">{s.body}</p>
                </div>
              </EditableBlock>
            ) : (
              <details key={s.id} className="group rounded-2xl bg-card border border-border px-5">
                <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                  {s.title}
                  <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="pb-4 text-muted-foreground"><Rich>{s.body}</Rich></div>
              </details>
            ),
          )}
          {editMode && <AddBlockButton label="הוספת שאלה" fields={["title", "body"]} defaults={{ kind: "faq", sort_order: nextOrder("faq") }} onCreate={sections.create} className="w-full" />}
        </div>
      </Section>

      <section id="contact" className="bg-secondary/60 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-8">
          <div className="space-y-3">
            <p className="text-gold font-medium">בואי נדבר</p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">רוצה לשמוע עוד?</h2>
            <Ornament />
            <p className="text-muted-foreground text-lg">בחרי במה אוכל לעזור, ותיפתח שיחת וואטסאפ עם הודעה מוכנה. אפשר גם פשוט להתקשר.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {CONTACT_TOPICS.map((t) => (
              <a
                key={t.label}
                href={t.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl bg-card border border-border p-6 flex flex-col items-center gap-3 hover:border-primary hover:shadow-md transition"
              >
                <span className="w-12 h-12 rounded-2xl bg-accent/15 text-gold flex items-center justify-center">
                  <SectionIcon name={t.icon} className="w-6 h-6" />
                </span>
                <span className="font-bold text-lg">{t.label}</span>
                <span className="inline-flex items-center gap-1.5 text-sm text-primary font-medium">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />שליחת הודעה
                </span>
              </a>
            ))}
          </div>
          <a href={DOULA.phoneHref} className="inline-flex items-center gap-3 text-lg font-semibold">
            <span className="w-11 h-11 rounded-full bg-card flex items-center justify-center"><Phone className="w-5 h-5 text-primary" aria-hidden="true" /></span>
            <span dir="ltr">{DOULA.phone}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

function Section({ id = undefined, eyebrow = "", title = "", children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-4 py-16 scroll-mt-20">
      {(eyebrow || title) && (
        <div className="text-center mb-10">
          {eyebrow && <p className="text-gold font-medium mb-2">{eyebrow}</p>}
          {title && <h2 className="text-3xl md:text-4xl font-bold text-primary">{title}</h2>}
          <Ornament />
        </div>
      )}
      {children}
    </section>
  );
}

function Card({ icon, title, body, subtle = false }) {
  return (
    <div className={`h-full rounded-3xl p-6 border border-border ${subtle ? "bg-card/70" : "bg-card shadow-sm"}`}>
      <span className="w-12 h-12 rounded-2xl bg-accent/15 text-gold flex items-center justify-center mb-4">
        <SectionIcon name={icon} className="w-6 h-6" />
      </span>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

/** Gold line with a small heart, echoing the divider in the logo. */
function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 mt-4" aria-hidden="true">
      <span className="h-px w-16 bg-accent/70" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-accent"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z" /></svg>
      <span className="h-px w-16 bg-accent/70" />
    </div>
  );
}
