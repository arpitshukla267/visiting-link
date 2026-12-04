import TeamClient from "./TeamClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Our Team — Meet the People Behind VisitingLink",
  description:
    "Meet the founders, developers, designers, and quality specialists at VisitingLink building custom websites, web applications, CRM software, and brand experiences.",
  path: "/team",
  image: "/about.png",
  imageAlt: "VisitingLink Team",
  imageWidth: 1200,
  imageHeight: 630,
  keywords: [
    "VisitingLink team",
    "web development team India",
    "software engineers Jhansi",
    "UI/UX designers VisitingLink",
  ],
});

export default function TeamPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Our Team", href: "/team" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Our Team — VisitingLink",
              description:
                "Meet the founders, developers, designers, and quality specialists at VisitingLink.",
              path: "/team",
            })
          ),
        }}
      />
      <TeamClient />
    </>
  );
}
