import type {Metadata} from "next";
import {EditorialHub} from "@/components/EditorialHub";
import {editorialPath} from "@/lib/editorial";
export const metadata:Metadata={title:"Articles, Tutorials & Insights",description:"Browse TobaFarm technical articles, research notes and activities.",alternates:{canonical:editorialPath("en"),languages:{en:editorialPath("en"),id:editorialPath("id")}}};
export default function Page(){return <EditorialHub locale="en"/>}
