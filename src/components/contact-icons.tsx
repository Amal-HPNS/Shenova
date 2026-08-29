/**
 * Small stroke-style icons for the direct-contact links (call / text /
 * WhatsApp), matching the weight and viewBox of the site's existing
 * hand-drawn icons (see MenuIcon/CloseIcon in nav.tsx, CheckIcon in
 * pricing.tsx, etc.) rather than pulling in an icon library for three
 * glyphs. The WhatsApp mark is a simplified line-art rendition (speech
 * bubble + handset) in the same outline style as the other two, not a
 * colored brand badge — keeps the contact links visually consistent
 * with the rest of SHENOVA's minimal icon system instead of looking
 * like a pasted-in logo.
 */

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 4.5h3.4l1.6 4.4-2.1 1.7a12.3 12.3 0 0 0 5.6 5.6l1.7-2.1 4.4 1.6v3.4c0 1-.9 1.8-1.9 1.6-4-.6-7.8-2.5-10.7-5.4C3.6 12.4 1.7 8.6 1.1 4.6c-.2-1 .6-1.9 1.6-1.9Z" />
    </svg>
  );
}

export function MessageIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 5.5h16v11H8.5L4 20.5Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.4 19.5 4 21l1.6-4a8 8 0 1 1 3.2 2.9l-2.4-.4Z" />
      <path
        d="M9.2 9.4c.2-.6.5-.6.8-.6h.5c.2 0 .4 0 .6.4.2.5.6 1.5.6 1.6.1.1.1.3 0 .4-.1.2-.1.3-.3.5l-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.2 1.7 1.9 1.1.9 2 1.2 2.3 1.3.3.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4.1.2.1 1-.2 1.4-.4.5-1.3 1-2.2.8-1.6-.3-3.3-1.2-4.5-2.5-1.1-1.1-1.9-2.3-2.3-3.1-.5-1-.4-1.8-.3-2.1Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
