import { LandingPageView, landingMetadata } from "@/components/LandingPageView";
import { landingPages } from "@/content/landing-pages";

const page = landingPages["seo"];

export const metadata = landingMetadata(page);

export default function SeoPage() {
  return <LandingPageView page={page} />;
}
