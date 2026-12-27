const steps = [
  {
    number: "01",
    title: "Connect your accounts",
    description:
      "Bring your social media accounts together in one place and get your workspace ready.",
  },
  {
    number: "02",
    title: "Create your content",
    description:
      "Write captions, prepare your posts and use AI assistance to make content creation easier.",
  },
  {
    number: "03",
    title: "Schedule and publish",
    description:
      "Choose your preferred publishing time and let Pubsora handle the scheduling.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-neutral-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
            How it works
          </p>

          <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-3xl">
            From idea to published post in three steps.
          </h2>

          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-neutral-500 sm:text-sm">
            Everything you need to manage your social media workflow, without
            the unnecessary complexity.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
          {steps.map((step) => (
            <div key={step.number} className="border-t border-neutral-200 pt-4">
              <span className="text-[12px] font-medium tabular-nums text-neutral-400">
                {step.number}
              </span>

              <h3 className="mt-4 text-[14px] font-semibold tracking-tight text-neutral-900">
                {step.title}
              </h3>

              <p className="mt-2 text-[13px] leading-[1.7] text-neutral-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
