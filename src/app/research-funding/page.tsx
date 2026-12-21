import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Research Grant Radar | Toba Smart Farming",
  description: "Curated research funding opportunities for smart farming, AI, IoT, sustainable agriculture and climate resilience in Indonesia, Asia and globally.",
  alternates: { canonical: "/research-funding/" },
};

const reviewed = "21 December 2026";
const grants = [
  { name: "SEARCA SAFE GRAINS 2026", region: "Southeast Asia", status: "Open — closing today", deadline: "21 Dec 2026; submission cut-off time/time zone not stated on the official page", funding: "USD 10,000–15,000 institutional; USD 5,000–10,000 individual", fit: "Agricultural innovation piloting, adoption, climate resilience, food security and commercialization.", eligibility: "Institution must be legally established in Southeast Asia; lead proponent must be a Southeast Asian citizen; institution or supported startup/research group must own or support a TRL 6+ innovation and commit to transfer or commercial exploitation. Individual route is for eligible startup founders.", action: "Urgently verify TRL 6 evidence, institutional legal status, commercialization commitment and portal availability. Proposal maximum five pages; CV maximum two pages. Project duration 6–12 months; mandatory acceleration participation.", url: "https://www.searca.org/safe-grains" },
  { name: "ASEAN IVO 2027", region: "ASEAN / Japan", status: "Open", deadline: "8 Jan 2027, 17:00 JST (UTC+9) / 15:00 WIB; revisions accepted only through 7 Jan", funding: "Up to USD 40,000 per project/year; 6–24 months; around five projects selected", fit: "ICT for food, AI-assisted climate control, edge IoT, food security and resilient agricultural sensing.", eligibility: "Project leader's institution must be an ASEAN IVO member; non-members must obtain approved membership before deadline. At least two institutions from two ASEAN countries. Researchers may join at most two projects; leaders of ongoing projects cannot apply.", action: "Prepare certification letters for all members, one-page summary and proposal of up to seven pages. NICT funding excludes personnel costs; funding supports ASEAN-based member institutions only.", url: "https://www.nict.go.jp/en/asean_ivo/2027_Call_for_Proposals.html" },
  { name: "e-ASIA JRP — 16th Call, Agriculture (Food)", region: "Asia", status: "Open", deadline: "31 Mar 2027, 15:00 ICT (UTC+7) / 15:00 WIB; BRIN portal also 17:00 WIB", funding: "BRIN: up to IDR 1 billion per project/year; up to five applications; maximum total project duration three years", fit: "Climate-smart agriculture and resilient crop systems; suitable for tropical CEA only if framed around climate resilience, crop systems and regional food security.", eligibility: "Indonesia: PI must be Indonesian, S3 or S2 actively enrolled in S3, affiliated with an eligible Indonesian entity and have relevant research track record. IT Del is potentially eligible as a legally registered university, subject to BRIN/SEBARIS requirements. Minimum three eligible research teams from three participating countries; participating members are BRIN, JST Japan, MOSTI/ASM Malaysia, NSFC China, NAFOSTED Vietnam and MISTI Cambodia.", action: "Submit identical consortium proposal to BRIN Pendanaan System; Lead PI also emails common application to e-ASIA Secretariat. Confirm institution registration/SEBARIS, institutional approval, CVs, RAB, ethics clearance and partner-country national applications. Budget: personnel max 25%, capital expenditure max 10%; data management plan and RIN deposit required.", url: "https://www.the-easia.org/jrp/pdf/cfp16/official_e-asia_16th-call-guidelines_agriculture.pdf" },
  { name: "BIMA / Kemdiktisaintek — Research and Development 2027", region: "Indonesia", status: "Watchlist — programme announced, specific scheme call not verified", deadline: "General socialization and proposal intake announced for Nov–Dec 2026; exact scheme deadlines not confirmed here", funding: "Scheme-specific; verify current official guide", fit: "Fundamental/applied research, international research partnerships and downstreaming for intelligent control and precision agriculture.", eligibility: "Depends on the individual 2027 scheme, institution and lecturer requirements.", action: "Check current BIMA and Ditjen Risbang announcements; prepare proposal, outputs, methodology and budget without assuming a specific scheme is open.", url: "https://bima.kemdiktisaintek.go.id/" },
  { name: "RIIM Kolaborasi Internasional — BRIN / LPDP (e-ASIA)", region: "Indonesia / Asia", status: "Open — national funding route within e-ASIA 16th Call", deadline: "31 Mar 2027, 17:00 WIB via BRIN Pendanaan System", funding: "Up to IDR 1 billion per project/year; up to five applications; maximum three years", fit: "International collaborative climate-smart agriculture, resilient crop systems and data-driven agricultural technology.", eligibility: "Indonesian PI must be citizen, S3 or S2 actively enrolled in S3, and have relevant track record; eligible Indonesian university/research entity must be legally registered. This is not a separate standalone RIIM call; it is BRIN's national route for e-ASIA.", action: "Follow the e-ASIA Agriculture national annex and BRIN system requirements. Ensure every Indonesian team member confirms participation and both national and joint submissions are complete.", url: "https://pendanaan-risnov.brin.go.id/" },
  { name: "Horizon Europe — HORIZON-CL6-2027-02-FARM2FORK-01", region: "Global / EU", status: "Upcoming — officially listed", deadline: "Opens 20 Apr 2027; deadline 23 Sep 2027", funding: "See topic conditions and EU Funding & Tenders call documents", fit: "Digital innovations increasing agriculture resilience in water- and nutrient-scarce environments.", eligibility: "Check third-country participation and funding eligibility in the specific topic conditions; build a consortium with eligible European partners.", action: "Start partner search and define an added-value work package in digital decision support, resource efficiency or validation.", url: "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/calls-for-proposals?callIdentifier=HORIZON-CL6-2027-02" },
];

export default function ResearchFunding() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <Header locale="en" />
      <main id="main" className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pt-36">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">Research resources / Funding</p>
        <h1 className="font-display mt-3 text-4xl text-forest-deep md:text-6xl">Research Grant Radar</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">Priority calls for research proposals in Indonesia, Asia and beyond, selected for their relevance to intelligent agriculture, AI, IoT and climate resilience.</p>
        <p className="mt-4 text-sm text-muted">Editorial snapshot: {reviewed}. This is not a live funding feed. Status refers to the review date; confirm current deadlines and eligibility on the official portals before applying.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[["3", "Calls open at review"], ["1", "Upcoming calls"], ["1", "Watchlist programmes"]].map(([value,label]) => (
            <div key={label} className="rounded-2xl border border-[var(--line)] bg-white p-5"><p className="font-display text-3xl text-forest-deep">{value}</p><p className="mt-1 text-sm text-muted">{label}</p></div>
          ))}
        </div>
        <h2 className="font-display mt-12 text-3xl text-forest-deep">Priority opportunities</h2>
        <p className="mt-2 text-muted">Active calls are listed first, followed by announced and watchlist programmes. Research fit is an editorial suggestion, not a funding guarantee.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {grants.map(g => (
            <article key={g.name} className="flex flex-col rounded-3xl border border-[var(--line)] bg-white p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-deep">{g.region}</p>
                <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-semibold text-forest-deep">{g.status}</span>
              </div>
              <h3 className="font-display mt-4 text-2xl text-forest-deep">{g.name}</h3>
              <dl className="mt-4 space-y-3 text-sm leading-6 text-muted">
                {[["Deadline / timing",g.deadline],["Funding",g.funding],["Research fit",g.fit],["Eligibility",g.eligibility],["Next step",g.action]].map(([label,value]) => (
                  <div key={label}><dt className="font-semibold text-forest-deep">{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <div className="mt-auto pt-6"><a href={g.url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white">Official call / programme portal ↗</a></div>
            </article>
          ))}
        </div>
        <section className="mt-12 rounded-3xl border border-[var(--line)] bg-white p-7">
          <h2 className="font-display text-3xl text-forest-deep">Research directions</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[["Intelligent control","Safe reinforcement learning for energy-efficient tropical controlled-environment agriculture."],["Digital agriculture","Weather stations, satellite observations and AI for climate-resilient farming."],["Resilient IoT","Secure distributed sensing and anomaly detection for agricultural cyber-physical systems."]].map(([title,description]) => <div key={title}><h3 className="font-semibold text-forest-deep">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{description}</p></div>)}
          </div>
          <a href="/collaboration/" className="mt-6 inline-block font-semibold text-teal-deep underline">Explore research collaboration</a>
        </section>
      </main>
      <Footer locale="en" />
    </div>
  );
}
