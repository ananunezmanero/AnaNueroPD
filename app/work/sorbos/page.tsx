import CaseStudyLayout from "@/components/CaseStudyLayout";

const challenges = [
  [
    "Overcoming Product Skepticism Before the Cart",
    "First-time visitors hesitate to buy edible straws without proof of performance. The information architecture had to answer key technical objections—40+ minute durability in cold drinks, zero flavor transfer, and allergen/gluten-free—before asking for a purchase.",
  ],
  [
    "Persistent Cart Visibility & Pack Selection",
    "Because straws are bought in multi-flavor boxes and event/hospitality quantities, users needed an always-accessible cart indicator with a live item count and running subtotal to build orders effortlessly across mobile and desktop.",
  ],
  [
    "Reducing Checkout Abandonment Across Mobile & Desktop",
    "Multi-field shipping, tax ID (DNI/NIF), and promo-code requirements frequently cause drop-off on mobile. The checkout flow had to break complex data entry into predictable, recoverable steps without forcing account creation.",
  ],
] as const;

const discoveryStages = [
  ["01", "Value Proposition & Functional Specs", "Visual spec breakdown: 10 flavors, >40 min durability, zero taste transfer, Plastic Neutral verified"],
  ["02", "Social Proof & Institutional Validation", "B2B hospitality endorsements, press credibility & community UGC"],
  ["03", "Persistent Cart & Live Total", "Sticky header/rail cart badge with real-time item count and € subtotal"],
] as const;

const checkoutStages = [
  ["01", "Billing & Guest-First Entry", "Optional login banner + optional account creation checkbox at the bottom—zero forced registration"],
  ["02", "Shipping Address", "Separated from billing to reduce cognitive load on mobile screens"],
  ["03", "Promo Code & Discounts", "Dedicated step preventing coupon-hunting abandonment early in the flow"],
  ["04", "Order Review & Payment", "Final itemized summary before commitment"],
] as const;

const decisions = [
  [
    "Technical Spec Infographic Above the Fold",
    "Rather than burying product specs in dense FAQ text, we translated key functional proof points—40-minute cold-liquid durability, zero color/flavor transfer, and Plastic Neutral impact—into a scannable visual diagram early in the mobile scroll, addressing purchase anxiety at the peak decision point.",
  ],
  [
    "Guest-First Checkout with Optional Account Creation",
    "Forcing registration before payment is one of the highest drivers of e-commerce cart abandonment. We placed a non-intrusive login prompt for returning customers at the top and deferred account creation to a single optional checkbox at the end of Step 1.",
  ],
  [
    "Decoupling Expressive Storefront UI from Distraction-Free Forms",
    "While the landing and product discovery pages use vibrant photography and playful editorial typography to convey flavor and sustainability, the checkout strips away promotional noise in favor of high-contrast inputs, clear step indicators (1 to 4), and unmistakable primary actions.",
  ],
] as const;

export default function SorbosPage() {
  return (
    <CaseStudyLayout
      dark
      eyebrow="SORBOS · SUSTAINABLE D2C & B2B E-COMMERCE · LIVE PRODUCT"
      title="Designing an education-led e-commerce and low-friction checkout experience for a category-creating CPG brand"
      company="Sorbos"
      status="In Production · Live Store"
      role="Lead UX/UI & Product Designer"
      scope="Information Architecture, Product Education UX, Cart & 4-Step Checkout Flow"
      platforms="Responsive Web (Mobile-First D2C & B2B Storefront)"
      impact="Reduced category skepticism & streamlined multi-step purchase conversion"
      liveUrl="https://wearesorbos.com/"
      nextTitle="Telefónica"
      nextHref="/work/telefonica"
    >
      <section className="py-16 sm:py-24">
        <p className="mono-label">01. Context & Conversion Challenge</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          When users don’t know the category exists, standard e-commerce templates fail.
        </h2>
        <p className="case-copy mt-7">
          SORBOS created the world’s first edible, biodegradable flavored drinking straws—an innovative alternative to single-use plastic. However, launching a novel physical product online introduces unique UX friction: shoppers immediately question whether the straw dissolves too fast, alters the drink’s flavor, or contains allergens. Designing wearesorbos.com meant uniting playful brand personality with a rigorous, trust-first conversion funnel across mobile and desktop.
        </p>
        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {challenges.map(([title, copy]) => (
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
          From value-proposition discovery to a 4-step progressive checkout.
        </h2>
        <p className="case-copy mt-7">
          We structured the end-to-end storefront around progressive trust-building—moving users seamlessly from product education and social proof into a transparent, step-by-step checkout flow:
        </p>

        <div className="mt-8 rounded-xl border border-[#1A1A1A] p-4 sm:p-7">
          <h3 className="mono-label text-[#D0CDC6]">Stage A · Discovery & Trust Architecture</h3>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {discoveryStages.map(([number, title, copy]) => (
              <article key={number} className="rounded-lg border border-[#292929] bg-[#101010] p-5">
                <span className="mono-label text-[#8F9B8C]">{number}</span>
                <h4 className="mt-4 text-sm font-semibold leading-6">{title}</h4>
                <p className="mt-3 text-sm leading-6 text-[#AAA79F]">{copy}</p>
              </article>
            ))}
          </div>
          <div className="py-5 text-center text-[#8F9B8C]" aria-hidden="true">Trust & intent → Cart → Checkout</div>
          <div className="rounded-lg border border-[#292929] bg-[#101010] p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="mono-label text-[#D0CDC6]">Stage B · Progressive 4-Step Checkout Architecture</h3>
              <span className="text-xs text-[#8F9B8C]">Guest-first · Recoverable steps</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {checkoutStages.map(([number, title, copy]) => (
                <article key={number} className="rounded-md border border-[#292929] p-4">
                  <span className="mono-label text-[#D5AF7D]">STEP {number}</span>
                  <h4 className="mt-4 text-sm font-semibold leading-6">{title}</h4>
                  <p className="mt-3 text-sm leading-6 text-[#AAA79F]">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1A1A1A] py-16 sm:py-24">
        <p className="mono-label">03. Key UX Decisions & Trade-offs</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Balancing expressive brand energy with clinical checkout clarity.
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
        <p className="mono-label">04. Impact & Live Product</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          A scalable, conversion-focused storefront live in production.
        </h2>
        <p className="case-copy mt-7">
          By pairing visual product education and verified sustainability credentials with a persistent cart and a structured 4-step checkout, wearesorbos.com bridges brand storytelling with reliable D2C and B2B e-commerce conversion across mobile and desktop.
        </p>
        <a
          href="https://wearesorbos.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-[#353432] px-5 text-sm text-[#F4F1EA] transition-colors hover:border-[#8F9B8C] hover:bg-[#121612]"
        >
          Explore live store (wearesorbos.com) ↗
        </a>
      </section>
    </CaseStudyLayout>
  );
}
