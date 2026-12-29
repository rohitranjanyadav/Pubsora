import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useOutletContext } from "react-router-dom";
import { dummyAccountsData, PLATFORMS } from "../assets/assets";
import AccountList from "../components/AccountList";
import PlatformPickerModal from "../components/PlatformPickerModal";

type AccountsLayoutContext = {
  setHeaderAction: Dispatch<SetStateAction<(() => void) | null>>;
};

const Accounts = () => {
  const { setHeaderAction } = useOutletContext<AccountsLayoutContext>();

  const [accounts, setAccounts] = useState<any[]>([]);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [showPlatformPicker, setShowPlatformPicker] = useState(false);

  const fetchAccounts = async (
    isSync = false,
    platform?: string | null,
    successMsg?: string,
  ) => {
    setAccounts(dummyAccountsData);
    console.log(isSync, platform, successMsg);
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  // Register the Connect Account action in the shared top navigation.
  useEffect(() => {
    setHeaderAction(() => () => setShowPlatformPicker(true));

    return () => {
      setHeaderAction(null);
    };
  }, [setHeaderAction]);

  const handleConnect = async (platformId: string) => {
    setConnecting(platformId);

    setTimeout(() => {
      setConnecting(null);
      setAccounts((prev) => [...prev, dummyAccountsData[0]]);
      setShowPlatformPicker(false);
    }, 1000);
  };

  const handleDisconnect = async (accountId: string) => {
    setAccounts(accounts.filter((a) => a._id !== accountId));
  };

  const connectedIds = accounts.map((a) => a.platform);

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-[26px]">
          Connected accounts
        </h2>

        <p className="mt-1 text-sm text-neutral-500 sm:text-[15px]">
          {accounts.length} of {PLATFORMS.length} platforms connected
        </p>
      </div>

      {/* Platform Picker Modal */}
      {showPlatformPicker && (
        <PlatformPickerModal
          connectedIds={connectedIds}
          connecting={connecting}
          onClose={() => setShowPlatformPicker(false)}
          onConnect={handleConnect}
        />
      )}

      {/* Connected Accounts */}
      <AccountList accounts={accounts} onDisconnect={handleDisconnect} />
    </div>
  );
};

export default Accounts;
