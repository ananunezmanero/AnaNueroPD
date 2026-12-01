import CaseStudyLayout from "@/components/CaseStudyLayout";

export default function SorbosPage() {
  return (
    <CaseStudyLayout
      title="Connecting wholesale and direct-to-consumer commerce"
      company="Sorbos · Global B2B & D2C E-Commerce"
      status="Live product"
      role="Senior Product Designer"
      scope="B2B wholesale & D2C retail journeys"
      platforms="E-commerce · International"
      impact="Two commerce funnels in one brand experience"
      liveUrl="https://wearesorbos.com/"
      nextTitle="Zapi TV"
      nextHref="/work/zapi-tv"
    >
      <section className="py-16 sm:py-24">
        <p className="mono-label">01. Context & constraints</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">One product, two very different buying needs.</h2>
        <p className="case-copy mt-7">Sorbos serves both businesses buying wholesale and individual customers shopping direct. The experience needs to make both routes easy to find while keeping product discovery and the brand experience coherent across an international e-commerce audience.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">02. Reframing the problem</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Make the right buying journey obvious from the start.</h2>
        <p className="case-copy mt-7">Rather than force wholesale buyers and retail customers through the same purchase path, the experience separates their intent early. Each audience can follow a journey suited to how they buy, without losing the connection to the same Sorbos product range and brand.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">03. Key decisions & trade-offs</p>
        <div className="mt-8 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] lg:grid-cols-3">
          {[
            ["Audience", "Wholesale buyers and individual customers arrive with different order needs."],
            ["Trade-off", "A single generic funnel would simplify the structure but obscure the relevant route for each audience."],
            ["Decision", "Present distinct B2B and D2C paths while keeping product and brand discovery connected."],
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
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Two funnels, clearly connected.</h2>
        <div className="mt-8 grid gap-4 rounded-xl border border-[#E5E5E5] bg-white p-6 sm:grid-cols-2 sm:p-10">
          <div className="rounded-lg border border-[#E5E5E5] p-6">
            <p className="mono-label">B2B · Wholesale</p>
            <p className="mt-5 text-sm font-medium">Product discovery <span aria-hidden="true">→</span> Wholesale enquiry <span aria-hidden="true">→</span> Order</p>
          </div>
          <div className="rounded-lg border border-[#E5E5E5] p-6">
            <p className="mono-label">D2C · Retail</p>
            <p className="mt-5 text-sm font-medium">Browse <span aria-hidden="true">→</span> Product details <span aria-hidden="true">→</span> Cart & checkout</p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">05. Impact & retrospective</p>
        <p className="case-copy mt-7">The product brings B2B wholesale and D2C retail together without treating them as the same transaction. The core design principle is to make the customer’s intent legible early, then give each audience a focused route to the next step.</p>
      </section>
    </CaseStudyLayout>
  );
}
