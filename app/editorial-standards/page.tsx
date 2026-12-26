import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages["editorial-standards"];

export const metadata = getInformationMetadata(page);

export default function EditorialStandardsPage() {
  return <InformationPage page={page} />;
}
