import CrmClient from "./CrmClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "VisitingLink CRM — Smarter CRM for Indian Businesses",
  description:
    "Manage leads, follow-ups, team tasks, quotations, invoices, and departments in one CRM built for Indian businesses.",
  path: "/crm",
  image: "/solutions/crm_hero.jpeg",
  imageAlt: "VisitingLink CRM Dashboard",
  imageWidth: 1200,
  imageHeight: 630,
});

export default function CrmRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "CRM", href: "/crm" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "VisitingLink CRM — Smarter CRM for Indian Businesses",
              description:
                "Manage leads, follow-ups, team tasks, quotations, invoices, and departments in one CRM built for Indian businesses.",
              path: "/crm",
            })
          ),
        }}
      />
      <CrmClient />
    </>
  );
}
