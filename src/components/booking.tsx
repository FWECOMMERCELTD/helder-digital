import { useEffect } from "react";

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, CalFn>;
  q?: unknown[];
  config?: { forwardQueryParams?: boolean };
};

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

function loadCal() {
  const C = window as Window & { Cal?: CalFn; document: Document };
  const A = "https://app.cal.com/embed/embed.js";
  const L = "init";
  const p = (a: CalFn, ar: unknown) => {
    a.q = a.q || [];
    a.q.push(ar);
  };
  const d = C.document;
  C.Cal =
    C.Cal ||
    function calQueue(this: unknown) {
      const cal = C.Cal as CalFn;
      const ar = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = d.createElement("script");
        script.src = A;
        d.head.appendChild(script);
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api = function apiQueue(this: unknown) {
          p(api as unknown as CalFn, arguments);
        } as unknown as CalFn;
        const namespace = ar[1];
        api.q = [];
        if (typeof namespace === "string") {
          cal.ns = cal.ns || {};
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ["initNamespace", namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
}

export function BookingEmbed({ calLink }: { calLink: string }) {
  useEffect(() => {
    loadCal();
    const ns = "helder";
    window.Cal?.("init", ns, { origin: "https://cal.com" });
    window.Cal?.ns?.[ns]?.("inline", {
      elementOrSelector: "#helder-booking",
      calLink,
      config: { layout: "month_view", theme: "dark" },
    });
    window.Cal?.ns?.[ns]?.("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: {
        light: { "cal-brand": "#4169df" },
        dark: { "cal-brand": "#4169df" },
      },
    });
  }, [calLink]);

  return <div id="helder-booking" className="min-h-[680px] overflow-hidden rounded-2xl bg-white" />;
}

export function CalInline() {
  useEffect(() => {
    loadCal();
    const ns = "meeting";
    window.Cal?.("init", ns, { origin: "https://app.cal.com" });
    window.Cal?.ns?.[ns]?.("inline", {
      elementOrSelector: "#helder-cal-inline",
      calLink: "expora/20min",
      config: { layout: "month_view", theme: "light", useSlotsViewOnSmallScreen: "true" },
    });
    window.Cal?.ns?.[ns]?.("ui", {
      theme: "light",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: {
        light: { "cal-brand": "#4169df" },
        dark: { "cal-brand": "#4169df" },
      },
    });
  }, []);

  return <div id="helder-cal-inline" className="min-h-[720px] w-full overflow-hidden bg-white" />;
}
