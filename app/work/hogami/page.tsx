import Link from "next/link";

const systemChallenges = [
  [
    "Preventing Off-Platform Leakage",
    "If in-chat negotiation feels slower or more rigid than WhatsApp, users exchange phone numbers and bypass the platform—losing payment protection, attribution, and Leroy Merlin’s guarantee.",
  ],
  [
    "Asynchronous Dual-Role Ergonomics",
    "A homeowner browses from home seeking reassurance, while a professional replies between job sites on mobile. The interface had to support fast, low-friction actions for two radically different physical contexts.",
  ],
  [
    "Managing Multi-State Negotiations",
    "A single thread can involve multiple rounds of date proposals, custom quotes, counter-offers, and scope edits. Without explicit state visibility, negotiations stall and drop off before checkout.",
  ],
] as const;

const transactionStages = [
  {
    number: "01",
    title: "Job Brief & Geo-Match",
    client: "Client submits scope + photos + postal code",
    pro: "Professionals receive a qualified request for a local service",
    state: "Request Sent",
    owner: "Client → Pro",
  },
  {
    number: "02",
    title: "Conversational Scoping",
    client: "Shares clarifications and media in the conversation",
    pro: "Asks follow-up questions and reviews attachments",
    state: "Active Negotiation",
    owner: "Client ↔ Pro",
  },
  {
    number: "03",
    title: "Interactive Quote & Slot Cards",
    client: "Proposes or reviews price + visit window; can Accept or Counter",
    pro: "Proposes or reviews price + visit window; can Accept or Counter",
    state: "Proposed · Countered · Accepted · Expired",
    owner: "Client ↔ Pro",
  },
  {
    number: "04",
    title: "Locked Agreement & Checkout",
    client: "Accepted proposal becomes a booking summary; completes protected payment",
    pro: "Receives the agreed scope, price, and appointment",
    state: "Pending Protected Payment",
    owner: "Client → Pro",
  },
  {
    number: "05",
    title: "Service Execution & Guarantee",
    client: "Confirms the completed visit and leaves a verified review",
    pro: "Completes the service under the Leroy Merlin guarantee",
    state: "Completed",
    owner: "Client ↔ Pro",
  },
] as const;

const decisions = [
  [
    "Actionable Cards vs. Free-Text Ambiguity",
    'Free text creates misunderstandings ("Did we agree on €120 with materials or without?"). We designed structured Proposal Cards inside the chat stream—separating price breakdown, visit date/time, and status badges so every agreement is unambiguous and auditable.',
  ],
  [
    "Explicit Turn-Taking (\"Whose Turn Is It?\")",
    'In asynchronous negotiations, drop-off happens when neither side knows if they are waiting on a reply or an approval. Each thread surfaces clear contextual prompts and state indicators ("Waiting for pro’s quote" vs. "Review proposed date") to keep momentum moving toward booking.',
  ],
  [
    "High-Intent Discovery + Upfront Trust",
    "On the public web redesign, we paired a dual-input hero (Service + Postal Code) with immediate trust anchors—verified 4.8/5 ratings, upfront pricing rules, and Leroy Merlin’s satisfaction guarantee—driving higher-intent leads into the chat funnel.",
  ],
] as const;

const liveProductUrl = "https://hogami.leroymerlin.es/";

export default function HogamiPage() {
  return (
    <article className="bg-[#0B0B0B] text-[#F4F1EA]">
      <header className="border-b border-[#353432]">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="mono-label">LEROY MERLIN · TWO-SIDED SERVICE MARKETPLACE · LIVE PRODUCT</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Architecting a transactional chat &amp; booking engine for a two-sided home services marketplace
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
            ["Ownership & Scope", "End-to-End Marketplace UX, Conversational Negotiation & State Architecture"],
            ["Platforms", "Responsive Web (Client & Pro Dual-Role Experience)"],
            ["Core Impact", "Reduced off-platform leakage & streamlined quote-to-booking conversion"],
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
          <p className="mono-label">01. Context & Business Challenge</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            The hardest part isn’t finding a professional—it’s negotiating price and time without breaking trust.
          </h2>
          <p className="case-copy mt-7">
            Hogami is Leroy Merlin’s two-sided marketplace connecting homeowners with vetted local professionals. Unlike retail e-commerce with fixed SKUs, home services are inherently ambiguous: every job requires scoping, back-and-forth clarification, custom price negotiation, and mutual calendar alignment. Redesigning Hogami meant solving both the public acquisition funnel and the high-stakes transactional core where clients and professionals negotiate.
          </p>
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {systemChallenges.map(([title, copy]) => (
              <article key={title} className="rounded-xl border border-[#292929] bg-[#0B0B0B] p-6">
                <h3 className="mono-label text-[#AAA79F]">{title}</h3>
                <p className="mt-5 text-sm leading-6 text-[#C0BDB6]">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#353432] py-16 sm:py-24">
          <p className="mono-label">02. System Architecture</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Turning free-text chat into a structured transactional state machine.
          </h2>
          <p className="case-copy mt-7">
            Instead of separating messaging from booking, we embedded interactive, state-aware proposal cards directly inside the conversation stream—allowing both roles to propose, counter, and lock agreements without leaving the chat context:
          </p>

          <div className="mt-8 overflow-hidden rounded-xl border border-[#292929] bg-[#0B0B0B] p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="mono-label text-[#D0CDC6]">In-Chat Transactional Thread</p>
              <div className="flex flex-wrap gap-2 text-[10px]">
                <span className="rounded-full border border-[#493A30] bg-[#171412] px-2.5 py-1 text-[#C99A72]">Client</span>
                <span className="rounded-full border border-[#374035] bg-[#121612] px-2.5 py-1 text-[#8F9B8C]">Professional</span>
                <span className="rounded-full border border-[#353432] px-2.5 py-1 text-[#AAA79F]">System state</span>
              </div>
            </div>

            <div className="grid gap-3">
              {transactionStages.map(({ number, title, client, pro, state, owner }, index) => (
                <article key={number} className="rounded-lg border border-[#333333] bg-[#111111] p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="mono-label text-[#8F9B8C]">{number}</span>
                      <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
                    </div>
                    <span className="rounded-full border border-[#353432] bg-[#171717] px-2.5 py-1 text-[10px] text-[#C0BDB6]">
                      {state}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch">
                    <div className="rounded-md border border-[#493A30] bg-[#171412] p-4">
                      <p className="mono-label text-[#C99A72]">Client</p>
                      <p className="mt-2 text-sm leading-6 text-[#D0CDC6]">{client}</p>
                    </div>
                    <div className="flex items-center justify-center py-1 text-[#8F9B8C]" aria-label={`Turn handoff: ${owner}`}>
                      <span className="text-[10px] text-[#AAA79F] sm:hidden">{owner}</span>
                      <span className="hidden sm:inline" aria-hidden="true">↔</span>
                    </div>
                    <div className="rounded-md border border-[#374035] bg-[#121612] p-4">
                      <p className="mono-label text-[#8F9B8C]">Vetted Professional</p>
                      <p className="mt-2 text-sm leading-6 text-[#D0CDC6]">{pro}</p>
                    </div>
                  </div>

                  {index === 2 && (
                    <div className="mt-4 rounded-md border border-[#493A30] bg-[#171412] p-4">
                      <p className="mono-label text-[#C99A72]">Proposal state transitions</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px]">
                        <span className="rounded-full border border-[#65503A] px-2.5 py-1 text-[#D5AF7D]">Proposed</span>
                        <span className="text-[#77736B]" aria-hidden="true">→</span>
                        <span className="rounded-full border border-[#65503A] px-2.5 py-1 text-[#D5AF7D]">Countered</span>
                        <span className="text-[#77736B]" aria-hidden="true">→</span>
                        <span className="rounded-full border border-[#40513E] px-2.5 py-1 text-[#A6B99E]">Accepted</span>
                        <span className="mx-1 text-[#555550]" aria-hidden="true">|</span>
                        <span className="rounded-full border border-[#4A4540] px-2.5 py-1 text-[#AAA79F]">Expired</span>
                      </div>
                    </div>
                  )}
                  {index < transactionStages.length - 1 && (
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
            Designing clarity across edge cases, counter-offers, and dual-role workflows.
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
          <p className="mono-label">04. Impact & Live Product</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            A unified transactional flow from local search to guaranteed booking.
          </h2>
          <p className="case-copy mt-7">
            By treating the chat as a structured state machine rather than a passive message box—and uniting it with a trust-first public acquisition experience—Hogami reduced negotiation friction, protected platform transactions, and created a clear path from homeowner need to confirmed booking across Spain.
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
