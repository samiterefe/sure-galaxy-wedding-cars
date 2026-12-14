import type { SVGProps } from "react";

/** WhatsApp glyph (lucide-react ships no brand icons). */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.77a9.36 9.36 0 0 1 2.76 6.66c0 5.2-4.23 9.42-9.42 9.42m8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.65l6.02-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02" />
    </svg>
  );
}

/** TikTok glyph (lucide-react ships no brand icons). */
export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48" />
    </svg>
  );
}

/** Telegram glyph (lucide-react ships no brand icons). */
export function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.94 4.3a1.2 1.2 0 0 0-1.62-1.06L2.85 10.02c-1.1.44-1.08 1.99.03 2.4l4.37 1.6 1.7 5.33c.27.84 1.33 1.1 1.96.48l2.43-2.38 4.42 3.27c.78.58 1.9.15 2.1-.8l3.08-15.62ZM9.4 13.6l8.43-6.42c.25-.19.56.14.34.37l-6.6 6.97a1.4 1.4 0 0 0-.37.78l-.33 2.36c-.04.28-.43.31-.5.04L9.08 14.6a.9.9 0 0 1 .32-1Z" />
    </svg>
  );
}

/** Stylised side-profile sedan used by the image fallback and decorative spots. */
export function CarSilhouette(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 80" fill="none" aria-hidden="true" {...props}>
      <path
        d="M10 60c0-7 5-11 15-13l38-5c14-12 34-19 61-19 25 0 43 7 59 19l30 4c11 2 17 7 17 14v3H10z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M73 42c13-10 30-14 51-14 19 0 34 5 46 14z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path d="M121 28v14" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <circle cx="62" cy="63" r="12" stroke="currentColor" strokeWidth="1.4" fill="var(--fallback-bg, transparent)" />
      <circle cx="62" cy="63" r="5" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
      <circle cx="184" cy="63" r="12" stroke="currentColor" strokeWidth="1.4" fill="var(--fallback-bg, transparent)" />
      <circle cx="184" cy="63" r="5" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
      <path d="M2 75h236" stroke="currentColor" strokeWidth="1" opacity="0.35" />
    </svg>
  );
}
