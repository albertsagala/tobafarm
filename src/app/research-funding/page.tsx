import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Research Grant Radar | Toba Smart Farming",
  description: "Curated research funding opportunities for smart farming, AI, IoT, sustainable agriculture and climate resilience in Indonesia, Asia and globally.",
  alternates: { canonical: "/research-funding/" },
};

const reviewed = "28 December 2026";
const grants = [
  { name: "ASEAN IVO 2027", region: "ASEAN / Japan", status: "Open", deadline: "8 Jan 2027; 15:00 WIB / 17:00 JST (UTC+9)", funding: "Up to USD 40,000 per project/year; 6–24 months; approximately five projects", fit: "ICT for food, AI-assisted climate control, edge IoT, food security and resilient agricultural sensing.", eligibility: "Project leader's institution must be an ASEAN IVO member or obtain approved membership before the deadline. At least two institutions from two ASEAN countries are required. Check the current NICT call rules for leader/project participation limits.", action: "Urgently secure partner institutions and certification letters; prepare the one-page summary and proposal (maximum seven pages). NICT funding excludes personnel costs. Submit through the official ASEAN IVO portal.", url: "https://www.nict.go.jp/en/asean_ivo/2027_Call_for_Proposals.html" },
  { name: "e-ASIA JRP — 16th Call, Agriculture (Food)", region: "Asia", status: "Open", deadline: "31 Mar 2027, 15:00 ICT (UTC+7) / 15:00 WIB; BRIN national submission deadline 17:00 WIB", funding: "BRIN national route: up to IDR 1 billion per project/year; maximum three years; up to five Indonesian applications", fit: "Climate-smart agriculture and resilient crop systems; position tropical CEA as a climate-resilient crop production system with measurable food, water, nutrient and energy outcomes.", eligibility: "For Indonesia, PI must be an Indonesian citizen, hold a PhD or hold an S2 while actively enrolled in a doctoral programme, have relevant track record and be affiliated with an eligible Indonesian institution. Institutional legal status and BRIN/SEBARIS registration must be confirmed. Consortium requires at least three eligible teams from three participating countries.", action: "Develop the joint proposal with partners from participating countries; submit the national application through BRIN and the common application to the e-ASIA Secretariat. Confirm partner-country national deadlines, institutional approvals, budget rules and data management requirements against the official guidelines.", url: "https://www.the-easia.org/jrp/pdf/cfp16/official_e-asia_16th-call-guidelines_agriculture.pdf" },
  { name: "SEARCA Agri-Innovator Program (AIP) 2027", region: "Southeast Asia", status: "Open — competitive training grant; not a research project grant", deadline: "7 Jan 2027 for training-grant applicants; 15 Jan 2027 for fee-paying applicants", funding: "Limited competitive training grants subsidize programme fees; no research-project budget stated", fit: "Technology transfer, commercialization readiness, IP/licensing, market validation and university-industry engagement for agricultural technologies.", eligibility: "Universities/HEIs, preferably through TTOs. R&D/inventor representative must be directly involved in university-originated technology at TRL 4 or higher with a clear commercial application. Training grants are limited to citizens of SEAMEO member countries employed regularly by government/public agencies; other applicants may apply as fee-paying participants.", action: "Private-university staff should not assume eligibility for the subsidized grant. Check whether IT Del can nominate aligned TTO and R&D representatives; prepare CV, nomination, commitment and TRL questionnaire.", url: "https://www.searca.org/events/training/2027/aip" },
  { name: "BIMA / Kemdiktisaintek — Research and Development 2027", region: "Indonesia", status: "Watchlist — specific 2027 scheme call not verified", deadline: "No verified open scheme deadline found in this review", funding: "Scheme-specific; consult the current official guide", fit: "Fundamental/applied research, doctoral research, international partnerships and downstreaming for intelligent control and precision agriculture.", eligibility: "Depends on the specific 2027 scheme, lecturer status, institution accreditation/eligibility and team composition.", action: "Monitor BIMA's current Call for Proposal and prepare a scheme-specific concept only after the official 2027 guide and submission window are published.", url: "https://bima.kemdiktisaintek.go.id/" },
  { name: "RIIM Kolaborasi Internasional — BRIN / LPDP (e-ASIA route)", region: "Indonesia / Asia", status: "Open — national funding route linked to e-ASIA, not a separate call", deadline: "31 Mar 2027, 17:00 WIB via BRIN Pendanaan System; check national instructions", funding: "Up to IDR 1 billion per project/year; maximum three years under the Agriculture call's Indonesian funding modality", fit: "International collaborative climate-smart agriculture, resilient crop systems and data-driven agricultural technology.", eligibility: "Indonesian PI eligibility and institutional requirements are governed by the BRIN national annex. This entry is the national funding route for the e-ASIA call and must not be counted as a separate independent competition.", action: "Follow the BRIN national guideline and e-ASIA Agriculture call guideline together; complete both national and joint submissions and confirm institutional registration.", url: "https://pendanaan-risnov.brin.go.id/" },
  { name: "Horizon Europe — HORIZON-CL6-2027-02-FARM2FORK-01", region: "Global / EU", status: "Upcoming — officially listed", deadline: "Opens 20 Apr 2027; deadline 23 Sep 2027 at 17:00 Brussels local time", funding: "Indicative EU contribution around EUR 6 million per project; topic budget EUR 12 million; approximately two projects", fit: "Digital innovations increasing agricultural resilience in water- and nutrient-scarce environments.", eligibility: "Build an international consortium and check third-country participation and funding eligibility in the topic conditions. Indonesia-based entities should confirm their funding status and role with the coordinator/National Contact Point.", action: "Begin partner search and define a distinct work package in digital decision support, resource efficiency or tropical validation. An Enterprise Europe Network partner-search profile is available for this topic.", url: "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/topic-details/HORIZON-CL6-2027-02-FARM2FORK-01" },
  { name: "SEARCA SAFE GRAINS 2026", region: "Southeast Asia", status: "Closed — application period ended 21 Dec 2026", deadline: "Closed 21 Dec 2026; no longer accepting applications for this round", funding: "USD 10,000–15,000 institutional; USD 5,000–10,000 individual", fit: "Agricultural innovation piloting, adoption, climate resilience, food security and commercialization.", eligibility: "The round required Southeast Asian institutional/individual eligibility and evidence of technology readiness and adoption/commercialization potential.", action: "Do not submit to the 2026 round. Monitor SEARCA for the next SAFE GRAINS/GRAINS cycle.", url: "https://www.searca.org/safe-grains" },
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
          {[["2", "Research calls open at review"], ["1", "Upcoming calls"], ["1", "Watchlist programmes"]].map(([value,label]) => (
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
