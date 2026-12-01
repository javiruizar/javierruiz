import { LandingPageView, landingMetadata } from "@/components/LandingPageView";
import { landingPages } from "@/content/landing-pages";

const page = landingPages["google-business"];

export const metadata = landingMetadata(page);

export default function GoogleBusinessPage() {
  return <LandingPageView page={page} />;
}
