import InformationPage from "@/components/information-page";
import {
  getInformationMetadata,
  informationPages,
} from "@/lib/information-content";

const page = informationPages["our-approach"];

export const metadata = getInformationMetadata(page);

export default function OurApproachPage() {
  return <InformationPage page={page} />;
}
