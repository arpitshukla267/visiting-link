import type { Metadata } from "next";

export const SITE_URL = "https://visitinglink.com";
export const SITE_NAME = "VisitingLink";

export interface PageMetadataOptions {
  /** Page title (without site suffix unless `absoluteTitle` is true) */
  title: string;
  /** Pass true to bypass the `%s | VisitingLink` template from root layout */
  absoluteTitle?: boolean;
  description: string;
  /** Route path starting with `/`, e.g. `/` or `/about` */
  path: string;
  /** OpenGraph / Twitter image path or absolute URL. Defaults to `/logo.png`. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Generates consistent SEO metadata including canonical URL, OpenGraph,
 * and Twitter Card tags so every route has complete share & search metadata.
 */
export function createPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  image = "/logo.png",
  imageAlt = "VisitingLink — Technology & Digital Solutions",
  imageWidth = 512,
  imageHeight = 512,
  keywords,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle = absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const isDefaultLogo = image === "/logo.png";

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url: canonicalUrl,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: isDefaultLogo ? 512 : imageWidth,
          height: isDefaultLogo ? 512 : imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: isDefaultLogo ? "summary" : "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
