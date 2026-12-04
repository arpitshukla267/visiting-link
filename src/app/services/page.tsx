import ServicesClient from "./ServicesClient";
import { createPageMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  servicesJsonLd,
  webPageJsonLd,
} from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title:
    "Solutions & Services — Web Development, Custom Software, UI/UX Design & AI",
  description:
    "Explore VisitingLink's full service range: custom web development, CRM and business software, UI/UX and graphic design, web applications, business dashboards, and AI-powered automation.",
  path: "/services",
  image: "/logo.png",
  imageAlt: "VisitingLink Solutions & Services",
});

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Solutions & Services", href: "/services" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Solutions & Services — VisitingLink",
              description:
                "Custom web development, CRM and business software, UI/UX and graphic design, web applications, and AI-powered automation.",
              path: "/services",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesJsonLd()),
        }}
      />
      <ServicesClient />
    </>
  );
}
