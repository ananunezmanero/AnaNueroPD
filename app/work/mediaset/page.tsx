import CaseStudyLayout from "@/components/CaseStudyLayout";

const editorialPillars = [
  [
    "Cross-Border OTT Convergence (Mitele → Mediaset Infinity)",
    "Partnered with the Italian team to transition Spain’s legacy Mitele service into Mediaset Infinity, aligning architecture, user journeys, and product capabilities into a unified international streaming experience.",
  ],
  [
    "Internal Newsroom & Video Publishing CMS",
    "Owned the B2B operational tools enabling journalists to publish breaking articles across digital portals and video editors to ingest, curate, and distribute live/on-demand content to the OTT apps.",
  ],
  [
    "Editorial Innovation & AI Integration",
    "Drove new capabilities inside the editorial suite—including AI-assisted publishing workflows and high-impact Special Articles: interactive, infographic-rich landing formats beyond standard news templates.",
  ],
] as const;

const editorialStages = [
  ["AI-Assisted Editorial Tools", "Automated tagging, summaries & publishing acceleration"],
  ["Rich Special Articles Engine", "Modular landing-style storytelling with custom infographics & embeds"],
  ["OTT Video & Metadata Ingestion", "Unified catalog publishing pipeline for live & on-demand assets"],
] as const;

const decisions = [
  [
    "Unifying Mitele into Mediaset Infinity Without Disrupting Habits",
    "Migrating an established local streaming audience to a shared international platform required balancing architectural standardization with Italy against familiar local content discovery—live TV, reality shows, and catch-up—so users felt an upgrade rather than friction.",
  ],
  [
    "Modular Special Articles Over One-Off Dev Bottlenecks",
    "Journalists wanted magazine-style, infographic-rich landing pages for major stories without waiting on custom frontend development each time. We defined reusable modular blocks inside the CMS so editorial teams could build high-impact visual stories autonomously.",
  ],
  [
    "Practical AI Where Editors Lose the Most Time",
    "Rather than adding novelty AI features, we prioritized integrating AI directly into repetitive newsroom bottlenecks—helping editors structure metadata, drafts, and content distribution faster under breaking-news pressure.",
  ],
] as const;

export default function MediasetPage() {
  return (
    <CaseStudyLayout
      dark
      eyebrow="MEDIASET · BROADCAST & OTT ECOSYSTEM · CASE STUDY"
      title="Bridging newsroom publishing tools and cross-border OTT convergence (Mitele to Mediaset Infinity)"
      company="Mediaset"
      status="Product Ownership · International Convergence"
      role="Product Owner (Digital Publishing & OTT)"
      scope="Internal Editorial CMS, AI Workflows, Rich Special Articles & Mitele → Infinity Migration"
      platforms="Internal B2B Web CMS · OTT Apps (iOS, Android, Smart TV, Web)"
      impact="Unified cross-border streaming platform (Spain × Italy) & faster editorial publishing"
      nextTitle="Telefónica"
      nextHref="/work/telefonica"
    >
      <section className="py-16 sm:py-24">
        <p className="mono-label">01. Context & Dual-Ecosystem Scope</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          One media ecosystem, two critical fronts: how stories are built and how millions watch them.
        </h2>
        <p className="case-copy mt-7">
          At Mediaset, I worked as a Product Owner across the end-to-end digital media value chain—owning the internal publishing platform used daily by journalists and video editors across Mediaset’s digital outlets, while collaborating closely with the Italian product and engineering teams on the consumer OTT platform.
        </p>
        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {editorialPillars.map(([title, copy]) => (
            <article key={title} className="rounded-xl border border-[#1A1A1A] p-6">
              <h3 className="mono-label text-[#AAA79F]">{title}</h3>
              <p className="mt-5 text-sm leading-6 text-[#C0BDB6]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1A1A1A] py-16 sm:py-24">
        <p className="mono-label">02. System Architecture</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          From newsroom creation to unified multi-country streaming.
        </h2>
        <p className="case-copy mt-7">
          Working at the intersection of B2B editorial operations and consumer OTT gave me a holistic view of how metadata, video assets, and editorial formats flow from creation to the viewer’s screen:
        </p>

        <div className="mt-8 rounded-xl border border-[#1A1A1A] p-4 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="mono-label text-[#D0CDC6]">Tier 1 · B2B Editorial & Publishing Suite</h3>
            <span className="text-xs text-[#8F9B8C]">Journalists & Editors</span>
          </div>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {editorialStages.map(([title, copy], index) => (
              <article key={title} className="relative rounded-lg border border-[#292929] bg-[#101010] p-5">
                <span className="mono-label text-[#8F9B8C]">0{index + 1}</span>
                <h4 className="mt-4 text-sm font-semibold leading-6">{title}</h4>
                <p className="mt-3 text-sm leading-6 text-[#AAA79F]">{copy}</p>
              </article>
            ))}
          </div>

          <div className="py-5 text-center text-[#8F9B8C]" aria-hidden="true">↓ Publishing pipeline · Shared content & metadata ↓</div>

          <div className="rounded-lg border border-[#292929] bg-[#101010] p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="mono-label text-[#D0CDC6]">Tier 2 · Consumer OTT Convergence</h3>
              <span className="text-xs text-[#8F9B8C]">Spain × Italy</span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1.2fr] md:items-stretch">
              <div className="rounded-md border border-[#292929] p-4">
                <p className="mono-label">Legacy Mitele</p>
                <p className="mt-3 text-sm text-[#AAA79F]">Spanish catalog & established viewing habits</p>
              </div>
              <span className="flex items-center justify-center text-[#8F9B8C]" aria-hidden="true">+</span>
              <div className="rounded-md border border-[#292929] p-4">
                <p className="mono-label">Mediaset Infinity (Italy)</p>
                <p className="mt-3 text-sm text-[#AAA79F]">International product foundation & capabilities</p>
              </div>
              <span className="flex items-center justify-center text-[#8F9B8C]" aria-hidden="true">→</span>
              <div className="rounded-md border border-[#6C6758] bg-[#151512] p-4">
                <p className="mono-label text-[#D5AF7D]">Converged into</p>
                <p className="mt-3 text-sm font-semibold">Unified Mediaset Infinity Experience</p>
                <p className="mt-2 text-xs leading-5 text-[#AAA79F]">Shared product foundation, cross-market brand consistency & multi-device parity</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1A1A1A] py-16 sm:py-24">
        <p className="mono-label">03. Key Product Decisions & Trade-offs</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Balancing editorial speed, visual storytelling, and international alignment.
        </h2>
        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {decisions.map(([title, copy], index) => (
            <article key={title} className="rounded-xl border border-[#1A1A1A] p-6 sm:p-7">
              <p className="mono-label text-[#8F9B8C]">DECISION 0{index + 1}</p>
              <h3 className="mt-4 text-base font-semibold leading-6">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-[#C0BDB6]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1A1A1A] py-16 sm:py-24">
        <p className="mono-label">04. Impact & Retrospective</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          A stronger foundation for both newsroom agility and international streaming.
        </h2>
        <p className="case-copy mt-7">
          Operating as a Product Owner across internal editorial tools and consumer OTT reinforced a core conviction I bring to every product role: great user-facing experiences depend on clean operational workflows behind the scenes. Aligning Spain and Italy around Mediaset Infinity—while equipping journalists with modular storytelling formats and AI-assisted tools—created a scalable product foundation across the group.
        </p>
      </section>
    </CaseStudyLayout>
  );
}
