export const ROUTES = {
  home: "/",
  about: "/about",
  team: "/about#team",
  work: "/work",
  contact: "/contact",
  services: "/services",
  crm: "/crm",
  onlineStore: "/online-store",
  service: (id: string) => `/services`,
} as const;

export type ServiceId = "visitinglink" | "web-development" | "graphics";

export function getCurrentPage(pathname: string): string {
  if (pathname === ROUTES.about) return "about";
  if (pathname === ROUTES.work || pathname.startsWith("/work")) return "work";
  if (pathname === ROUTES.contact) return "contact";
  if (pathname === ROUTES.crm || pathname.startsWith("/crm")) return "crm";
  if (pathname === ROUTES.onlineStore || pathname.startsWith("/online-store")) return "online-store";
  if (pathname === ROUTES.services || pathname.startsWith("/services")) return "services";
  return "home";
}
