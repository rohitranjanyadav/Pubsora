import { Link } from "react-router-dom";

const queuePosts = [
  {
    post: "Three lessons from launch week",
    channel: "LinkedIn",
    publishes: "Today, 17:00",
    status: "Scheduled",
  },
  {
    post: "Carousel: five caption formulas",
    channel: "Instagram",
    publishes: "Tomorrow, 08:45",
    status: "Scheduled",
  },
  {
    post: "Dark mode is now live",
    channel: "X",
    publishes: "Tue, 12:00",
    status: "Draft",
  },
  {
    post: "Meet our first hire",
    channel: "Facebook",
    publishes: "Wed, 10:15",
    status: "Scheduled",
  },
];

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 pt-16 sm:px-6 sm:pt-20">
        {/* Hero Content */}
        <div className="max-w-[600px]">
          <h1 className="text-[38px] font-semibold leading-[1.13] tracking-[-0.045em] text-neutral-900 sm:text-[46px]">
            Schedule your social posts
            <br className="hidden sm:block" /> from one place.
          </h1>

          <p className="mt-5 max-w-[430px] text-[14px] leading-[1.55] text-neutral-500 sm:text-[15px]">
            Write a post, choose the channels and pick a time. Pubsora publishes
            it for you.
          </p>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-md bg-neutral-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-neutral-700"
            >
              Start for free
            </Link>

            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-md border border-neutral-200 bg-white px-4 py-2 text-[13px] font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
            >
              View pricing
            </a>
          </div>
        </div>

        {/* Queue Preview */}
        <div className="mt-5 overflow-hidden rounded-lg border border-neutral-200 bg-white">
          {/* Queue Header */}
          <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
            <h2 className="text-[13px] font-semibold text-neutral-900">
              Queue
            </h2>

            <span className="rounded-md bg-neutral-900 px-3.5 py-2 text-[12px] font-medium text-white">
              New post
            </span>
          </div>

          {/* Queue Table */}
          <div className="overflow-x-auto">
            <div className="min-w-[620px]">
              {/* Table Head */}
              <div className="grid grid-cols-[minmax(0,1fr)_108px_124px_72px] items-center gap-3 border-b border-neutral-200 px-4 py-2.5 text-[11px] text-neutral-500">
                <span>Post</span>
                <span>Channel</span>
                <span>Publishes</span>
                <span>Status</span>
              </div>

              {/* Table Rows */}
              {queuePosts.map((item) => (
                <div
                  key={item.post}
                  className="grid grid-cols-[minmax(0,1fr)_108px_124px_72px] items-center gap-3 border-b border-neutral-200 px-4 py-3 text-[12px] last:border-b-0"
                >
                  <span className="truncate font-medium text-neutral-800">
                    {item.post}
                  </span>

                  <span className="text-neutral-500">{item.channel}</span>

                  <span className="text-neutral-500">{item.publishes}</span>

                  <span
                    className={
                      item.status === "Scheduled"
                        ? "text-blue-700"
                        : "text-neutral-500"
                    }
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
