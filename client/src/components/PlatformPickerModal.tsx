import { CheckCircle, ExternalLink, XIcon } from "lucide-react";
import { PLATFORMS } from "../assets/assets";

interface PlatformPickerModalProps {
  connectedIds: string[];
  connecting: string | null;
  onClose: () => void;
  onConnect: (platformId: string) => void;
}

const PlatformPickerModal = ({
  connectedIds,
  connecting,
  onClose,
  onConnect,
}: PlatformPickerModalProps) => {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-900/30 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="platform-picker-title"
        className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-xl border border-neutral-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">

          <div>
            <h3
              id="platform-picker-title"
              className="text-[15px] font-semibold text-neutral-900"
            >
              Connect a platform
            </h3>

            <p className="mt-1 text-[12px] text-neutral-500">
              Choose a social account to connect.
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close platform picker"
            className="rounded-md p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            <XIcon className="size-4" />
          </button>

        </div>

        {/* Platform List */}
        <div className="flex flex-col gap-2 p-4 sm:p-5">

          {PLATFORMS.map((p) => {
            const isConnected = connectedIds.includes(p.id);
            const isConnecting = connecting === p.id;

            return (
              <button
                key={p.id}
                type="button"
                disabled={isConnected || isConnecting}
                onClick={() => onConnect(p.id)}
                className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                  isConnected
                    ? "cursor-default border-neutral-200 bg-neutral-50"
                    : "border-neutral-200 bg-white hover:bg-neutral-50"
                } ${isConnecting ? "cursor-wait opacity-60" : ""}`}
              >

                {/* Platform Icon */}
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-white">
                  <p.icon className="size-5 text-neutral-700" />
                </div>

                {/* Platform Details */}
                <div className="min-w-0 flex-1">

                  <p className="text-[13px] font-medium text-neutral-900">
                    {p.name}
                  </p>

                  <p className="mt-0.5 truncate text-[12px] text-neutral-500">
                    {isConnected
                      ? "Already connected"
                      : p.description}
                  </p>

                </div>

                {/* Status */}
                {isConnected && (
                  <CheckCircle className="size-4 shrink-0 text-blue-600" />
                )}

                {isConnecting && (
                  <div className="size-4 shrink-0 animate-spin rounded-full border-2 border-neutral-900 border-t-transparent" />
                )}

                {!isConnected && !isConnecting && (
                  <ExternalLink className="size-3.5 shrink-0 text-neutral-400" />
                )}

              </button>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default PlatformPickerModal;