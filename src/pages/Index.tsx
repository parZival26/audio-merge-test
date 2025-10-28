import { useAudioMerger } from "../hooks";
import {
  AudioUploader,
  ErrorAlert,
  MergeButton,
  MergedAudioResult,
} from "../components";

export default function Index() {
  const {
    audio1,
    audio2,
    mergedAudio,
    isProcessing,
    error,
    handleFileChange,
    mergeAudios,
  } = useAudioMerger();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Unir Archivos de Audio
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Sube dos archivos de audio y únelos en uno solo
          </p>

          <ErrorAlert message={error} />

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <AudioUploader
              label="Primer Audio"
              audioFile={audio1}
              onFileChange={(file) => handleFileChange(file, 1)}
              inputId="audio1"
            />

            <AudioUploader
              label="Segundo Audio"
              audioFile={audio2}
              onFileChange={(file) => handleFileChange(file, 2)}
              inputId="audio2"
            />
          </div>

          <MergeButton
            onClick={mergeAudios}
            disabled={!audio1 || !audio2 || isProcessing}
            isProcessing={isProcessing}
          />

          {mergedAudio && <MergedAudioResult audioUrl={mergedAudio} />}

          {!isProcessing && (
            <p className="text-center text-sm text-gray-500 mt-4">
              ⚡ Procesamiento rápido usando Web Audio API nativo del navegador
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
