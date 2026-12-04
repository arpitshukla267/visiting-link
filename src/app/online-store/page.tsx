import OnlineStoreClient from "./OnlineStoreClient";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  title: "Get Your Online Store — 100% Owned, On Your Server",
  description:
    "Launch an affordable, high-converting online store hosted on your own server. Full control without developers, zero platform cuts, Store Magic Links for IG/FB/X ads, and seamless payment gateways.",
  path: "/online-store",
  image: "/online_store.png",
  imageAlt: "Get Your Online Store with VisitingLink",
  imageWidth: 1200,
  imageHeight: 630,
});

export default function OnlineStoreRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Online Store", href: "/online-store" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Get Your Online Store — VisitingLink",
              description:
                "Launch an affordable, high-converting online store hosted on your own server with full control.",
              path: "/online-store",
            })
          ),
        }}
      />
      <OnlineStoreClient />
    </>
  );
}
