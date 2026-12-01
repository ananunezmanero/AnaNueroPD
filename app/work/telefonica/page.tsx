import CaseStudyLayout from "@/components/CaseStudyLayout";

export default function TelefonicaPage() {
  return (
    <CaseStudyLayout
      title="Designing a unified multi-platform TV experience across international markets"
      company="TELEFÓNICA · INTERNATIONAL OTT & STB"
      status="NDA Protected · International Product"
      role="Senior Product Designer (Service Design Team)"
      scope="Multi-platform EPG, Concurrency, Monetization & Auth"
      platforms="Set-Top Box · Smart TV · Web · Mobile"
      impact="Unified product experience across Spain, Germany & Brazil"
      nextTitle="Mediaset"
      nextHref="/work/mediaset"
    >
      <section className="py-16 sm:py-24">
        <p className="mono-label">01. Context & constraints</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">One global TV product, multiple markets and devices.</h2>
        <p className="case-copy mt-7">As part of the Service Design team, I design end-to-end roadmap features for an international Set-Top Box and OTT platform (Movistar Plus+ in Spain, alongside deployments in Germany, Brazil, and other markets). Working from product epics and Jira feature specs, the core challenge is creating a single, coherent multi-platform solution that works seamlessly across 10-foot TV interfaces, web, and mobile—while adapting to local market constraints without fragmenting the product.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">02. Reframing the problem</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">End-to-end feature ownership across radically different inputs.</h2>
        <p className="case-copy mt-7">Designing a unified international platform meant translating product requirements into reusable interaction rules that hold up across remote-control (D-pad) navigation and touch/web screens. Across the roadmap, I led the multi-platform design for core user journeys:</p>
        <ul className="case-copy mt-5 list-disc space-y-3 pl-6">
          <li>Multi-Platform EPG Redesign (Flagship): End-to-end discovery, research, and redesign of the Electronic Program Guide across STB, Smart TV, Web, and Mobile.</li>
          <li>Concurrency & Home Zone: Session limits, device conflict resolution, and household network rules.</li>
          <li>Monetization Journeys: Upsell triggers, SVOD subscription flows, and TVOD content rental.</li>
          <li>Authentication & System Feedbacks: Cross-device login/pairing flows and real-time playback/system messaging.</li>
        </ul>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">03. Key decisions & trade-offs</p>
        <div className="mt-8 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] lg:grid-cols-3">
          {[
            ["EVIDENCE / CONTEXT", "The EPG is the heart of the TV experience, yet dense schedules easily overwhelm 10-foot remote navigation. We needed to validate how users orient themselves before committing engineering effort."],
            ["TRADE-OFF", "Static Figma screens couldn't replicate real D-pad focus speed, temporal scanning, or spatial orientation on a living-room screen."],
            ["DECISION / OUTCOME", "Using AI-assisted prototyping, we built 3 functional TV EPG prototypes and tested them in user interviews—validating focus stability and preview hierarchy before final handoff."],
          ].map(([title, copy]) => (
            <div key={title} className="bg-[#FAFAFA] p-6 sm:p-8">
              <p className="mono-label">{title}</p>
              <p className="mt-5 text-sm leading-6 text-[#555555]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">04. System, craft & edge cases</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">AI-accelerated prototyping, accessibility & component documentation.</h2>
        <p className="case-copy mt-7">Within our product workflow, I leverage AI tools directly in my design process to move faster from product specs to validated solutions:</p>
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white">
          <div className="grid gap-3 p-6 sm:grid-cols-4 sm:items-center">
            {[
              "Product Specs (Jira / Epics)",
              "Multi-Platform AI Prototyping (User Testing)",
              "AI Accessibility Verification (WCAG & Screen Readers)",
              "Component Documentation & Handoff",
            ].map((label, index) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-20 flex-1 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-2 text-center text-xs font-semibold">{label}</div>
                {index < 3 && <span className="hidden text-[#767676] sm:block">→</span>}
              </div>
            ))}
          </div>
        </div>
        <p className="case-copy mt-7">This approach allowed us to test multiple interactive EPG concepts with real users across platforms, run automated accessibility checks early, and generate clear component documentation whenever new patterns were introduced to the system.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">05. Impact & retrospective</p>
        <p className="case-copy mt-7">Delivering a unified multi-platform experience across international markets requires balancing global consistency with local realities. By pairing structured user research with rapid AI prototyping and rigorous accessibility checks, we de-risked major roadmap initiatives—like the cross-platform EPG redesign—before development. Confidential flows and prototypes are available in a private interview walkthrough.</p>
        <a href="mailto:hello@ananunez.design?subject=Private Telef%C3%B3nica portfolio walkthrough" className="mt-8 flex min-h-14 items-center justify-between rounded-xl bg-[#111111] px-5 text-sm text-white sm:px-7">Request a private interview walkthrough ↗</a>
      </section>
    </CaseStudyLayout>
  );
}
