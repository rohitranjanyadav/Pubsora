import { Link } from "react-router-dom";

export default function Navbar() {
  const { user } = { user: false };

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => scrollTo(0, 0)}
          className="text-[15px] font-semibold tracking-tight text-neutral-900"
        >
          Pubsora
        </Link>

        {/* Navigation links */}
        <div className="hidden items-center gap-7 text-[13px] text-neutral-500 md:flex">
          <a
            href="#features"
            className="transition-colors hover:text-neutral-900"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="transition-colors hover:text-neutral-900"
          >
            Pricing
          </a>
          <a
            href="#how-it-works"
            className="transition-colors hover:text-neutral-900"
          >
            How it works?
          </a>
        </div>

        {/* Authentication */}
        {user ? (
          <Link
            to="/dashboard"
            className="rounded-md bg-neutral-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-neutral-700"
          >
            Go to Dashboard
          </Link>
        ) : (
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="hidden text-[13px] text-neutral-700 transition-colors hover:text-black sm:block"
            >
              Sign in
            </Link>

            <Link
              to="/login"
              className="rounded-md bg-neutral-900 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-neutral-700"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
