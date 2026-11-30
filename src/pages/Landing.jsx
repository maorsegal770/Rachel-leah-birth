import React, { useEffect, useState } from "react";
import { loadStats } from "@/lib/track";
import { Phone, MessageCircle, PencilLine, Eye, ChevronDown, Quote } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useTable } from "@/lib/useTable";
import { DOULA, FALLBACK_SECTIONS, CONTACT_TOPICS, whatsapp } from "@/lib/config";
import { Button } from "@/components/ui";
import { EditableBlock, AddBlockButton } from "@/components/Editable";
import { SectionIcon } from "@/components/icons";
import Rich from "@/components/Rich";
import Wave from "@/components/Wave";
import StoryCarousel from "@/components/StoryCarousel";

export default function Landing() {
  const { isAdmin } = useAuth();
  const sections = useTable("landing_sections", { fallback: FALLBACK_SECTIONS });
  const [editMode, setEditMode] = useState(false);
  const [topicIndex, setTopicIndex] = useState(0);

  const sorted = (list) => [...list].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  // Rows of a kind; if the database has none yet, show the built-in defaults
  // (read-only, marked `virtual`) so no section is ever empty.
  const byKind = (kind) => {
    const rows = sections.items.filter((s) => s.kind === kind);
    if (rows.length || sections.loading) return sorted(rows);
    return sorted(FALLBACK_SECTIONS.filter((s) => s.kind === kind)).map((s) => ({ ...s, virtual: true }));
  };
  const hero = byKind("hero")[0];
  const about = byKind("about")[0];
  const nextOrder = (kind) => Math.max(0, ...byKind(kind).map((s) => s.sort_order ?? 0)) + 1;

  const blockProps = (item, list = null, idx = 0) => ({
    item,
    editMode: editMode && !item.virtual,
    onSave: (data) => sections.update(item.id, data),
    onDelete: () => sections.remove(item.id),
    onMoveUp: list && idx > 0 ? () => sections.swapOrder(item, list[idx - 1]) : undefined,
    onMoveDown: list && idx < list.length - 1 ? () => sections.swapOrder(item, list[idx + 1]) : undefined,
  });
  const add = (kind, label, fields, extra = {}) =>
    editMode && (
      <AddBlockButton label={label} fields={fields} defaults={{ kind, sort_order: nextOrder(kind), ...extra }} onCreate={sections.create} className="w-full" />
    );

  const journey = byKind("journey");
  const steps = byKind("step");
  const topics = byKind("topic");
  const faqs = byKind("faq");
  const testimonials = byKind("testimonial");
  const stats = byKind("stat");
  const texts = byKind("text");

  return (
    <div>
      {isAdmin && (
        <div className="sticky top-16 z-30 bg-secondary text-secondary-foreground border-b border-border">
          <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-3 text-sm">
            <span className="min-w-0">
              {editMode ? "מצב עריכה – לחצי על העיפרון כדי לערוך, או על + כדי להוסיף תוכן." : "שלום רחל לאה, אפשר לערוך את תוכן הדף ישירות כאן."}
              <AdminStats />
            </span>
            <Button size="sm" variant={editMode ? "primary" : "outline"} onClick={() => setEditMode((v) => !v)} disabled={Boolean(sections.error)}>
              {editMode ? <Eye className="w-4 h-4" aria-hidden="true" /> : <PencilLine className="w-4 h-4" aria-hidden="true" />}
              {editMode ? "סיום עריכה" : "עריכת הדף"}
            </Button>
          </div>
        </div>
      )}

      {/* ---------- Hero: brand banner + headline on one side, photo in an arch on the other ---------- */}
      <section className="relative bg-gradient-to-b from-sky to-background overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 pt-8 md:pt-14 pb-6 grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-14 items-center">
          <div className="text-center md:text-right min-w-0">
            <img
              src="/images/logo-banner.webp"
              srcSet="/images/logo-banner-800.webp 800w, /images/logo-banner.webp 1600w"
              sizes="(max-width: 768px) 92vw, 620px"
              width="1600"
              height="734"
              alt="רחל לאה סגל – מרחב של התפתחות במסע ההריון, הלידה והאימהות. ידע, השראה וכלים מעשיים"
              className="rise w-full max-w-xl h-auto mx-auto md:mx-0"
              style={{ maskImage: "radial-gradient(ellipse 72% 88% at center, #000 68%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 72% 88% at center, #000 68%, transparent 100%)" }}
              fetchPriority="high"
            />
            {hero && (
              <EditableBlock {...blockProps(hero)} onDelete={undefined} className="rise-2 mt-6">
                <h1 className="font-display text-4xl md:text-[3.25rem] leading-[1.15] font-bold text-primary">{hero.title}</h1>
                <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0 leading-relaxed">{hero.body}</p>
              </EditableBlock>
            )}
            <div className="rise-3 mt-8 flex flex-wrap justify-center md:justify-start gap-3">
              <a href={DOULA.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-medium shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />לשיחת היכרות בוואטסאפ
              </a>
              <a href={DOULA.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-primary/40 text-primary bg-card/70 px-6 py-3.5 font-medium hover:bg-card transition">
                <Phone className="w-5 h-5" aria-hidden="true" /><span dir="ltr">{DOULA.phone}</span>
              </a>
            </div>
          </div>

          <figure className="rise-2 relative mx-auto w-full max-w-[300px] sm:max-w-sm md:max-w-none mt-4 md:mt-0">
            <div className="absolute -inset-3 md:-inset-4 rounded-t-full rounded-b-[2rem] border border-accent/50" aria-hidden="true" />
            <img
              src="/images/rachel-lea-birth.webp"
              srcSet="/images/rachel-lea-birth-600.webp 600w, /images/rachel-lea-birth.webp 1000w"
              sizes="(max-width: 768px) 80vw, 460px"
              width="1000"
              height="750"
              alt="רחל לאה סגל לצד יולדת ותינוקה בחדר הלידה, רגע אחרי הלידה"
              className="relative w-full aspect-square object-cover object-center rounded-t-full rounded-b-[2rem] shadow-xl shadow-primary/15"
            />
            <figcaption className="absolute -bottom-5 right-1/2 translate-x-1/2 md:right-6 md:translate-x-0 bg-card rounded-2xl shadow-lg px-4 sm:px-5 py-3 text-sm whitespace-nowrap border border-border">
              <span className="font-display text-base font-bold text-primary">ליווי צמוד</span>
              <span className="text-muted-foreground"> · מההריון ועד אחרי הלידה</span>
            </figcaption>
          </figure>
        </div>
        <div className="h-12 md:h-16" />
      </section>

      {/* ---------- The journey: three stations on a wave ---------- */}
      <section id="journey" className="scroll-mt-20 max-w-6xl mx-auto px-4 py-16 md:py-20">
        <SectionHeader eyebrow="המסע שלך" title="ליווי בכל שלב בדרך" subtitle="כל שלב מביא איתו שאלות אחרות. אני כאן כדי שתגיעי לכל אחד מהם עם ידע, ביטחון ותמיכה." />
        <div className="relative mt-14">
          {/* desktop path */}
          <svg className="hidden md:block absolute top-10 inset-x-[12%] w-[76%] h-10 text-accent" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,20 C100,0 150,40 266,20 C380,0 420,40 533,20 C650,0 700,40 800,20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" />
          </svg>
          <ol className="relative grid md:grid-cols-3 gap-10 md:gap-8">
            {journey.map((j, i, list) => (
              <li key={j.id} className="relative">
                {/* mobile path */}
                {i < list.length - 1 && <span className="md:hidden absolute right-10 top-20 bottom-[-2.5rem] border-r-2 border-dashed border-accent/60" aria-hidden="true" />}
                <EditableBlock {...blockProps(j, list, i)} fields={["title", "body", "icon"]}>
                  <div className="flex md:flex-col items-start md:items-center gap-5 md:text-center">
                    <span className="relative shrink-0 w-20 h-20 rounded-full bg-card border-2 border-accent/60 shadow-md flex items-center justify-center text-primary">
                      <SectionIcon name={j.icon} className="w-8 h-8" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold text-primary">{j.title}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">{j.body}</p>
                      <a href={whatsapp(`היי רחל לאה, הגעתי מהאתר ואשמח לשמוע על ליווי ${j.title}`)} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:underline">
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />לשמוע עוד
                      </a>
                    </div>
                  </div>
                </EditableBlock>
              </li>
            ))}
          </ol>
          {editMode && <div className="mt-8">{add("journey", "הוספת תחנה במסע", ["title", "body", "icon"], { icon: "heart" })}</div>}
        </div>
      </section>

      {/* ---------- About ---------- */}
      {about && (
        <section id="about" className="scroll-mt-20 bg-secondary/70">
          <Wave className="text-background rotate-180" />
          <div className="max-w-3xl mx-auto px-4 py-12 md:py-16 text-center">
            <EditableBlock {...blockProps(about)} onDelete={undefined}>
              <p className="text-gold font-medium">קצת עליי</p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-primary">{about.title}</h2>
              <Ornament />
              <Rich className="mt-6 text-lg md:text-xl leading-relaxed text-foreground/85">{about.body}</Rich>
              <p className="mt-8 font-display text-2xl text-gold">רחל לאה</p>
            </EditableBlock>
          </div>
          <Wave className="text-background" flip />
        </section>
      )}

      {/* ---------- Course topics: Instagram-style carousel (list in edit mode) ---------- */}
      <section id="course" className="scroll-mt-20 max-w-6xl mx-auto px-4 py-16 md:py-20">
        {editMode ? (
          <>
            <SectionHeader eyebrow="קורס הכנה ללידה" title="מה לומדים בקורס?" />
            <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
              {topics.map((t, i, list) => (
                <li key={t.id} className="border-t border-border py-6">
                  <EditableBlock {...blockProps(t, list, i)} fields={["title", "body", "icon"]}>
                    <div className="flex gap-4">
                      <span className="shrink-0 w-11 h-11 rounded-full bg-accent/15 text-gold flex items-center justify-center">
                        <SectionIcon name={t.icon} className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 pl-28">
                        <h3 className="font-bold text-lg text-primary">{t.title}</h3>
                        <p className="mt-1 text-muted-foreground leading-relaxed">{t.body}</p>
                      </div>
                    </div>
                  </EditableBlock>
                </li>
              ))}
            </ul>
            <div className="mt-6">{add("topic", "הוספת נושא", ["title", "body", "icon"], { icon: "sparkles" })}</div>
          </>
        ) : (
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="text-center md:text-right min-w-0">
              <p className="text-gold font-medium">קורס הכנה ללידה</p>
              <h2 className="mt-2 font-display text-3xl md:text-[2.75rem] leading-tight font-bold text-primary">מה לומדים בקורס?</h2>
              <div className="md:hidden"><Ornament /></div>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {topics.length} נושאים שמכינים אותך ואת המלווה שלך לכל שלב בלידה. לחצי על הכרטיס כדי לעבור בין הנושאים.
              </p>
              <ul className="hidden md:flex flex-wrap gap-2 mt-6" aria-label="נושאי הקורס">
                {topics.map((t, i) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setTopicIndex(i)}
                      aria-pressed={i === topicIndex}
                      className={`rounded-full border px-4 py-1.5 text-sm transition ${i === topicIndex ? "bg-primary text-primary-foreground border-primary" : "border-border text-primary hover:border-primary/50"}`}
                    >
                      {t.title}
                    </button>
                  </li>
                ))}
              </ul>
              <a href={CONTACT_TOPICS[0].href} target="_blank" rel="noreferrer" className="hidden md:inline-flex mt-8 items-center gap-2 rounded-full border border-primary/40 text-primary px-6 py-3 font-medium hover:bg-primary hover:text-primary-foreground transition">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />מתי נפתח הקורס הבא?
              </a>
            </div>
            <StoryCarousel items={topics} active={topicIndex} onChange={setTopicIndex} label="נושאי קורס ההכנה ללידה" />
            <div className="md:hidden text-center">
              <a href={CONTACT_TOPICS[0].href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary/40 text-primary px-6 py-3 font-medium">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />מתי נפתח הקורס הבא?
              </a>
            </div>
          </div>
        )}
      </section>

      {/* ---------- Social proof (only when there is real content) ---------- */}
      {(stats.length > 0 || testimonials.length > 0 || editMode) && (
        <section className="bg-sky/70">
          <Wave className="text-background rotate-180" />
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
            {(stats.length > 0 || editMode) && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-14">
                {stats.map((st, i, list) => (
                  <EditableBlock key={st.id} {...blockProps(st, list, i)} fields={["title", "body"]}>
                    <p className="font-display text-4xl md:text-5xl font-bold text-primary tabular-nums">{st.title}</p>
                    <p className="mt-1 text-muted-foreground">{st.body}</p>
                  </EditableBlock>
                ))}
                {editMode && <AddBlockButton label="מספר (למשל: 120 / לידות בליווי)" fields={["title", "body"]} defaults={{ kind: "stat", sort_order: nextOrder("stat") }} onCreate={sections.create} />}
              </div>
            )}
            {(testimonials.length > 0 || editMode) && (
              <>
                <SectionHeader eyebrow="מילים חמות" title="מה אומרות היולדות" />
                <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {testimonials.map((q, i, list) => (
                    <EditableBlock key={q.id} {...blockProps(q, list, i)} fields={["body", "title"]}>
                      <figure className="h-full rounded-3xl bg-card p-7 shadow-sm border border-border">
                        <Quote className="w-8 h-8 text-accent" aria-hidden="true" />
                        <blockquote className="mt-3 text-lg leading-relaxed">{q.body}</blockquote>
                        <figcaption className="mt-4 font-bold text-primary">{q.title}</figcaption>
                      </figure>
                    </EditableBlock>
                  ))}
                  {editMode && <AddBlockButton label="הוספת המלצה (שם + ציטוט)" fields={["title", "body"]} defaults={{ kind: "testimonial", sort_order: nextOrder("testimonial") }} onCreate={sections.create} />}
                </div>
              </>
            )}
          </div>
          <Wave className="text-background" />
        </section>
      )}

      {/* ---------- How to start ---------- */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <SectionHeader eyebrow="איך מתחילים" title="שלושה צעדים פשוטים" />
        <ol className="mt-12 grid md:grid-cols-3 gap-8">
          {steps.map((s, i, list) => (
            <li key={s.id}>
              <EditableBlock {...blockProps(s, list, i)}>
                <div className="flex md:flex-col gap-4 md:gap-3">
                  <span className="font-display text-5xl md:text-6xl leading-none font-bold text-accent/80 tabular-nums" aria-hidden="true">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-bold text-primary">{s.title}</h3>
                    <p className="mt-1 text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </div>
              </EditableBlock>
            </li>
          ))}
        </ol>
        {editMode && <div className="mt-6">{add("step", "הוספת צעד", ["title", "body"])}</div>}
      </section>

      {/* ---------- Free-text blocks (tips, articles) ---------- */}
      {(texts.length > 0 || editMode) && (
        <section className="max-w-3xl mx-auto px-4 pb-16 space-y-5">
          {texts.map((t, i, list) => (
            <EditableBlock key={t.id} {...blockProps(t, list, i)}>
              <article className="rounded-3xl bg-card border border-border p-6 md:p-8">
                <h3 className="font-display text-2xl font-bold text-primary mb-3">{t.title}</h3>
                <Rich>{t.body}</Rich>
              </article>
            </EditableBlock>
          ))}
          {add("text", "הוספת מקטע תוכן חופשי (טיפ, מאמר, עדכון)", ["title", "body"])}
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-20 max-w-3xl mx-auto px-4 pb-20">
        <SectionHeader eyebrow="שאלות נפוצות" title="יש לך שאלה?" />
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((f, i, list) =>
            editMode && !f.virtual ? (
              <EditableBlock key={f.id} {...blockProps(f, list, i)} className="py-4">
                <p className="font-bold text-primary pl-40">{f.title}</p>
                <p className="text-muted-foreground mt-2">{f.body}</p>
              </EditableBlock>
            ) : (
              <details key={f.id} className="group">
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-lg font-medium text-primary [&::-webkit-details-marker]:hidden">
                  {f.title}
                  <span className="shrink-0 w-8 h-8 rounded-full bg-accent/15 text-gold flex items-center justify-center transition-transform group-open:rotate-180">
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </span>
                </summary>
                <div className="pb-5 text-muted-foreground leading-relaxed"><Rich>{f.body}</Rich></div>
              </details>
            ),
          )}
        </div>
        {editMode && <div className="mt-6">{add("faq", "הוספת שאלה", ["title", "body"])}</div>}
      </section>

      {/* ---------- Final call to action ---------- */}
      <section id="contact" className="scroll-mt-20 bg-primary text-primary-foreground">
        <Wave className="text-background rotate-180" />
        <div className="max-w-5xl mx-auto px-4 py-14 md:py-20 text-center">
          <img src="/images/boat-mark.png" alt="" width="64" height="64" className="bob w-16 h-16 rounded-full mx-auto ring-4 ring-primary-foreground/15" />
          <h2 className="mt-6 font-display text-3xl md:text-5xl font-bold">מוכנה לצאת לדרך?</h2>
          <p className="mt-4 text-lg max-w-xl mx-auto">בחרי במה אוכל לעזור, ותיפתח שיחת וואטסאפ עם הודעה מוכנה. אפשר גם פשוט להתקשר.</p>
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {CONTACT_TOPICS.map((t) => (
              <a key={t.label} href={t.href} target="_blank" rel="noreferrer" className="group rounded-3xl bg-primary-foreground/10 border border-primary-foreground/15 p-6 flex flex-col items-center gap-3 hover:bg-primary-foreground hover:text-primary transition">
                <span className="w-12 h-12 rounded-full bg-accent/90 text-white flex items-center justify-center">
                  <SectionIcon name={t.icon} className="w-6 h-6" />
                </span>
                <span className="font-bold text-lg">{t.label}</span>
                <span className="inline-flex items-center gap-1.5 text-sm"><MessageCircle className="w-4 h-4" aria-hidden="true" />שליחת הודעה</span>
              </a>
            ))}
          </div>
          <a href={DOULA.phoneHref} className="mt-10 inline-flex items-center gap-3 text-xl font-semibold hover:opacity-80">
            <Phone className="w-5 h-5" aria-hidden="true" /><span dir="ltr">{DOULA.phone}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

/** Visits and contact clicks, shown only to the admin. */
function AdminStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    loadStats().then(setStats, () => setStats(false));
  }, []);
  if (!stats) return null;
  const row = (label, s) => `${label}: ${s.view} כניסות · ${s.whatsapp} וואטסאפ · ${s.phone} טלפון`;
  return (
    <span className="block text-xs mt-0.5 opacity-90 tabular-nums">
      {row("7 ימים", stats.d7)} | {row("30 יום", stats.d30)}
    </span>
  );
}

function SectionHeader({ eyebrow, title, subtitle = "" }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="text-gold font-medium">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl md:text-[2.75rem] leading-tight font-bold text-primary">{title}</h2>
      <Ornament />
      {subtitle && <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{subtitle}</p>}
    </div>
  );
}

/** Gold line with a small heart, echoing the divider in the logo. */
function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 mt-4" aria-hidden="true">
      <span className="h-px w-14 bg-accent/70" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-accent"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z" /></svg>
      <span className="h-px w-14 bg-accent/70" />
    </div>
  );
}
