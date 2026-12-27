import {
  AlertCircleIcon,
  CheckCircleIcon,
  Plus,
  UnplugIcon,
} from "lucide-react";
import { PLATFORMS } from "../assets/assets";

interface AccountListProps {
  accounts: any[];
  onDisconnect: () => (accountId: string) => Promise<void>;
}

const AccountList = ({ accounts, onDisconnect }: AccountListProps) => {
  const handleDisconnect = async (accountId: string) => {
    const confirm = window.confirm(
      "Are you sure you want to disconnect this account?",
    );

    if (!confirm) return;

    await onDisconnect(accountId);
  };

  if (accounts.length === 0) {
    return (
      <div>
        <div>
          <Plus className="size-6 opacity-50" />
        </div>
        <p>No accounst connected</p>
        <p>Connect your first social platform</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {accounts.map((account, index) => {
        const meta = PLATFORMS.find((p) => p.id === account.platform);

        if (!meta) return null;

        return (
          <div key={index}>
            <div>
              <meta.icon className="size-6 text-slate-500" />
            </div>
            <div>
              <div>{account.handle}</div>
              <div>{meta.name}</div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {account.status === "connected" ? (
                <>
                  <CheckCircleIcon className="size-4 text-amber-500" />
                  <span>Connected</span>
                </>
              ) : (
                <>
                  <AlertCircleIcon className="size-4 text-amber-400" />
                  <span>Disconnected</span>
                </>
              )}
            </div>

            <button
              onClick={() => handleDisconnect(account._id)}
              title="Disconnect account"
            >
              <UnplugIcon className="size-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default AccountList;
