const AUTH_ERRORS = {
  "Invalid login credentials": "המייל או הסיסמה שגויים",
  "Email not confirmed": "עוד לא אימתת את כתובת המייל",
};

/** Turns a Supabase error into a Hebrew message. */
export function errorMessage(err, fallback = "משהו השתבש, נסי שוב") {
  const msg = err?.message;
  if (!msg) return fallback;
  for (const [en, he] of Object.entries(AUTH_ERRORS)) if (msg.includes(en)) return he;
  if (/rate limit/i.test(msg)) return "יותר מדי ניסיונות. נסי שוב בעוד כמה דקות";
  if (/fetch|network/i.test(msg)) return "אין חיבור לשרת. בדקי את החיבור ונסי שוב";
  return msg;
}
