import "server-only";

export const SITE_NAME = "Art of Freelancing Karachi";

export const SOCIAL = {
  facebook: "https://www.facebook.com/Artoffreelancing/",
  instagram: "https://www.instagram.com/artoffreelancing/",
  campusInstagram: "https://www.instagram.com/aofkarachicampus/",
  linkedin: "https://www.linkedin.com/company/art-of-freelancing",
};

// Published by the institute on its LinkedIn page, December 2026.
export const CAMPUS_HOURS = { open: "Tuesday to Sunday, 10:30 AM to 7:00 PM", closed: "Closed on Monday" };
export const CAMPUS_LANDMARK = "Near Jheel Park";

export function getAddress(): string | null {
  return process.env.AOF_CAMPUS_ADDRESS?.trim() || null;
}

export function getMapLink(): string | null {
  const address = getAddress();
  return address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : null;
}

export function getSiteUrl(): string {
  const configured = process.env.AOF_SITE_URL?.trim();
  if (configured && URL.canParse(configured)) {
    const { protocol, origin } = new URL(configured);
    if (protocol === "https:" || protocol === "http:") return origin;
  }
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}
