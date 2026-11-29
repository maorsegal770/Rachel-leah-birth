import React from "react";
import InfoPage from "@/components/InfoPage";
import { DOULA } from "@/lib/config";

export default function Privacy() {
  return (
    <InfoPage title="מדיניות פרטיות" updated="נובמבר 2026">
      <section>
        <h2>בקצרה</h2>
        <p>האתר לא מבקש ממך שום פרט אישי, אין בו טפסים ואין בו עוגיות (cookies) למעקב או לפרסום.</p>
      </section>

      <section>
        <h2>יצירת קשר</h2>
        <p>
          הכפתורים באתר פותחים שיחת וואטסאפ או חיוג טלפוני. המידע שתבחרי לשתף בשיחה עובר ישירות אליי,
          ונשמר באפליקציות האלה בכפוף למדיניות הפרטיות שלהן. אני משתמשת בו רק כדי לחזור אלייך.
        </p>
      </section>

      <section>
        <h2>נתוני שימוש אנונימיים</h2>
        <p>
          כדי לדעת אם האתר עוזר, נספרים מספר הכניסות לדף ומספר הלחיצות על כפתורי וואטסאפ וטלפון. הספירה
          לא כוללת שם, טלפון, כתובת IP או כל מזהה אחר, ולא ניתן לקשר אותה אלייך.
        </p>
      </section>

      <section>
        <h2>שירותים חיצוניים</h2>
        <ul>
          <li>האתר מאוחסן ב-Netlify, והתוכן שלו נשמר ב-Supabase.</li>
          <li>הגופנים נטענים מ-Google Fonts. כמו בכל טעינה מאתר אחר, Google מקבלת לשם כך את כתובת ה-IP של הדפדפן.</li>
        </ul>
      </section>

      <section>
        <h2>שאלות</h2>
        <p>
          לכל שאלה על פרטיות: {DOULA.name}, <a href={DOULA.phoneHref} dir="ltr">{DOULA.phone}</a>,{" "}
          <a href="mailto:rachellea.segal@gmail.com" dir="ltr">rachellea.segal@gmail.com</a>
        </p>
      </section>
    </InfoPage>
  );
}
