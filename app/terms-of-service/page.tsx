import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages["terms-of-service"];

export const metadata = getInformationMetadata(page);

export default function TermsOfServicePage() {
  return <InformationPage page={page} />;
}
