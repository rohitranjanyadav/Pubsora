import { PlusIcon, UnplugIcon } from "lucide-react";
import { PLATFORMS } from "../assets/assets";

interface AccountListProps {
  accounts: any[];
  onDisconnect: (accountId: string) => Promise<void>;
}

const AccountList = ({ accounts, onDisconnect }: AccountListProps) => {
  const handleDisconnect = async (accountId: string) => {
    const confirmDisconnect = window.confirm(
      "Are you sure you want to disconnect this account?",
    );

    if (!confirmDisconnect) return;

    await onDisconnect(accountId);
  };

  // Empty State
  if (accounts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-200 bg-white px-5 py-14 text-center">

        <div className="flex size-11 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
          <PlusIcon className="size-5 text-neutral-500" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-neutral-900">
          No accounts connected
        </h3>

        <p className="mt-1 text-[13px] text-neutral-500">
          Connect your first social platform to get started.
        </p>

      </div>
    );
  }

  return (
    <div className="space-y-3">

      {accounts.map((account, index) => {
        const meta = PLATFORMS.find(
          (p) => p.id === account.platform,
        );

        if (!meta) return null;

        return (
          <div
            key={account._id || index}
            className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 transition-colors hover:border-neutral-300 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
          >

            {/* Platform Icon and Account Details */}
            <div className="flex min-w-0 items-center gap-3.5">

              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
                <meta.icon className="size-5 text-neutral-700" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium text-neutral-900">
                  {account.handle}
                </p>

                <p className="mt-0.5 text-[13px] text-neutral-500">
                  {meta.name}
                </p>
              </div>

            </div>

            {/* Account Status and Action */}
            <div className="flex items-center justify-between gap-3 sm:ml-auto sm:justify-end">

              <span
                className={`text-[13px] font-medium ${
                  account.status === "connected"
                    ? "text-blue-700"
                    : "text-neutral-500"
                }`}
              >
                {account.status === "connected"
                  ? "Connected"
                  : "Disconnected"}
              </span>

              <button
                onClick={() => handleDisconnect(account._id)}
                title="Disconnect account"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-neutral-200 bg-white px-3.5 py-2 text-[12px] font-medium text-neutral-900 transition-colors hover:bg-neutral-50 sm:text-[13px]"
              >
                <UnplugIcon className="size-3.5 sm:hidden" />
                Disconnect
              </button>

            </div>

          </div>
        );
      })}

    </div>
  );
};

export default AccountList;