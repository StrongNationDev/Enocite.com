import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages["privacy-policy"];

export const metadata = getInformationMetadata(page);

export default function PrivacyPolicyPage() {
  return <InformationPage page={page} />;
}
