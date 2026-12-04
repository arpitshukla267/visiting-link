import ComplaintClient from "./ComplaintClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "File a Complaint — Customer Support & Resolution",
  description:
    "Raise a concern or file a support complaint with VisitingLink. Our team logs every submission and follows up promptly to resolve your issue.",
  path: "/complaint",
  image: "/complaint_logo.png",
  imageAlt: "VisitingLink Support & Complaint Resolution",
});

export default function ComplaintPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "File a Complaint", href: "/complaint" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "File a Complaint — VisitingLink",
              description:
                "Raise a concern or file a support complaint with VisitingLink.",
              path: "/complaint",
            })
          ),
        }}
      />
      <ComplaintClient />
    </>
  );
}
