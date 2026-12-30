import { useState, type Dispatch, type SetStateAction } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MenuIcon, PlusIcon } from "lucide-react";
import Sidebar from "./Sidebar";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/accounts": "Accounts",
  "/schedule": "Scheduler",
  "/ai-composer": "AI Composer",
};

type LayoutActionContext = {
  setHeaderAction: Dispatch<SetStateAction<(() => void) | null>>;
};

const Layout = () => {
  const location = useLocation();

  const title = pageTitles[location.pathname] || "SocialAI";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerAction, setHeaderAction] = useState<(() => void) | null>(null);

  const isAccountsPage = location.pathname === "/accounts";
  const isSchedulerPage = location.pathname === "/schedule";

  return (
    <div className="flex min-h-screen bg-white">
      {/* Mobile Overlay */}
      <div
        className={`${
          isMobileMenuOpen ? "fixed inset-0 z-50 bg-black/30" : "hidden"
        } md:hidden`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className="h-full w-[260px] bg-[#f7f7f8] shadow-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <Sidebar isOpen={true} setIsOpen={setIsMobileMenuOpen} />
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden w-[247px] shrink-0 border-r border-neutral-200 bg-[#f7f7f8] md:block">
        <Sidebar isOpen={true} setIsOpen={setIsMobileMenuOpen} />
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="flex h-20 shrink-0 items-center gap-4 border-b border-neutral-200 bg-white px-5 sm:px-7 lg:px-10">
          <button
            className="-ml-2 rounded-md p-2 text-neutral-600 transition-colors hover:bg-neutral-100 md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon className="size-5" />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[17px] font-semibold tracking-tight text-neutral-900 sm:text-lg">
              {title}
            </h1>
          </div>

          {/* Page-specific Action */}
          {isAccountsPage ? (
            <button
              onClick={() => headerAction?.()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-700"
            >
              <PlusIcon className="size-4" />
              <span>Connect account</span>
            </button>
          ) : isSchedulerPage ? null : (
            <button className="shrink-0 rounded-md bg-neutral-900 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-700">
              New post
            </button>
          )}
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-white p-5 sm:p-7 lg:p-10">
          <Outlet context={{ setHeaderAction } satisfies LayoutActionContext} />
        </main>
      </div>
    </div>
  );
};

export default Layout;
