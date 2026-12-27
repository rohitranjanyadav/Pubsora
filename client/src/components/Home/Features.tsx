import {
  CalendarDaysIcon,
  Wand2Icon,
  Share2Icon,
  ZapIcon,
  BarChart3Icon,
  HashIcon,
} from "lucide-react";

const features = [
  {
    icon: CalendarDaysIcon,
    title: "Smart Scheduling",
    description:
      "Queue posts across all platforms with a single click. Set it once and let us handle the rest.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Wand2Icon,
    title: "AI Content Generator",
    description:
      "Generate on-brand captions and stunning images with our built-in AI. Never stare at a blank page again.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: BarChart3Icon,
    title: "Activity Dashboard",
    description:
      "Get a bird's eye view of all published posts, scheduled content, and engagement activity in one place.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Share2Icon,
    title: "Multi-Platform",
    description:
      "Connect Twitter, LinkedIn, Facebook, and Instagram. Post everywhere from one unified workspace.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: ZapIcon,
    title: "Instant Publishing",
    description:
      "Need to go live now? Publish immediately or schedule for peak engagement times with full timezone support.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: HashIcon,
    title: "Hashtag Suggestions",
    description:
      "Get AI-powered hashtag suggestions to reach a wider audience.",
    color: "bg-red-50 text-red-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="border-t border-neutral-200 pt-3">
              <h3 className="text-[13px] font-semibold text-neutral-900">
                {f.title}
              </h3>

              <p className="mt-2 text-[13px] leading-[1.6] text-neutral-500">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
