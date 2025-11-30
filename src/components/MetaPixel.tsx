import { useEffect } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    fbq: (
      action: string,
      event: string,
      params?: Record<string, any>
    ) => void;
    _fbq: any;
  }
}

const META_PIXEL_ID = "1949933502604554";

export const MetaPixel = () => {
  const location = useLocation();

  useEffect(() => {
    // Initialize Meta Pixel
    if (typeof window !== "undefined" && !window.fbq) {
      (function (f: any, b: any, e: string, v: string, n: any, t: any, s: any) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod
            ? n.callMethod.apply(n, arguments)
            : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(
        window,
        document,
        "script",
        "https://connect.facebook.net/en_US/fbevents.js"
      );

      // Initialize pixel
      window.fbq("init", META_PIXEL_ID);
      window.fbq("track", "PageView");
    }
  }, []);

  // Track page views on route changes
  useEffect(() => {
    if (window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [location.pathname]);

  // Add noscript fallback
  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
  );
};

// Helper function to track custom events
export const trackMetaPixelEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", eventName, params);
  }
};

// Common event tracking helpers
export const trackContactFormSubmit = (formData?: {
  name?: string;
  email?: string;
  company?: string;
}) => {
  trackMetaPixelEvent("Contact", {
    content_name: "Contact Form Submission",
    content_category: "Form",
    ...formData,
  });
};

export const trackCaseStudyView = (caseStudyName: string) => {
  trackMetaPixelEvent("ViewContent", {
    content_name: caseStudyName,
    content_category: "Case Study",
  });
};

export const trackNewsletterSignup = () => {
  trackMetaPixelEvent("Lead", {
    content_name: "Newsletter Signup",
    content_category: "Newsletter",
  });
};

export const trackScheduleCall = () => {
  trackMetaPixelEvent("Schedule", {
    content_name: "Schedule a Call",
    content_category: "Contact",
  });
};

