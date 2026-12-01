const gains = [
  ["01", "Compress prototyping cycles", "Turn static concepts into real Web, mobile and TV prototypes that expose states and edge cases earlier."],
  ["02", "Protect system integrity", "Use automated audits and version tracking to reduce drift and handoff friction."],
  ["03", "Raise shipping quality", "Find visual regressions and accessibility gaps across breakpoints before release."],
  ["04", "Accelerate alignment", "Create source-traceable research synthesis that helps teams decide faster and with more confidence."],
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <p className="mono-label">About Ana Núñez</p>
          <h1 className="section-title mt-5 max-w-4xl">A senior designer grounded in complexity, craft and measurable outcomes.</h1>
        </div>
      </section>

      <section className="border-b border-[#E5E5E5]">
        <div className="mx-auto grid max-w-[1120px] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <p className="mono-label">01 / Experience</p>
            <div className="mt-7 space-y-7">
              <p className="case-copy">I am a Senior Product Designer with experience across global OTT/TV platforms, transactional marketplaces and enterprise B2B tools. I have worked with Mediaset and Telefónica on complex streaming ecosystems, with Leroy Merlin on end-to-end service commerce, and on editorial workflow products for enterprise teams.</p>
              <p className="case-copy">My strength is moving between product strategy and hands-on craft: defining the problem, resolving trade-offs, shaping systems and carrying decisions into the final interaction. I work especially well where products span devices, markets, states and operational constraints.</p>
            </div>
            <div className="mt-10 grid border-t border-[#E5E5E5] sm:grid-cols-2">
              {[
                ["OTT & 10-foot TV", "EPG, playback, discovery and monetization"],
                ["Transactional products", "Marketplace journeys and conversion"],
                ["Design systems", "Governance, parity and scalable patterns"],
                ["AI-accelerated craft", "Prototypes, QA and evidence workflows"],
              ].map(([title, copy], index) => (
                <div key={title} className={`border-b border-[#E5E5E5] py-5 ${index % 2 === 0 ? "sm:border-r sm:pr-6" : "sm:pl-6"}`}>
                  <p className="mono-label">{title}</p>
                  <p className="mt-2 text-sm text-[#555555]">{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="portrait-placeholder mx-auto w-full max-w-[360px] lg:mx-0" role="img" aria-label="Portrait visual placeholder for Ana Núñez">
              <span>Portrait visual · image coming soon</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <p className="mono-label">02 / What you gain</p>
          <h2 className="section-title mt-3 max-w-3xl">A practical AI advantage without losing design judgment.</h2>
          <div className="mt-10 grid border-l border-t border-[#E5E5E5] md:grid-cols-2">
            {gains.map(([number, title, copy]) => (
              <div key={title} className="border-b border-r border-[#E5E5E5] p-6 sm:p-8">
                <p className="mono-label">{number}</p>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#555555]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:px-12">
          <aside className="lg:col-span-5"><p className="mono-label">03 / Beyond the screen</p></aside>
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Beyond the screen</h2>
            <p className="case-copy mt-7">Outside of product flows and design systems, I’m someone who genuinely appreciates the simple things in life. My best days usually involve slow mornings, spending quality time with my family and friends, and long walks with my dog.</p>
            <p className="case-copy mt-5">I love traveling to explore new cultures and perspectives—and every now and then, trading calm for a healthy dose of adrenaline, like jumping out of a plane. That balance between everyday simplicity and stepping out of my comfort zone is pretty much how I approach design, too.</p>
          </div>
        </div>
      </section>
    </>
  );
}
