import { supabase, isConfigured } from "./supabase";

// Anonymous counts only: no cookies, no identifiers. Failures are ignored.
function record(type, label = null) {
  if (!isConfigured) return;
  supabase
    .from("site_events")
    .insert({ type, label: label ? String(label).slice(0, 80) : null })
    .then(() => {}, () => {});
}

/** One view per browser tab session, skipped for the logged-in admin. */
export function trackView(isAdmin) {
  if (isAdmin) return;
  try {
    if (sessionStorage.getItem("viewed")) return;
    sessionStorage.setItem("viewed", "1");
  } catch {
    /* storage blocked: count anyway */
  }
  record("view", window.location.pathname);
}

/** Counts clicks on WhatsApp and phone links anywhere on the page. */
export function installClickTracking(isAdminRef) {
  const onClick = (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a || isAdminRef.current) return;
    const href = a.getAttribute("href");
    const label = a.dataset.track || a.textContent.trim() || a.getAttribute("aria-label");
    if (href.includes("wa.me/")) record("whatsapp", label);
    else if (href.startsWith("tel:")) record("phone", label);
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}

/** Counts for the admin bar: last 7 and 30 days. */
export async function loadStats() {
  const since = (days) => new Date(Date.now() - days * 864e5).toISOString();
  const count = async (type, days) => {
    const { count: n, error } = await supabase
      .from("site_events")
      .select("id", { count: "exact", head: true })
      .eq("type", type)
      .gte("created_at", since(days));
    if (error) throw error;
    return n ?? 0;
  };
  const types = ["view", "whatsapp", "phone"];
  const [d7, d30] = await Promise.all([
    Promise.all(types.map((t) => count(t, 7))),
    Promise.all(types.map((t) => count(t, 30))),
  ]);
  return { d7: { view: d7[0], whatsapp: d7[1], phone: d7[2] }, d30: { view: d30[0], whatsapp: d30[1], phone: d30[2] } };
}
