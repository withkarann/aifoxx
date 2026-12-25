import { useState } from "react";
import { X } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import Brand from "@/lib/brand";

const STORAGE_KEY = "aifoxx-notice-holidays-2026";

/** Whether this visitor closed the notice before. */
function wasClosed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "closed";
  } catch {
    // Storage can be blocked. The notice then simply stays visible.
    return false;
  }
}

/**
 * Site-wide notice above the header. Every visitor sees it until they close it,
 * and it stays closed on later visits.
 */
export function NoticeBar() {
  const hydrated = useHydrated();
  const [closed, setClosed] = useState(false);

  // The saved choice only counts once the page is live, so the first render
  // always matches the published HTML. This is required.
  if (closed || (hydrated && wasClosed())) return null;

  const close = () => {
    setClosed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "closed");
    } catch {
      // Storage can be blocked. The notice still closes for this visit.
    }
  };

  return (
    <aside
      aria-label="Site notice"
      data-nosnippet
      className="flex items-center gap-2 bg-bg-elevated border-b border-border-default pl-4 pr-1"
    >
      <p className="flex-1 py-2 text-center font-mono text-xs text-text-primary">
        Happy holidays from {Brand.product.name_styled}! New tool submissions are paused for now.
        Reviews resume in January 2027.
      </p>
      <button
        type="button"
        onClick={close}
        aria-label="Close notice"
        className="flex items-center justify-center shrink-0 w-11 h-11 rounded-[4px] text-text-secondary hover:text-text-primary transition-colors duration-150"
      >
        <X size={14} />
      </button>
    </aside>
  );
}
