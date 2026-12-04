import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionsClient from "@/components/solutions/SolutionsClient";
import {
  SOLUTIONS,
  SOLUTION_KEYS,
  type SolutionKey,
} from "@/data/solutionsData";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

// teeno pages build time pe ban jayenge, baaki slug par 404
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_KEYS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = SOLUTIONS[slug as SolutionKey];
  if (!d) return {};

  return createPageMetadata({
    title: `${d.name} — ${d.category}`,
    description: d.hero.text,
    path: `/solutions/${slug}`,
    image: d.hero.image,
    imageAlt: d.hero.imageAlt,
    imageWidth: 1200,
    imageHeight: 630,
  });
}

export default async function SolutionRoute({ params }: Props) {
  const { slug } = await params;
  if (!SOLUTION_KEYS.includes(slug as SolutionKey)) notFound();
  const d = SOLUTIONS[slug as SolutionKey];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Solutions", href: "/services" },
              { name: d.name, href: `/solutions/${slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: `${d.name} — VisitingLink`,
              description: d.hero.text,
              path: `/solutions/${slug}`,
            })
          ),
        }}
      />
      <SolutionsClient type={slug as SolutionKey} />
    </>
  );
}
