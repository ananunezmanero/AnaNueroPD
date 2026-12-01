import Link from "next/link";

const challengePillars = [
  [
    "Two-Sided Marketplace Balance",
    "Designing for two opposing needs: homeowners want fast, transparent pricing without hassle, while professionals need qualified local leads and clear job specs before committing.",
  ],
  [
    "High-Friction Quote & Chat Flow",
    "Services rarely have a flat SKU price. Users needed an integrated space to describe their project, chat directly, negotiate estimates, and formalize agreements without leaving the platform.",
  ],
  [
    "Brand Trust & Risk Reduction",
    "Overcoming the fear of letting a stranger into your home by surfacing verified ratings (4.8/5), upfront pricing rules, and the Leroy Merlin satisfaction guarantee at every decision point.",
  ],
] as const;

const lifecycleStages = [
  ["01", "Search & Geo-Match", "Service + Postal Code intent", "Local service area & availability"],
  ["02", "Select & Compare", "Verified ratings 4.8/5 & specialties", "Profile credibility & past reviews"],
  ["03", "Chat & Negotiate", "In-platform messaging & photo sharing", "Scope clarification & custom quote"],
  ["04", "Schedule Visit", "Flexible date/time slot selection", "Calendar confirmation & job prep"],
  ["05", "Online Payment", "Upfront/agreed price + Leroy Merlin Guarantee", "Protected payout & review loop"],
] as const;

const decisions = [
  [
    "Decision 01 · Dual-Input Hero Search (What + Where)",
    "Home services are strictly local. Instead of burying location filtering deep in results, we anchored the primary hero around a two-field intent bar (Service + Postal Code) paired with one-tap visual trade categories—cutting time-to-relevant-pros on mobile.",
  ],
  [
    "Decision 02 · Structured Negotiation Inside Chat",
    "Unstructured chat leads to endless back-and-forth and off-platform leakage. We embedded structured quote proposals and visit scheduling directly inside the conversation flow so expectations and prices are locked before the visit.",
  ],
  [
    "Decision 03 · Trust Signals at Peak Anxiety Moments",
    'Rather than relegating legal/brand reassurance to the footer, we surfaced verified customer scores (4.8/5), "price in advance" commitments, and Leroy Merlin’s guarantee right next to quote acceptance and payment CTAs.',
  ],
] as const;

const liveProductUrl = "https://hogami.leroymerlin.es/";
const coverImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/hogami-cover.jpg`;

export default function HogamiPage() {
  return (
    <article className="bg-[#0B0B0B] text-[#F4F1EA]">
      <header className="border-b border-[#353432]">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="mono-label">LEROY MERLIN · TWO-SIDED SERVICE MARKETPLACE · LIVE PRODUCT</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Redesigning a two-sided home services marketplace from discovery to trusted booking
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#454542] px-3 py-1.5 text-xs font-medium text-[#D0CDC6]">
              In Production · Live Product
            </span>
            <a
              className="text-xs text-[#AAA79F] underline decoration-[#555550] underline-offset-4 transition-colors hover:text-[#F4F1EA]"
              href={liveProductUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open Hogami ↗
            </a>
          </div>
        </div>
      </header>

      <section className="border-b border-[#353432]">
        <dl className="mx-auto grid max-w-[1120px] grid-cols-1 border-b border-[#353432] px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
          {[
            ["Role", "Senior Product Designer"],
            ["Ownership & Scope", "Web Redesign, End-to-End Booking Funnel & Two-Sided Marketplace UX"],
            ["Platforms", "Responsive Web (Desktop & Mobile)"],
            ["Core Impact", "Streamlined search-to-booking conversion backed by Leroy Merlin guarantee"],
          ].map(([label, value], index) => (
            <div
              key={label}
              className={`border-b border-[#353432] py-6 sm:pr-6 lg:border-b-0 lg:border-r ${index === 3 ? "lg:border-r-0" : ""} ${index % 2 === 1 ? "sm:pl-6" : ""} ${index > 1 ? "lg:pl-6" : ""} ${index === 0 ? "lg:pl-0" : ""}`}
            >
              <dt className="mono-label">{label}</dt>
              <dd className="mt-3 text-sm leading-6 text-[#D0CDC6]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12">
        <section className="py-16 sm:py-24">
          <p className="mono-label">01. Context & Challenge</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Home services aren’t an e-commerce cart—they’re a negotiation built on trust.
          </h2>
          <p className="case-copy mt-7">
            Hogami is Leroy Merlin’s home-services marketplace connecting homeowners with vetted local professionals. Unlike standard retail e-commerce, hiring a plumber, painter, or installer involves uncertainty around scope, pricing, and reliability. The challenge was twofold: redesigning the public web experience to drive high-intent discovery while architecting the end-to-end transactional flow across two distinct user groups—clients seeking reliable help and professionals managing leads, quotes, and bookings.
          </p>
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {challengePillars.map(([title, copy]) => (
              <article key={title} className="rounded-xl border border-[#292929] bg-[#0B0B0B] p-6">
                <h3 className="mono-label text-[#AAA79F]">{title}</h3>
                <p className="mt-5 text-sm leading-6 text-[#C0BDB6]">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#353432] py-16 sm:py-24">
          <p className="mono-label">02. Marketplace Architecture</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Connecting demand and supply across five core stages.
          </h2>
          <p className="case-copy mt-7">
            We structured the product around a synchronized five-stage lifecycle that guides homeowners from initial intent to secure online payment while giving professionals the tools to respond, quote, and schedule efficiently:
          </p>
          <div className="mt-8 overflow-hidden rounded-xl border border-[#292929] bg-[#0B0B0B] p-4 sm:p-6">
            <div className="mb-5 grid gap-3 sm:grid-cols-2">
              <p className="mono-label text-[#D0CDC6]"><span className="mr-2 text-[#C99A72]">●</span>Client / Homeowner Track</p>
              <p className="mono-label text-[#D0CDC6]"><span className="mr-2 text-[#8F9B8C]">●</span>Vetted Professional Track</p>
            </div>
            <div className="grid gap-3">
              {lifecycleStages.map(([number, title, clientCopy, proCopy], index) => (
                <article key={number} className="rounded-lg border border-[#333333] bg-[#111111] p-4 sm:p-5">
                  <div className="mb-4 flex items-baseline gap-3">
                    <span className="mono-label text-[#8F9B8C]">{number}</span>
                    <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch">
                    <div className="rounded-md border border-[#493A30] bg-[#171412] p-4">
                      <p className="mono-label text-[#C99A72] sm:hidden">Client / Homeowner</p>
                      <p className="text-sm leading-6 text-[#D0CDC6]">{clientCopy}</p>
                    </div>
                    <div className="flex items-center justify-center py-1 text-[#8F9B8C]" aria-label="connects to">
                      <span className="sm:hidden" aria-hidden="true">↓</span>
                      <span className="hidden sm:inline" aria-hidden="true">↔</span>
                    </div>
                    <div className="rounded-md border border-[#374035] bg-[#121612] p-4">
                      <p className="mono-label text-[#8F9B8C] sm:hidden">Vetted Professional</p>
                      <p className="text-sm leading-6 text-[#D0CDC6]">{proCopy}</p>
                    </div>
                  </div>
                  {index < lifecycleStages.length - 1 && (
                    <div className="pt-3 text-center text-[#555550]" aria-hidden="true">↓</div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#353432] py-16 sm:py-24">
          <p className="mono-label">03. Key UX Decisions & Trade-offs</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Designing for speed, clarity, and zero hidden surprises.
          </h2>
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {decisions.map(([title, copy], index) => (
              <article key={title} className="rounded-xl border border-[#292929] bg-[#0B0B0B] p-6 sm:p-7">
                <p className="mono-label text-[#8F9B8C]">DECISION 0{index + 1}</p>
                <h3 className="mt-4 text-base font-semibold leading-6">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#C0BDB6]">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#353432] py-16 sm:py-24">
          <p className="mono-label">04. Visual Showcase & Responsive Execution</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Mobile-first booking ergonomics paired with clear desktop comparison.
          </h2>
          <p className="case-copy mt-7">
            Because homeowners often search for urgent repairs from their phone while professionals manage quotes on the go, every step of the redesign—from category scanning to the 4-step &quot;How it works&quot; onboarding and checkout—was crafted for single-thumb mobile clarity and seamless desktop continuity.
          </p>
          <figure className="mt-8 overflow-hidden rounded-xl border border-[#292929] bg-[#0B0B0B] p-3 sm:p-5">
            <div
              role="img"
              aria-label="Hogami responsive web and mobile experience"
              className="aspect-[4/3] bg-cover bg-center sm:aspect-[16/9]"
              style={{ backgroundImage: `url("${coverImage}")` }}
            />
            <figcaption className="border-t border-[#292929] px-2 pt-4 text-xs leading-5 text-[#AAA79F] sm:px-3 sm:text-sm">
              Hogami responsive web & mobile experience — service discovery, postal-code matching, and trusted booking flow.
            </figcaption>
          </figure>
        </section>

        <section className="border-t border-[#353432] py-16 sm:py-24">
          <p className="mono-label">05. Impact & Live Product</p>
          <p className="case-copy mt-7">
            The redesigned Hogami experience unified brand positioning with a clear, high-trust transactional funnel—turning complex home-service negotiations into a guided, transparent digital flow for both homeowners and professionals across Spain.
          </p>
          <a
            href={liveProductUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 items-center rounded-full border border-[#454542] px-5 text-sm text-[#F4F1EA] transition-colors hover:border-[#8F9B8C] hover:bg-[#121612]"
          >
            Explore live product (hogami.leroymerlin.es) ↗
          </a>
        </section>
      </div>

      <footer className="border-t border-[#353432]">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-10 sm:px-8 lg:px-12">
          <span className="mono-label">Next project</span>
          <Link className="text-lg font-semibold underline decoration-[#555550] underline-offset-8" href="/work/mediaset">
            Mediaset ↗
          </Link>
        </div>
      </footer>
    </article>
  );
}
