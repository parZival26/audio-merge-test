import { Download } from "lucide-react";
import { downloadAudio } from "../utils/audioUtils";
import { SUCCESS_MESSAGES, UI_LABELS, AUDIO_CONFIG } from "../constants";

interface MergedAudioResultProps {
  audioUrl: string;
}

export const MergedAudioResult = ({ audioUrl }: MergedAudioResultProps) => {
  const handleDownload = () => {
    downloadAudio(audioUrl, AUDIO_CONFIG.DEFAULT_DOWNLOAD_NAME);
  };

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-green-800 mb-4">
        {SUCCESS_MESSAGES.AUDIO_MERGED}
      </h3>
      <audio controls className="w-full mb-4" src={audioUrl} />
      <button
        onClick={handleDownload}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <Download size={20} />
        {UI_LABELS.DOWNLOAD_BUTTON}
      </button>
    </div>
  );
};
