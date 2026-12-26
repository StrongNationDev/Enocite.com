import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages["how-it-works"];

export const metadata = getInformationMetadata(page);

export default function HowItWorksPage() {
  return <InformationPage page={page} />;
}
