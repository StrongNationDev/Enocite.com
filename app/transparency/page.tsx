import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages.transparency;

export const metadata = getInformationMetadata(page);

export default function TransparencyPage() {
  return <InformationPage page={page} />;
}
