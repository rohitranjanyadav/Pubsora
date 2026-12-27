import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-5 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
            Ready to simplify your social media?
          </h2>

          <p className="mt-2 text-[13px] text-neutral-500">
            Start scheduling your posts with Pubsora today.
          </p>
        </div>

        <Link
          to="/login"
          className="inline-flex items-center justify-center rounded-md bg-neutral-900 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Get started for free
        </Link>
      </div>
    </section>
  );
}
