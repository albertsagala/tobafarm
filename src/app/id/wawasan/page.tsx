import type {Metadata} from "next";
import {EditorialHub} from "@/components/EditorialHub";
import {editorialPath} from "@/lib/editorial";
export const metadata:Metadata={title:"Artikel, Tutorial & Wawasan",description:"Katalog artikel teknis, catatan riset, dan kegiatan TobaFarm.",alternates:{canonical:editorialPath("id"),languages:{en:editorialPath("en"),id:editorialPath("id")}}};
export default function Page(){return <EditorialHub locale="id"/>}
