"use client";

import Link from "next/link";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { isServiceOption } from "@/lib/service-options";

type AnalyticsEventName =
  | "consultation_cta_click"
  | "service_enquiry_cta_click"
  | "enquiry_form_start"
  | "generate_lead"
  | "email_link_click"
  | "phone_link_click"
  | "service_navigation";

type AnalyticsEventParameters = {
  page_path?: string;
  service?: string;
  destination?: string;
};

type Consent = "loading" | "undecided" | "granted" | "denied";

type AnalyticsContextValue = {
  analyticsEnabled: boolean;
  track: (
    name: AnalyticsEventName,
    parameters?: AnalyticsEventParameters,
  ) => void;
  openSettings: () => void;
};

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...arguments_: unknown[]) => void;
    enociteAnalyticsInitialized?: boolean;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const validMeasurementId = /^G-[A-Z0-9]+$/i.test(measurementId)
  ? measurementId
  : "";
const consentStorageKey = "enocite.analytics-consent.v1";

const AnalyticsContext = createContext<AnalyticsContextValue>({
  analyticsEnabled: false,
  track: () => {},
  openSettings: () => {},
});

function initializeAnalytics(enabled: boolean) {
  if (!enabled || !validMeasurementId || window.enociteAnalyticsInitialized)
    return;

  let pageReferrer = "";
  try {
    pageReferrer = document.referrer ? new URL(document.referrer).origin : "";
  } catch {
    pageReferrer = "";
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...arguments_: unknown[]) => {
    window.dataLayer?.push(arguments_);
  };
  window.gtag("js", new Date());
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("config", validMeasurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_path: window.location.pathname,
    page_location: `${window.location.origin}${window.location.pathname}`,
    page_referrer: pageReferrer,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(validMeasurementId)}`;
  script.dataset.enociteAnalytics = "true";
  document.head.appendChild(script);
  window.enociteAnalyticsInitialized = true;
}

function RoutePageView({
  consent,
  enabled,
}: {
  consent: Consent;
  enabled: boolean;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (!enabled || consent !== "granted" || !pathname) return;
    initializeAnalytics(enabled);
    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: `${window.location.origin}${pathname.split("?")[0]}`,
      page_title: document.title,
    });
  }, [consent, enabled, pathname]);

  return null;
}

export function AnalyticsProvider({
  children,
  isPreviewDeployment,
}: {
  children: ReactNode;
  isPreviewDeployment: boolean;
}) {
  const analyticsEnabled =
    Boolean(validMeasurementId) && !isPreviewDeployment;
  const [consent, setConsent] = useState<Consent>("loading");
  const [showChoices, setShowChoices] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) {
      setConsent("denied");
      return;
    }

    let savedConsent: string | null = null;
    try {
      savedConsent = window.localStorage.getItem(consentStorageKey);
    } catch {
      savedConsent = null;
    }

    if (savedConsent === "granted" || savedConsent === "denied") {
      setConsent(savedConsent);
    } else {
      setConsent("undecided");
      setShowChoices(true);
    }
  }, [analyticsEnabled]);

  const chooseConsent = useCallback((nextConsent: "granted" | "denied") => {
    try {
      window.localStorage.setItem(consentStorageKey, nextConsent);
    } catch {
      // The choice still applies for this page session if storage is unavailable.
    }

    if (window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: nextConsent === "granted" ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }
    setConsent(nextConsent);
    setShowChoices(false);
  }, []);

  const openSettings = useCallback(() => {
    if (analyticsEnabled) setShowChoices(true);
  }, [analyticsEnabled]);

  const track = useCallback(
    (
      name: AnalyticsEventName,
      parameters: AnalyticsEventParameters = {},
    ) => {
      if (!analyticsEnabled || consent !== "granted") return;
      initializeAnalytics(analyticsEnabled);
      window.gtag?.("event", name, parameters);
    },
    [analyticsEnabled, consent],
  );

  useEffect(() => {
    if (!analyticsEnabled || consent !== "granted") return;

    function handleDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute("href") ?? "";
      const pagePath = window.location.pathname;
      if (href.toLowerCase().startsWith("mailto:")) {
        track("email_link_click", { page_path: pagePath });
        return;
      }
      if (href.toLowerCase().startsWith("tel:")) {
        track("phone_link_click", { page_path: pagePath });
        return;
      }

      let destination: URL;
      try {
        destination = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (destination.origin !== window.location.origin) return;

      if (destination.pathname === "/contact/") {
        const requestedService = destination.searchParams.get("service");
        if (isServiceOption(requestedService)) {
          track("service_enquiry_cta_click", {
            page_path: pagePath,
            service: requestedService,
          });
        } else {
          track("consultation_cta_click", { page_path: pagePath });
        }
        return;
      }

      if (destination.pathname === "/services/") {
        track("service_navigation", {
          page_path: pagePath,
          destination: "directory",
        });
        return;
      }

      const serviceMatch = destination.pathname.match(
        /^\/services\/([a-z0-9-]+)\/?$/,
      );
      if (serviceMatch) {
        track("service_navigation", {
          page_path: pagePath,
          destination: serviceMatch[1],
        });
      }
    }

    document.addEventListener("click", handleDocumentClick, true);
    return () =>
      document.removeEventListener("click", handleDocumentClick, true);
  }, [analyticsEnabled, consent, track]);

  const contextValue: AnalyticsContextValue = {
    analyticsEnabled,
    track,
    openSettings,
  };

  return (
    <AnalyticsContext.Provider value={contextValue}>
      <Suspense fallback={null}>
        <RoutePageView consent={consent} enabled={analyticsEnabled} />
      </Suspense>
      {children}
      {analyticsEnabled && showChoices && consent !== "loading" && (
        <aside
          className="analytics-consent"
          aria-label="Optional analytics preferences"
          role="region"
        >
          <div className="analytics-consent__copy">
            <h2>Help us understand how the site is used</h2>
            <p>
              Optional Google Analytics measures page visits and selected
              website interactions. It stays off unless you allow it. Enquiry
              details are never sent to analytics.{" "}
              <Link href="/privacy-policy/">Read the privacy policy</Link>.
            </p>
          </div>
          <div className="analytics-consent__actions">
            <button
              className="button button--copper"
              onClick={() => chooseConsent("granted")}
              type="button"
            >
              Allow analytics
            </button>
            <button
              className="analytics-consent__decline"
              onClick={() => chooseConsent("denied")}
              type="button"
            >
              Decline optional analytics
            </button>
          </div>
        </aside>
      )}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  return useContext(AnalyticsContext);
}

export function AnalyticsPreferencesButton() {
  const { analyticsEnabled, openSettings } = useAnalytics();
  if (!analyticsEnabled) return null;

  return (
    <li>
      <button
        className="analytics-preferences-button"
        onClick={openSettings}
        type="button"
      >
        Analytics preferences
      </button>
    </li>
  );
}
