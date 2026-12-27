import {
  ActivityIcon,
  CheckCircleIcon,
  ClockIcon,
  SendIcon,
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
      label: "Scheduled Posts",
      value: stats.scheduled,
      icon: ClockIcon,
      trend: "+2 today",
    },
    {
      label: "Published Posts",
      value: stats.published,
      icon: CheckCircleIcon,
      trend: "All time",
    },
    {
      label: "Connected Accounts",
      value: stats.connectedAccounts,
      icon: Share2Icon,
      trend: "Active",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome bar */}
      <div>
        <h2>Good Morning</h2>
        <p>Here is what's happening with your social accounts today</p>
      </div>

      {/* Stats Card */}
      <div>
        {statCards.map((card) => (
          <div key={card.label}>
            <div className="flex items-center justify-between mb-4">
              <div>{card.value}</div>
              <div>
                <TrendingUp className="size-3" />
                {card.trend}
              </div>
            </div>
            <p>{card.label}</p>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div>
          <h2>Recent Activity</h2>
          <span>{activities.length}</span>
        </div>

        {activities.length === 0 ? (
          <div>
            <div>
              <ActivityIcon className="size-6" />
            </div>
            <p>No activity yet</p>
            <p>Connect accounts and schedule posts to see events here.</p>
          </div>
        ) : (
          <div>
            {activities.map((activity) => (
              <div key={activity._id}>
                <div>
                  <SendIcon className="size-4" />
                </div>

                <div>
                  <div>
                    <span>Published</span>
                    <span>{new Date(activity.createdAt).toLocaleString()}</span>
                  </div>
                  <p>{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
