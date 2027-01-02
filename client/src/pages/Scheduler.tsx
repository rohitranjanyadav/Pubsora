import { useState } from "react";
import { dummyPostsData, PLATFORMS } from "../assets/assets";

type Post = (typeof dummyPostsData)[number];
const formatDate = (value: string) =>
  new Date(value)
    .toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
    .replace(" at ", ", ");
const PostGroup = ({
  title,
  posts,
  status,
}: {
  title: string;
  posts: Post[];
  status: string;
}) => (
  <section className="overflow-hidden rounded-[10px] border border-[#dedee1] bg-white">
    <div className="flex items-center justify-between border-b border-[#dedee1] px-5 py-4 sm:px-6">
      <h2 className="text-[20px] font-semibold tracking-[-.02em]">{title}</h2>
      <span className="text-[16px] text-[#666871]">{posts.length}</span>
    </div>
    {posts.map((post) => (
      <article
        key={post._id}
        className="border-b border-[#dedee1] px-5 py-5 last:border-b-0 sm:px-6"
      >
        <div className="flex items-start justify-between gap-4 text-[14px] text-[#696b75] sm:text-[16px]">
          <span>
            {PLATFORMS.find((p) => p.id === post.platforms[0])?.name.replace(
              "Twitter / X",
              "X",
            ) ?? post.platforms[0]}{" "}
            ·{" "}
            {formatDate(
              status === "Scheduled" ? post.scheduledFor : post.updatedAt,
            )}
          </span>
          <span
            className={
              status === "Scheduled" ? "shrink-0 text-[#3158d8]" : "shrink-0"
            }
          >
            {status}
          </span>
        </div>
        <p className="mt-4 whitespace-pre-line text-[16px] leading-[1.45] sm:text-[17px]">
          {post.content}
        </p>
      </article>
    ))}
  </section>
);
export default function Scheduler() {
  const [content, setContent] = useState("");
  const [selected, setSelected] = useState("linkedin");
  const scheduled = dummyPostsData.filter(
    (post: Post) => post.status === "scheduled",
  );
  const published = dummyPostsData.filter(
    (post: Post) => post.status === "published",
  );
  return (
    <div className="grid items-start gap-8 xl:grid-cols-[minmax(440px,1fr)_minmax(560px,1.35fr)]">
      <form
        className="rounded-[10px] border border-[#dedee1] bg-white p-6 sm:p-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <h2 className="mb-12 text-[24px] font-semibold tracking-[-.03em]">
          New post
        </h2>
        <label className="mb-3 block text-[16px] font-medium">Channels</label>
        <div className="mb-11 flex flex-wrap gap-3">
          {PLATFORMS.map((platform) => (
            <button
              type="button"
              key={platform.id}
              onClick={() => setSelected(platform.id)}
              className={`rounded-[9px] border px-6 py-3 text-[16px] transition ${selected === platform.id ? "border-[#19191c] bg-[#19191c] text-white" : "border-[#dedee1] bg-white"}`}
            >
              {platform.id === "twitter" ? "X" : platform.name}
            </button>
          ))}
        </div>
        <label className="mb-3 block text-[16px] font-medium">Post</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value.slice(0, 280))}
          placeholder="What do you want to share?"
          className="h-[132px] w-full resize-none rounded-[9px] border border-[#dedee1] px-4 py-4 text-[16px] outline-none placeholder:text-[#696b75]"
        />
        <div className="mb-12 mt-2 text-[14px] text-[#696b75]">
          {content.length} / 280
        </div>
        <label className="mb-3 block text-[16px] font-medium">
          Media (optional)
        </label>
        <label className="mb-11 flex h-[67px] cursor-pointer items-center justify-center rounded-[9px] border border-dashed border-[#dedee1] text-[16px] text-[#696b75]">
          Upload an image or video
          <input type="file" className="hidden" />
        </label>
        <div className="mb-9 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <label className="text-[16px] font-medium">
            Date
            <input
              type="text"
              placeholder="dd-mm-yyyy"
              className="mt-3 block h-[41px] w-full rounded-[9px] border border-[#dedee1] px-4 text-[16px] font-normal outline-none"
            />
          </label>
          <label className="text-[16px] font-medium">
            Time
            <input
              type="text"
              placeholder="--:--"
              className="mt-3 block h-[41px] w-full rounded-[9px] border border-[#dedee1] px-4 text-[16px] font-normal outline-none"
            />
          </label>
        </div>
        <button className="h-[43px] w-full rounded-[9px] bg-[#19191c] text-[16px] text-white">
          Schedule post
        </button>
      </form>
      <div className="space-y-8">
        <PostGroup title="Upcoming" posts={scheduled} status="Scheduled" />
        <PostGroup title="Published" posts={published} status="Published" />
      </div>
    </div>
  );
}
