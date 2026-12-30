export const HEADLINE_PARTS = {
  lead: "On-demand",
  subject: "cloud computers",
  audience: "for AI agents",
};

export const HEADLINE = Object.values(HEADLINE_PARTS).join(" ");

export const HOME_TITLE = `AGRO by Mifune: ${HEADLINE.charAt(0).toLowerCase()}${HEADLINE.slice(1)}`;
