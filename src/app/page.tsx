import HomeClient from "./HomeClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "VisitingLink — Technology & Digital Solutions | Web Development, Design & Custom Software",
  absoluteTitle: true,
  description:
    "VisitingLink is a technology and digital solutions company specialising in custom web development, UI/UX and graphic design, CRM and business software, web applications, and AI-powered automation for growing businesses.",
  path: "/",
  image: "/Hero-idea.png",
  imageAlt: "VisitingLink — Technology & Digital Solutions",
  imageWidth: 1200,
  imageHeight: 630,
});

export default function HomePage() {
  return <HomeClient />;
}
