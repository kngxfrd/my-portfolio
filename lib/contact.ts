/** One place for every contact link on the site. */
export const EMAIL = "amekudzikingsford014@gmail.com";

export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Hello Kingsford"
)}`;

/** Opens a Gmail compose window, for visitors with no mail app set up. */
export const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
  "Hello Kingsford"
)}`;

export const SOCIALS = {
  github: "https://github.com/kngxfrd",
  x: "https://x.com/kngxfrd1",
  instagram: "https://www.instagram.com/kngxfrd",
  tiktok: "https://www.tiktok.com/@kngxfrd",
  snapchat: "https://www.snapchat.com/add/kngxfrd",
  /** Set to your profile URL, e.g. https://www.linkedin.com/in/your-name, to show the button. */
  linkedin:
    "https://www.linkedin.com/in/kingsford-amekudzi-7371b843b" as string,
};

/**
 * WhatsApp username (no @). WhatsApp has no confirmed web link for usernames
 * yet, so the button copies it for visitors to search in the app.
 */
export const WHATSAPP_USERNAME = "kngxfrd";
