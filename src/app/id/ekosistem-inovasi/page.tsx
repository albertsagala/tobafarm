import type {Metadata} from "next";
import {InnovationHub} from "@/components/InnovationHub";
import {ecosystemPath} from "@/lib/innovation";
export const metadata:Metadata={title:"Ekosistem Inovasi",description:"Jelajahi inisiatif teknologi pertanian, laboratorium teknik, dan sumber daya riset TobaFarm dengan kesiapan dan akses terdokumentasi.",alternates:{canonical:ecosystemPath("id"),languages:{en:ecosystemPath("en"),id:ecosystemPath("id")}}};
export default function Page(){return <InnovationHub locale="id"/>}
