/**
 * Registry of landing pages that feed the shared leads admin
 * (`/landing-page-admin`).
 *
 * Add a new entry when a new LP goes live. Leads are matched by
 * `formSource` prefix (preferred) and optionally by project name.
 */
export const LANDING_PAGES = [
  {
    id: "my-home-apas",
    label: "My Home Apas",
    path: "/my-home-apas-lp",
    projectSlug: "my-home-apas",
    formSourcePrefix: "My Home Apas LP",
    project: "My Home Apas",
  },
  {
    id: "my-home-raka",
    label: "My Home Raka",
    path: "/my-home-raka-lp",
    projectSlug: "my-home-raka",
    formSourcePrefix: "My Home Raka LP",
    project: "My Home Raka",
  },
  {
    id: "my-home-grava",
    label: "My Home Grava",
    path: "/my-home-grava-lp",
    projectSlug: "my-home-grava",
    formSourcePrefix: "My Home Grava LP",
    project: "My Home Grava",
  },
  {
    id: "my-home-udyan",
    label: "My Home Udyan",
    path: "/my-home-udyan-lp",
    projectSlug: "my-home-udyan",
    formSourcePrefix: "My Home Udyan LP",
    project: "My Home Udyan",
  },
  {
    id: "my-home-avali",
    label: "My Home Avali",
    path: "/my-home-avali-lp",
    projectSlug: "my-home-avali",
    formSourcePrefix: "My Home Avali LP",
    project: "My Home Avali",
  },
  {
    id: "my-home-akrida",
    label: "My Home Akrida",
    path: "/my-home-akrida-lp",
    projectSlug: "my-home-akrida",
    formSourcePrefix: "My Home Akrida LP",
    project: "My Home Akrida",
  },
  {
    id: "my-home-99",
    label: "My Home 99",
    path: "/my-home-99-lp",
    projectSlug: "my-home-99",
    formSourcePrefix: "My Home 99 LP",
    project: "My Home 99",
  },
  {
    id: "my-home-tridasa",
    label: "My Home Tridasa",
    path: "/my-home-tridasa-lp",
    projectSlug: "my-home-tridasa",
    formSourcePrefix: "My Home Tridasa LP",
    project: "My Home Tridasa",
  },
  {
    id: "my-home-vipina",
    label: "My Home Vipina",
    path: "/my-home-vipina-lp",
    projectSlug: "my-home-vipina",
    formSourcePrefix: "My Home Vipina LP",
    project: "My Home Vipina",
  },
];

/** Map an LP path/id to the main project slug used for shared CMS status. */
export function getProjectSlugForLandingPage(idOrPath) {
  const key = String(idOrPath || "").trim();
  const page =
    LANDING_PAGES.find((p) => p.id === key) ||
    LANDING_PAGES.find((p) => p.path === key) ||
    LANDING_PAGES.find((p) => p.projectSlug === key);
  return page?.projectSlug || null;
}

export function getLandingPage(id) {
  return LANDING_PAGES.find((p) => p.id === id) || null;
}

export function matchLandingPage(lead = {}) {
  const source = String(lead.formSource || "");
  // Match by LP formSource prefix only — not project name — so main-site
  // project forms (Inquiry, Brochure, etc.) stay out of this admin.
  return LANDING_PAGES.find((p) => source.startsWith(p.formSourcePrefix)) || null;
}

export function isLandingPageLead(lead = {}) {
  return !!matchLandingPage(lead);
}
