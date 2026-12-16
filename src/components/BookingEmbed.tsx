"use client";

import { useEffect, useRef } from "react";

const ORIGIN = "https://yescrew-dashboard.vercel.app";
// Public booking key for the "Yes Crew" business in the CRM (not a secret:
// it is visible in the iframe URL). Hours are managed in the CRM.
const BOOKING_KEY = "319bb249-3bff-406a-bfa8-c2c20a33f20a";

export default function BookingEmbed() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || !iframeRef.current) return;
      const d = e.data;
      if (d && d.type === "yescrew:embed:booked") {
        // GA4/GTM conversion event for confirmed bookings inside the iframe.
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer ?? [];
        w.dataLayer.push({ event: "book_appointment" });
        w.dataLayer.push({ event: "appointment_booked" });
      }
      if (d && d.type === "yescrew:embed:height" && typeof d.height === "number") {
        iframeRef.current.style.height = d.height + "px";
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      id="yescrew-booking"
      src={`${ORIGIN}/book/${BOOKING_KEY}`}
      title="Book a call with Yes Crew"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{
        width: "100%",
        maxWidth: "520px",
        minHeight: "840px",
        border: 0,
        display: "block",
        margin: "0 auto",
      }}
    />
  );
}
