// Single source of truth for contact details, links and legal info.
// Edit values here; every page reads from this file.

export const SITE = {
  name: "The Cheat School",
  url: "https://thecheatschool.in",
  defaultTitle: "The Cheat School | Live Bootcamps for Engineers and French Learners",
  defaultDescription:
    "Live online programs with real deliverables: the Civil Cheatcamp, a 90 day civil engineering bootcamp, and the French Fast Track, live classes on a 7 month plan to B2.",
  ogImage: "/og-image.png",
};

export const CONTACT = {
  phoneDisplay: "+91 99895 20942",
  phoneE164: "919989520942", // used for WhatsApp links (country code, no plus)
  email: "help@thecheatschool.in",
  whatsappCommunity: "https://chat.whatsapp.com/G3T2EfQN9pAJ3yGwsRBXcD",
  instagram: "https://www.instagram.com/thecheatschool/",
  linkedin: "https://www.linkedin.com/company/the-cheat-school/",
};

export const whatsappLink = (message = "") =>
  `https://wa.me/${CONTACT.phoneE164}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

// Public registration form (plain viewform link, no edit or responses view).
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/1scvsMHo5aHqM4sqUaatsb0cxmCEqV179kPoi2OvpkW8/viewform";

// French program. Edit contact and batch info here.
export const FRENCH = {
  programName: "French Fast Track",
  // WhatsApp number for French enquiries (country code, no plus).
  // Defaults to the main number; set your own if UAE clients should reach you directly.
  whatsappE164: "919989520942",
  nextBatch: "", // e.g. "1 December 2026"; empty shows "Enrolling now"
  factsCheckedOn: "December 2026",
  // Program fee. Set priceAmount to 0 to hide the price everywhere on the site.
  priceAmount: 6000,
  priceCurrency: "AED",
};

// "6,000 AED", or "" when the price is hidden.
export const FRENCH_PRICE = FRENCH.priceAmount
  ? `${FRENCH.priceAmount.toLocaleString("en-US")} ${FRENCH.priceCurrency}`
  : "";

// Civil Cheatcamp fee, e.g. "15,000 INR". Leave empty to hide it.
export const CIVIL_PRICE = "";

// Real proof only: people who agreed to appear, in their own words.
// Each section stays hidden until it has at least one entry.
//   people: [{ name, role, quote, photo: "/people/name.webp", link }]
//   video:  { src: "/video/class.mp4", poster: "/video/class.webp", caption }
// Photo tip: a person looking towards the text sends the eye to the text.
export const PROOF = {
  french: { people: [], video: null },
  civil: { people: [], video: null },
};

// Lines and shapes that follow the mouse in the page headers. Off, so the
// headline has nothing competing with it. Set to true to bring them back.
export const CURSOR_EFFECTS = false;

// Next batch start date shown on the course page, e.g. "5 January 2027".
// Leave empty to show "Admissions open".
export const NEXT_BATCH_DATE = "";

// Legal details. Terms and Privacy pages stay hidden until legalName and
// address are filled in. The Refund page shows as soon as refundPolicy is set.
export const LEGAL = {
  legalName: "Emiratiyo Estates Private Limited",
  address: "Rd Number 3, Sri Nagar Colony, Venkateshwara Hills, Banjara Hills, Hyderabad, Telangana 500073, India",
  jurisdictionCity: "Hyderabad",
  // Refund rule. "none" = no refunds once the enrolment agreement is signed.
  refundPolicy: "none",
  lastUpdated: "12 November 2026",
};

export const LEGAL_READY = Boolean(LEGAL.legalName && LEGAL.address);
export const REFUND_READY = Boolean(LEGAL.refundPolicy);

// Which legal pages are live.
export const legalPageReady = (doc) =>
  doc === "refund-policy" ? REFUND_READY : LEGAL_READY;
