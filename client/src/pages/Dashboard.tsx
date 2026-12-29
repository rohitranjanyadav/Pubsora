import {
  ActivityIcon,
  CheckCircleIcon,
  ClockIcon,
  Share2Icon,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  dummyAccountsData,
  dummyActivityData,
  dummyPostsData,
} from "../assets/assets";

const Dashboard = () => {
  const [stats, setStats] = useState({
    scheduled: 0,
    published: 0,
    connectedAccounts: 0,
  });
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    const fetchedDashboardData = async () => {
      try {
        const [postsRes, accountsRes, activityRes] = [
          { data: dummyPostsData },
          { data: dummyAccountsData },
          { data: dummyActivityData },
        ];

        const posts = postsRes.data;

        setStats({
          scheduled: posts.filter((p: any) => p.status === "scheduled").length,
          published: posts.filter((p: any) => p.status === "published").length,
          connectedAccounts: accountsRes.data.filter(
            (a: any) => a.status === "connected",
          ).length,
        });

        setActivities(activityRes.data);
      } catch (error: any) {
        console.error("Error fetching error data", error);
      }
    };
    fetchedDashboardData();
  }, []);

  const statCards = [
    {
      label: "Scheduled",
      value: stats.scheduled,
      icon: ClockIcon,
      trend: "+2 today",
    },
    {
      label: "Published",
      value: stats.published,
      icon: CheckCircleIcon,
      trend: "All time",
    },
    {
      label: "Accounts",
      value: stats.connectedAccounts,
      icon: Share2Icon,
      trend: "Active",
    },
    { label: "AI replies", value: 3, icon: ActivityIcon, trend: "Active" },
  ];

  const upcomingPosts = [
    ["Three lessons from launch week", "LinkedIn", "Today, 17:00", "Scheduled"],
    [
      "Carousel: five caption formulas",
      "Instagram",
      "Tomorrow, 08:45",
      "Scheduled",
    ],
    ["Dark mode is now live", "X", "Tue, 12:00", "Draft"],
    ["Meet our first hire", "Facebook", "Wed, 10:15", "Scheduled"],
  ];

  return (
    <div className="mx-auto max-w-[1280px] space-y-7">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-[26px]">
          Good morning, John
        </h2>
        <p className="mt-1 text-sm text-neutral-500 sm:text-[15px]">
          You have 3 posts scheduled this week.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-6 md:grid-cols-4 md:gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="min-w-0">
            <p className="text-[12px] text-neutral-500 sm:text-[13px]">
              {card.label}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-[27px] font-medium leading-none tracking-tight text-neutral-900 sm:text-[30px]">
                {card.value}
              </span>

              <div className="hidden items-center gap-1 text-[11px] text-neutral-400 xl:flex">
                <TrendingUp className="size-3" />
                {card.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Posts */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 className="text-[15px] font-semibold text-neutral-900">
            Upcoming posts
          </h2>
          <span className="sr-only">{activities.length} activity items</span>
        </div>

        {/* Responsive table */}
        <div className="overflow-x-auto">
          <div className="min-w-[680px]">
            {/* Table Heading */}
            <div className="grid grid-cols-[minmax(0,1fr)_145px_145px_100px] items-center gap-3 border-b border-neutral-200 px-5 py-3 text-[12px] text-neutral-500">
              <span>Post</span>
              <span>Channel</span>
              <span>Publishes</span>
              <span>Status</span>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-neutral-200">
              {upcomingPosts.map(([post, channel, publishes, status]) => (
                <div
                  key={post}
                  className="grid grid-cols-[minmax(0,1fr)_145px_145px_100px] items-center gap-3 px-5 py-3.5 text-[13px] sm:text-sm"
                >
                  <span className="truncate font-medium text-neutral-800">
                    {post}
                  </span>

                  <span className="text-neutral-500">{channel}</span>

                  <span className="text-neutral-500">{publishes}</span>

                  <span
                    className={
                      status === "Scheduled"
                        ? "text-blue-700"
                        : "text-neutral-500"
                    }
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Connected Accounts */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <span className="text-[13px] text-neutral-500">Connected</span>

        <div className="flex flex-wrap gap-2">
          {["LinkedIn", "Instagram", "X", "Facebook"].map((platform) => (
            <button
              key={platform}
              className="rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-[13px] font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
            >
              {platform}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
