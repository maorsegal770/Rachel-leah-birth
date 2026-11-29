-- Redesign: new kinds of landing-page blocks.
--   journey     – the three stations (pregnancy, birth, after birth)
--   step        – "how to start" steps
--   testimonial – title = name, body = quote (add real ones only)
--   stat        – title = number, body = label (e.g. "120" / "לידות בליווי")
alter table public.landing_sections drop constraint if exists landing_sections_kind_check;
alter table public.landing_sections add constraint landing_sections_kind_check
  check (kind in ('hero', 'about', 'service', 'topic', 'faq', 'text', 'journey', 'step', 'testimonial', 'stat'));

insert into public.landing_sections (kind, icon, title, body, sort_order)
select * from (values
  ('journey', 'flower', 'בהריון', 'קורס הכנה ללידה ושיחות התייעצות: להבין מה עומד לקרות, לתרגל נשימות ותנוחות, ולבנות יחד תכנית לידה שמתאימה לך.', 40),
  ('journey', 'heart', 'בלידה', 'ליווי דולה רציף: זמינות מהשבוע ה-38, הגעה אלייך כשהלידה מתחילה, ונוכחות צמודה לצידך ולצד המלווה שלך.', 41),
  ('journey', 'baby', 'אחרי הלידה', 'השעות והשבועות הראשונים: הנקה, התאוששות, עיבוד חוויית הלידה ומענה לשאלות שעולות בבית.', 42),
  ('step', null, 'שולחים הודעה', 'בוואטסאפ או בטלפון, עם כמה מילים על מה שאת מחפשת.', 50),
  ('step', null, 'שיחת היכרות', 'שיחה קצרה וללא התחייבות, כדי להכיר ולהבין מה מתאים לך.', 51),
  ('step', null, 'יוצאות לדרך', 'קובעות מפגשים או ליווי, ומתחילות להתכונן יחד.', 52)
) as v(kind, icon, title, body, sort_order)
where not exists (select 1 from public.landing_sections where kind in ('journey', 'step'));

-- Texts from the version with online registration (no-ops if already changed).
update public.landing_sections
set body = 'מפגשים מעשיים, פרטניים או בקבוצה קטנה: שלבי הלידה, נשימות, תנוחות, הכנת המלווה והימים הראשונים אחרי הלידה.'
where kind = 'service' and title = 'קורס הכנה ללידה' and body like '%אזור התכנים%';

update public.landing_sections
set title = 'איך מתחילים?',
    body = 'שולחים לי הודעה בוואטסאפ או מתקשרים, ונקבע שיחת היכרות קצרה ללא התחייבות.'
where kind = 'faq' and title = 'איך ניגשים לתכנים באתר?';
