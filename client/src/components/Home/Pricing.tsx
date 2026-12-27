import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "0",
    features: [
      "2 social accounts",
      "10 scheduled posts a month",
      "5 AI credits a month",
    ],
    button: "Start for free",
    featured: false,
  },
  {
    name: "Pro",
    price: "999",
    features: [
      "5 social accounts",
      "150 scheduled posts a month",
      "100 AI credits a month",
    ],
    button: "Start Pro",
    featured: true,
  },
  {
    name: "Agency",
    price: "2,499",
    features: [
      "Everything in Pro",
      "15 social accounts",
      "5 team members",
      "500 AI credits a month",
    ],
    button: "Contact sales",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Pricing
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-lg border p-5 sm:p-6 ${
                plan.featured ? "border-neutral-900" : "border-neutral-200"
              }`}
            >
              {/* Plan Name */}
              <h3 className="text-[13px] font-medium text-neutral-900">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-[30px] font-semibold tracking-tight text-neutral-900">
                  Rs. {plan.price}
                </span>

                <span className="text-[11px] text-neutral-500">a month</span>
              </div>

              {/* Features */}
              <div className="mt-5 flex-1 space-y-2">
                {plan.features.map((feature) => (
                  <p
                    key={feature}
                    className="text-[12px] leading-relaxed text-neutral-500"
                  >
                    {feature}
                  </p>
                ))}
              </div>

              {/* CTA */}
              <Link
                to="/login"
                className={`mt-5 inline-flex w-fit items-center justify-center rounded-md px-3.5 py-2 text-[12px] font-medium transition-colors ${
                  plan.featured
                    ? "bg-neutral-900 text-white hover:bg-neutral-700"
                    : "border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50"
                }`}
              >
                {plan.button}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
