import { LandingPageView, landingMetadata } from "@/components/LandingPageView";
import { landingPages } from "@/content/landing-pages";

const page = landingPages["diseno-web"];

export const metadata = landingMetadata(page);

export default function DisenoWebPage() {
  return <LandingPageView page={page} />;
}
