"use client";

import { useEffect, useState } from "react";
import { Info, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "surafel-demo-notice-dismissed";

export function DemoBanner() {
  const [visible, setVisible] = useState(siteConfig.showDemoNotice);

  useEffect(() => {
    if (window.sessionStorage.getItem(STORAGE_KEY) === "1") setVisible(false);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="relative z-50 bg-brass text-ink">
      <div className="container-x flex items-center gap-3 py-2 text-xs sm:text-[0.8rem]">
        <Info className="size-3.5 shrink-0" aria-hidden="true" />
        <p className="flex-1 leading-snug">
          <span className="font-semibold">Demo preview.</span> Pricing is sample data and contact details are placeholders —
          not yet a live booking service.
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss demo notice"
          className="grid size-7 shrink-0 place-items-center rounded-full transition hover:bg-ink/10"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
