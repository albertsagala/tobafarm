import type {Metadata} from "next";
import {InnovationHub} from "@/components/InnovationHub";
import {ecosystemPath} from "@/lib/innovation";
export const metadata:Metadata={title:"Innovation Ecosystem",description:"Explore TobaFarm agricultural technology initiatives, engineering labs, and research resources with documented readiness and access.",alternates:{canonical:ecosystemPath("en"),languages:{en:ecosystemPath("en"),id:ecosystemPath("id")}}};
export default function Page(){return <InnovationHub locale="en"/>}
