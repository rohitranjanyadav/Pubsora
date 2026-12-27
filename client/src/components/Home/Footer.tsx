export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-7 sm:flex-row sm:items-center sm:px-6">
        <p className="text-[11px] text-neutral-500">
          © {new Date().getFullYear()} Pubsora
        </p>

        <div className="flex items-center gap-3 text-[11px] text-neutral-500">
          <a
            href="/privacy"
            className="transition-colors hover:text-neutral-900"
          >
            Privacy
          </a>

          <a href="/terms" className="transition-colors hover:text-neutral-900">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
