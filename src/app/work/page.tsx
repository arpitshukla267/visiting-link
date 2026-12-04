import WorkClient from "./WorkClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Our Work — Web Development & Software Projects",
  description:
    "Explore real-world projects engineered by VisitingLink, including e-commerce platforms, B2B export portals, construction platforms, and enterprise CRM solutions.",
  path: "/work",
  image: "/logo.png",
  imageAlt: "VisitingLink Our Work",
});

export default function Work() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Our Work", href: "/work" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Our Work — VisitingLink Projects",
              description:
                "Explore real-world projects engineered by VisitingLink, including e-commerce platforms, B2B export portals, and enterprise CRM solutions.",
              path: "/work",
            })
          ),
        }}
      />
      <WorkClient />
    </>
  );
}
