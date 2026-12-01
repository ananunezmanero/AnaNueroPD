import CaseStudyLayout from "@/components/CaseStudyLayout";

export default function ZapiTvPage() {
  return (
    <CaseStudyLayout
      title="A streaming experience across screens and viewing modes"
      company="Zapi TV · Multi-Device OTT"
      status="Live product"
      role="Senior Product Designer"
      scope="Live TV, catch-up & VOD experience"
      platforms="Smart TV · Web · Mobile"
      impact="One service across lean-back and personal screens"
      liveUrl="https://ver.zapitv.com/"
      nextTitle="Telefónica"
      nextHref="/work/telefonica"
    >
      <section className="py-16 sm:py-24">
        <p className="mono-label">01. Context & constraints</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">TV, catch-up and on-demand across three device contexts.</h2>
        <p className="case-copy mt-7">Zapi TV brings live television, catch-up and video on demand to Smart TV, web and mobile. The product needs to support lean-back viewing on a 10-foot screen as well as more direct browsing and playback on personal devices.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">02. Reframing the problem</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">A consistent service, adapted to how each screen is used.</h2>
        <p className="case-copy mt-7">Consistency across devices does not mean repeating the same controls everywhere. The experience has to preserve a clear content model while adapting navigation, focus and interaction to a remote, pointer or touch input.</p>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">03. Key decisions & trade-offs</p>
        <div className="mt-8 grid gap-px border border-[#E5E5E5] bg-[#E5E5E5] lg:grid-cols-3">
          {[
            ["Content modes", "Live TV, catch-up and VOD have different discovery and playback expectations."],
            ["Trade-off", "A single interaction model would not work equally well with remote, pointer and touch."],
            ["Decision", "Keep content categories recognizable while adapting navigation and playback controls to each device."],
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
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">One content service, three interaction environments.</h2>
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white p-6 sm:p-10">
          <div className="grid gap-3 text-center sm:grid-cols-3">
            {[
              ["Smart TV · 10-foot UI", "Remote focus · Lean-back"],
              ["Web", "Pointer & keyboard · Browse"],
              ["Mobile", "Touch · Personal viewing"],
            ].map(([device, interaction]) => (
              <div key={device} className="rounded-lg border border-[#E5E5E5] p-5">
                <p className="mono-label">{device}</p>
                <p className="mt-3 text-xs text-[#555555]">{interaction}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-5 text-center">
            <p className="mono-label">Shared content modes</p>
            <p className="mt-3 text-sm font-medium">Live TV <span aria-hidden="true">·</span> Catch-up <span aria-hidden="true">·</span> VOD</p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] py-16 sm:py-24">
        <p className="mono-label">05. Impact & retrospective</p>
        <p className="case-copy mt-7">The case brings together a multi-device OTT service and its distinct viewing modes. It highlights the importance of treating TV focus navigation, web browsing and mobile touch as related but deliberately different parts of the product system.</p>
      </section>
    </CaseStudyLayout>
  );
}
