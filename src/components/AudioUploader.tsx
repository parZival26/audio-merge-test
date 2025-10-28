import { Upload } from "lucide-react";
import { UI_LABELS } from "../constants";

interface AudioUploaderProps {
  label: string;
  audioFile: File | null;
  onFileChange: (file: File | null) => void;
  inputId: string;
}

export const AudioUploader = ({
  label,
  audioFile,
  onFileChange,
  inputId,
}: AudioUploaderProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onFileChange(file);
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
        <input
          type="file"
          accept="audio/*"
          onChange={handleChange}
          className="hidden"
          id={inputId}
        />
        <label htmlFor={inputId} className="cursor-pointer">
          <Upload className="mx-auto mb-3 text-gray-400" size={32} />
          <p className="text-sm text-gray-600">
            {audioFile ? audioFile.name : UI_LABELS.UPLOAD_PLACEHOLDER}
          </p>
        </label>
      </div>
      {audioFile && (
        <audio
          controls
          className="w-full"
          src={URL.createObjectURL(audioFile)}
        />
      )}
    </div>
  );
};
