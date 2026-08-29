/**
 * Single source of truth for SHENOVA's public direct-contact channels
 * (phone / SMS / WhatsApp). Every component that renders a call, text,
 * or WhatsApp link imports from here instead of hardcoding the number
 * — one place to update if the number ever changes.
 *
 * E.164 (+19099974112) is used for the machine-readable tel:/sms:
 * hrefs; the formatted version is what customers actually see.
 */
export const CONTACT_PHONE_DISPLAY = "(909) 997-4112";
export const CONTACT_PHONE_E164 = "+19099974112";

export const CONTACT_TEL_HREF = `tel:${CONTACT_PHONE_E164}`;
export const CONTACT_SMS_HREF = `sms:${CONTACT_PHONE_E164}`;

export const CONTACT_EMAIL = "shenovatech@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

/** wa.me's click-to-chat format takes the number with no "+", no
 * spaces, and no leading zeros. */
const WHATSAPP_NUMBER = "19099974112";
const WHATSAPP_PREFILLED_MESSAGE =
  "Hi SHENOVA, I'm interested in getting a website for my business.";

export const CONTACT_WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_PREFILLED_MESSAGE
)}`;
