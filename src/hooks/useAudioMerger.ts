import { useState } from "react";
import { useAudioProcessor } from "./useAudioProcessor";
import { ERROR_MESSAGES } from "../constants";

export const useAudioMerger = () => {
  const [audio1, setAudio1] = useState<File | null>(null);
  const [audio2, setAudio2] = useState<File | null>(null);
  const [mergedAudio, setMergedAudio] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const { isReady, error, setError, mergeAudioFiles } = useAudioProcessor();

  const handleFileChange = (file: File | null, audioNumber: 1 | 2) => {
    if (file && file.type.startsWith("audio/")) {
      if (audioNumber === 1) {
        setAudio1(file);
      } else {
        setAudio2(file);
      }
      setError("");
    } else if (file) {
      setError(ERROR_MESSAGES.INVALID_AUDIO_FILE);
    }
  };

  const mergeAudios = async () => {
    if (!audio1 || !audio2) {
      setError(ERROR_MESSAGES.MISSING_FILES);
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      const url = await mergeAudioFiles(audio1, audio2);
      setMergedAudio(url);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Error desconocido";
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    audio1,
    audio2,
    mergedAudio,
    isProcessing,
    error,
    isReady,
    handleFileChange,
    mergeAudios,
  };
};
