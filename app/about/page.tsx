import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages.about;

export const metadata = getInformationMetadata(page);

export default function AboutPage() {
  return <InformationPage page={page} />;
}
