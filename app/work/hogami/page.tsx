import CaseStudyLayout from "@/components/CaseStudyLayout";

export default function HogamiPage() {
  return (
    <CaseStudyLayout
      title="Reducing friction in a two-sided home-services marketplace"
      company="Leroy Merlin · Hogami"
      status="In production · Live product"
      role="Senior Product Designer"
      scope="End-to-end booking & pro matching"
      platforms="Responsive web · Mobile"
      impact="A clearer route from need to booking"
      liveUrl="https://hogami.leroymerlin.es/"
      nextTitle="Evolver"
      nextHref="/work/evolver"
    >
      <section className="py-16 sm:py-24"><p className="mono-label">01. Context & constraints</p><h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Hiring a professional is a high-stakes decision.</h2><p className="case-copy mt-7">Hogami connects homeowners with vetted home-improvement professionals. The difficult part was not simply filling a form: customers needed confidence, professionals needed qualified leads, and the marketplace had to keep both sides moving through an uncertain workflow. Scope covered the full lifecycle—from describing a job, comparing offers and choosing a professional, through confirmation, execution and review.</p></section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24"><p className="mono-label">02. Reframing the problem</p><h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">The task was not “find a worker.” It was “make a considered hire.”</h2><p className="case-copy mt-7">I reframed the experience around progressive commitment. Early questions should help customers describe the problem without asking for impossible certainty. Later, the interface should surface enough evidence—availability, scope, price and professional context—to reduce anxiety before the first real commitment.</p></section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24"><p className="mono-label">03. Key decisions & trade-offs</p><div className="mt-8 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] lg:grid-cols-3">
        {[["Evidence / context", "Customers arrived with different levels of detail; rigid forms created abandonment."], ["Trade-off", "Collecting less information increased uncertainty for professionals."], ["Decision / outcome", "Introduced progressive, optional detail capture and translated the brief into a usable professional request."]].map(([title,copy]) => <div key={title} className="bg-[#FAFAFA] p-6 sm:p-8"><p className="mono-label">{title}</p><p className="mt-5 text-sm leading-6 text-[#555555]">{copy}</p></div>)}
      </div></section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24"><p className="mono-label">04. System, craft & edge cases</p><h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">One workflow, many states.</h2><div className="mt-8 grid overflow-hidden rounded-xl border border-[#E5E5E5] bg-white lg:grid-cols-[1fr_240px]"><div className="flex min-h-[300px] items-center p-8"><div className="flex w-full flex-wrap items-center justify-center gap-3 text-xs"><b className="rounded-lg border border-[#D8D8D8] bg-[#FAFAFA] px-4 py-3">Request</b><span>→</span><b className="rounded-lg border border-[#D8D8D8] bg-[#FAFAFA] px-4 py-3">Matching</b><span>→</span><b className="rounded-lg border border-[#D8D8D8] bg-[#FAFAFA] px-4 py-3">Quotes</b><span>→</span><b className="rounded-lg border border-[#111111] bg-[#111111] px-4 py-3 text-white">Booking</b></div></div><div className="border-t border-[#E5E5E5] p-6 lg:border-l lg:border-t-0"><p className="mono-label">States covered</p><ul className="mt-4 space-y-3 text-sm text-[#555555]"><li>Incomplete request</li><li>Professionals unavailable</li><li>Quote comparison</li><li>Cancellation & follow-up</li></ul></div></div></section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24"><p className="mono-label">05. Impact & retrospective</p><p className="case-copy mt-7">The result was a more legible marketplace journey that balanced marketplace liquidity with buyer confidence. The strongest lesson was to treat uncertainty as a design material: every missing detail, no-response state and unexpected price is an opportunity to explain what happens next. The final system gave customers a clearer decision path while keeping professionals focused on actionable requests.</p></section>
    </CaseStudyLayout>
  );
}
