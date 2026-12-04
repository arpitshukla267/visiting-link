import { Suspense } from "react";
import ContactClient from "./ContactClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Let's Talk — Start Your Web, Software or Design Project",
  description:
    "Get in touch with VisitingLink to start your website development, custom web application, software/CRM project, UI/UX design, or graphic design project. We review every inquiry and respond within 24 hours.",
  path: "/contact",
  image: "/logo.png",
  imageAlt: "Let's Talk — Contact VisitingLink",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Let's Talk", href: "/contact" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Let's Talk — Contact VisitingLink",
              description:
                "Get in touch with VisitingLink to start your website, custom web application, CRM, UI/UX design, or graphic design project.",
              path: "/contact",
            })
          ),
        }}
      />
      <Suspense fallback={null}>
        <ContactClient />
      </Suspense>
    </>
  );
}
