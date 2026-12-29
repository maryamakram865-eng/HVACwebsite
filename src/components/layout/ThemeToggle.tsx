"use client";

type Theme = "light" | "dark";
type WithTransition = Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };

function apply(theme: Theme) {
  const html = document.documentElement;
  if (theme === "dark") html.dataset.theme = "dark";
  else delete html.dataset.theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
}

/** Light / dark switch. The new colours wipe across the screen from the left; with reduced motion, or in browsers without view transitions, it switches at once. */
export default function ThemeToggle() {
  const toggle = () => {
    const html = document.documentElement;
    const next: Theme = html.dataset.theme === "dark" ? "light" : "dark";
    const doc = document as WithTransition;
    // Colour transitions would otherwise still be running when the new look is captured.
    html.classList.add("theme-switching");
    const done = () => html.classList.remove("theme-switching", "theme-wipe");
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(next);
      requestAnimationFrame(done);
      return;
    }
    html.classList.add("theme-wipe");
    doc.startViewTransition(() => apply(next)).finished.finally(done);
  };
  return (
    <button type="button" className="theme-btn" onClick={toggle} title="Switch between light and dark colours">
      <span className="to-dark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg></span>
      <span className="to-light"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg></span>
      <span className="to-dark">Dark mode</span>
      <span className="to-light">Light mode</span>
    </button>
  );
}
