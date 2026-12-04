import AboutClient from "./AboutClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Our Story — About VisitingLink, Vision & Journey",
  description:
    "Learn about VisitingLink — a technology and digital services company with 8+ years of experience, 900+ clients, and a team of designers and developers building web, software, and design solutions.",
  path: "/about",
  image: "/about.png",
  imageAlt: "About VisitingLink — Our Story",
  imageWidth: 1200,
  imageHeight: 630,
});

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Our Story", href: "/about" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Our Story — About VisitingLink",
              description:
                "Learn about VisitingLink — 8+ years of experience building web, software, and design solutions.",
              path: "/about",
            })
          ),
        }}
      />
      <AboutClient />
    </>
  );
}
