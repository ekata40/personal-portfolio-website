"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const containerId = "GTM-KLDS94ZP";
const disableKey = "ga-disable-G-Y23FY3ZT33";
const preferenceKey = "site-analytics-consent";
const deniedConsent = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

type Choice = "granted" | "denied" | null;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  [disableKey]?: boolean;
};

function readChoice(value: string | null): Choice {
  return value === "granted" || value === "denied" ? value : null;
}

function queueConsent(layer: unknown[], command: "default" | "update", settings: object) {
  // Google expects an arguments object for consent commands.
  function gtag(..._args: unknown[]) {
    layer.push(arguments);
  }
  gtag("consent", command, settings);
}

export function Analytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [loadContainer, setLoadContainer] = useState(false);
  const lastLocation = useRef<string | null>(null);

  useEffect(() => {
    try {
      setChoice(readChoice(localStorage.getItem(preferenceKey)));
    } catch {
      // The visitor can still make a choice for this page when storage is unavailable.
    }
    setReady(true);

    function syncChoice(event: StorageEvent) {
      if (event.storageArea === localStorage && (event.key === preferenceKey || event.key === null)) {
        setChoice(readChoice(event.newValue));
      }
    }

    window.addEventListener("storage", syncChoice);
    return () => window.removeEventListener("storage", syncChoice);
  }, []);

  useEffect(() => {
    const browser = window as AnalyticsWindow;
    if (choice !== "granted") {
      if (loadContainer) {
        browser[disableKey] = true;
        window.location.reload();
      }
      return;
    }
    if (!pathname) return;

    const layer = (browser.dataLayer ??= []);
    if (lastLocation.current === null) {
      queueConsent(layer, "default", deniedConsent);
      queueConsent(layer, "update", { ...deniedConsent, analytics_storage: "granted" });
      layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      layer.push({ event: "site_analytics_ready" });
      setLoadContainer(true);
    }

    const location = window.location.origin + pathname;
    if (location === lastLocation.current) return;

    layer.push({
      event: "site_page_view",
      analytics_page_location: location,
      analytics_page_referrer: lastLocation.current ??
        (document.referrer ? new URL(document.referrer).origin : ""),
    });
    lastLocation.current = location;
  }, [choice, loadContainer, pathname]);

  function saveChoice(value: Exclude<Choice, null>) {
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      // Apply the choice for this page even when storage is unavailable.
    }
    setChoice(value);
    setSettingsOpen(false);
  }

  if (!ready) return null;

  return (
    <>
      {choice === "granted" && loadContainer && (
        <Script
          id="site-google-tag-manager"
          src={`https://www.googletagmanager.com/gtm.js?id=${containerId}`}
          strategy="afterInteractive"
        />
      )}
      <aside aria-label="Analytics privacy" className="fixed bottom-4 right-4 z-40 max-w-[calc(100%-2rem)] text-sm text-slate-900">
        {choice === null || settingsOpen ? (
          <div className="w-80 max-w-full rounded-xl border border-slate-300 bg-white p-4 shadow-lg">
            <p className="font-semibold">Optional analytics</p>
            <p className="mt-1 leading-5">
              With your permission, Google Analytics uses cookies to help us understand how visitors use this site. You can change your choice in Analytics settings.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => saveChoice("granted")} className="focus-ring rounded bg-slate-900 px-3 py-2 font-semibold text-white">
                Allow analytics
              </button>
              <button type="button" onClick={() => saveChoice("denied")} className="focus-ring rounded border border-slate-400 px-3 py-2 font-semibold">
                Decline
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setSettingsOpen(true)} className="focus-ring rounded-full border border-slate-300 bg-white px-3 py-2 shadow-sm">
            Analytics settings
          </button>
        )}
      </aside>
    </>
  );
}
