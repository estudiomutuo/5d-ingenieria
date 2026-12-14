"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

type RecaptchaApi = {
  render: (element: HTMLElement, options: { sitekey: string; theme: "dark" }) => number;
  reset: (widgetId?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
    onRecaptchaLoad?: () => void;
  }
}

// reCAPTCHA v2 (checkbox): el widget agrega al form el campo oculto "g-recaptcha-response" con el token
export default function Recaptcha({ resetKey }: { resetKey: unknown }) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | undefined>(undefined);
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const render = () => {
    if (!siteKey || !container.current || !window.grecaptcha?.render || widgetId.current !== undefined) return;
    widgetId.current = window.grecaptcha.render(container.current, { sitekey: siteKey, theme: "dark" });
  };

  // si el script ya estaba cargado (navegación entre páginas) se renderiza acá
  useEffect(() => {
    window.onRecaptchaLoad = render;
    render();
  });

  // cada envío consume el token: se pide uno nuevo
  useEffect(() => {
    if (widgetId.current !== undefined) window.grecaptcha?.reset(widgetId.current);
  }, [resetKey]);

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit"
        strategy="afterInteractive"
      />
      <div ref={container} className="mb-[15px] min-h-[78px]" />
    </>
  );
}
