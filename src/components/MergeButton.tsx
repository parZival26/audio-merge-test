import { PlayCircle, Loader2 } from "lucide-react";
import { UI_LABELS } from "../constants";

interface MergeButtonProps {
  onClick: () => void;
  disabled: boolean;
  isProcessing: boolean;
}

export const MergeButton = ({
  onClick,
  disabled,
  isProcessing,
}: MergeButtonProps) => {
  return (
    <div className="flex justify-center mb-8">
      <button
        onClick={onClick}
        disabled={disabled}
        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-colors flex items-center gap-2"
      >
        {isProcessing ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            {UI_LABELS.PROCESSING}
          </>
        ) : (
          <>
            <PlayCircle size={20} />
            {UI_LABELS.MERGE_BUTTON}
          </>
        )}
      </button>
    </div>
  );
};
