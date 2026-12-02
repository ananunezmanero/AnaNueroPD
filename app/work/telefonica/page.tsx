import CaseStudyLayout from "@/components/CaseStudyLayout";

const diagnosisPillars = [
  ["Structural Root Causes", "Auditing historical usability feedback across international apps revealed that the main friction wasn't cosmetic—it stemmed from data latency and fragmented states across views."],
  ["Cross-Market Constraints", "Consolidated global UX standards, strict accessibility mandates (WCAG 2.2 AA / EAA), and diverse remote-control hardware into a single component state machine."],
  ["Competitive Benchmarking", "Evaluated leading global streaming platforms across six heuristic dimensions (Orientation, Scanning, Time Control, Action, Filtering, and Feedback) to define mobile and TV best practices."],
] as const;

const architectureLayers = [
  ["01", "Layer 01 · Data Foundation", "Canonical channel lineup, multi-day forward & reverse catch-up timelines, resilient zero-trap fallback states."],
  ["02", "Layer 02 · Core Experience", 'Anchored "Now" timeline, proportional live cells, expanded focus state (no intermediate screens), 1-gesture subset filtering.'],
  ["03", "Layer 03 · Multi-Platform System", "Instant zapping feel, high-framerate virtualized grid, WCAG 2.2 AA & audio-description support across form factors."],
] as const;

const prototypeVariants = [
  ["Variant A · Top PIP + Transient Toast", "Validated strong focus orientation, but top-right preview competed visually with the upper grid and transient remote-shortcut hints went unnoticed."],
  ["Variant B · Bottom PIP + Fixed Header Filter (Selected Pattern)", 'Muted bottom preview preserved "audio anchoring" to the live broadcast without stealing grid attention, while a persistent header filter entry proved clearest—replacing complex filter modals users rejected.'],
  ["Variant C · Side PIP + Bottom Tooltip", "Users praised the natural horizontal reading flow of the right-hand preview, but it sacrificed future timeline visibility—critical for checking upcoming overlaps."],
] as const;

const tradeoffs = [
  ["Zero Intermediate Screens", "Expanded focus cells provide title, live progress, and metadata at first glance—enabling direct playback without detours."],
  ["Spoiler-Safe Sports Logic", 'Routine live shows launch directly into live broadcast, while live sports require spoiler-aware entry options ("watch from start").'],
  ["Retiring Redundant Views", 'Usability testing confirmed a separate "Now/Next" view was redundant once the main grid anchored clearly on "Now" with live progress bars.'],
] as const;

const roadmapFeatures = [
  ["Multi-Platform EPG & Continuous Timeline", "Unifying Grid, Mini-guide & Reverse EPG across TV, Web & Mobile"],
  ["Concurrency & Household Rules", "Session limits, device conflict resolution & non-blocking playback recovery"],
  ["Monetization & Upsell", "SVOD subscription journeys & TVOD rental flows with consistent parental PIN enforcement"],
  ["Cross-Device Auth & System Feedback", "Frictionless TV pairing/login flows and explicit playback/network states"],
] as const;

export default function TelefonicaPage() {
  return (
    <CaseStudyLayout
      title="Designing a unified multi-platform TV experience across international markets"
      company="TELEFÓNICA · INTERNATIONAL OTT & STB"
      status="NDA Protected · International Product"
      role="Senior Product Designer (Service Design Team)"
      scope="Multi-Platform EPG Redesign, Concurrency, Monetization & Auth"
      platforms="Set-Top Box · Smart TV · Web · Mobile"
      impact="Unified multi-device TV experience across international deployments"
      nextTitle="Mediaset"
      nextHref="/work/mediaset"
    >
      <section className="py-16 sm:py-24">
        <p className="mono-label">01. Context & Diagnosis</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">The EPG isn’t explored. It’s read and decided.</h2>
        <p className="case-copy mt-7">As part of the Service Design team for a global Set-Top Box and OTT platform operating across multiple international markets, I led the multi-platform redesign of the Electronic Program Guide (EPG) alongside core product journeys (concurrency limits, SVOD/TVOD monetization, authentication, and system feedback).</p>
        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {diagnosisPillars.map(([title, copy]) => (
            <article key={title} className="rounded-xl border border-[#292929] bg-[#0B0B0B] p-6 text-[#F4F1EA]">
              <p className="mono-label text-[#AAA79F]">{title}</p>
              <p className="mt-5 text-sm leading-6 text-[#D0CDC6]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">02. Architectural Reframing</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">A single component across six screen contexts—built in three layers.</h2>
        <p className="case-copy mt-7">Instead of treating Grid, Now/Next, Mini-guide, and Zapping as separate screens—or designing disconnected device layouts—we unified them as states of a single component governed by explicit adaptation rules across TV (10-foot D-pad), Web (pointer hover), and Mobile (continuous past-to-future touch timeline).</p>
        <div className="mt-8 overflow-hidden rounded-xl border border-[#292929] bg-[#0B0B0B] p-5 text-[#F4F1EA] sm:p-8">
          <div className="grid gap-3">
            {architectureLayers.map(([number, title, copy], index) => (
              <div key={number}>
                <article className="grid gap-3 rounded-lg border border-[#333333] bg-[#151515] p-5 sm:grid-cols-[220px_1fr] sm:items-center">
                  <div>
                    <p className="mono-label text-[#8F9B8C]">{number} / SYSTEM LAYER</p>
                    <h3 className="mt-2 text-sm font-semibold">{title}</h3>
                  </div>
                  <p className="text-sm leading-6 text-[#C0BDB6]">{copy}</p>
                </article>
                {index < architectureLayers.length - 1 && <div className="py-1 text-center text-[#8F9B8C]" aria-hidden="true">↓</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">03. AI-Accelerated Prototyping & Lab Validation</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Validating 3 interactive EPG prototypes in user interviews before handoff.</h2>
        <p className="case-copy mt-7">Static design frames cannot replicate 10-foot D-pad focus speed, temporal scanning, or background audio continuity. Using AI-assisted prototyping workflows, we built 3 functional TV prototypes and tested them in moderated user sessions to resolve key layout trade-offs:</p>
        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {prototypeVariants.map(([title, copy], index) => (
            <article key={title} className={`rounded-xl border p-6 text-[#F4F1EA] ${index === 1 ? "border-[#73806E] bg-[#121812]" : "border-[#292929] bg-[#0B0B0B]"}`}>
              <p className="mono-label text-[#AAA79F]">PROTOTYPE 0{index + 1}</p>
              <h3 className="mt-5 text-base font-semibold leading-6">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-[#C0BDB6]">{copy}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-12 text-xl font-semibold tracking-[-0.03em]">Three key UX trade-offs resolved</h3>
        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          {tradeoffs.map(([title, copy]) => (
            <article key={title} className="rounded-xl border border-[#E5E5E5] p-6">
              <p className="mono-label">{title}</p>
              <p className="mt-4 text-sm leading-6 text-[#555555]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">04. End-to-End Roadmap Scope & AI Workflow</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Multi-platform feature ownership & AI-supported craft.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {roadmapFeatures.map(([title, copy], index) => (
            <article key={title} className="rounded-xl border border-[#E5E5E5] p-6">
              <p className="mono-label">0{index + 1} / ROADMAP FEATURE</p>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#555555]">{copy}</p>
            </article>
          ))}
        </div>
        <p className="case-copy mt-7">Throughout delivery, AI tools accelerated multi-platform interactive prototyping, early WCAG 2.2 AA / screen-reader accessibility checks, and automated documentation of new design-system components.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">05. Impact & Retrospective</p>
        <p className="case-copy mt-7">By grounding the redesign in cross-market heuristic analysis, architectural simplification, and iterative user testing with interactive prototypes, we shifted the product from cosmetic grid tweaks to a resilient, accessible multi-platform system—reducing navigation friction and de-risking engineering delivery. Anonymized flows and interactive prototypes can be discussed in a private interview walkthrough.</p>
        <a href="mailto:ana.nunez.manero@gmail.com?subject=Private%20interview%20walkthrough" className="mt-8 flex min-h-14 items-center justify-between rounded-xl bg-[#111111] px-5 text-sm text-white sm:px-7">Request a private interview walkthrough ↗</a>
      </section>
    </CaseStudyLayout>
  );
}
