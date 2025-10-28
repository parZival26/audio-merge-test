import { useState } from "react";
import { ERROR_MESSAGES } from "../constants";
import toWav from "audiobuffer-to-wav";

export const useAudioProcessor = () => {
  const [isReady] = useState(true);
  const [error, setError] = useState("");

  const mergeAudioFiles = async (audio1: File, audio2: File) => {
    try {
      // Crear contexto de audio
      const AudioContextClass =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      const audioContext = new AudioContextClass();

      // Decodificar ambos archivos de audio
      const [buffer1, buffer2] = await Promise.all([
        audio1.arrayBuffer().then((ab) => audioContext.decodeAudioData(ab)),
        audio2.arrayBuffer().then((ab) => audioContext.decodeAudioData(ab)),
      ]);

      // Calcular duración total
      const totalDuration = buffer1.duration + buffer2.duration;
      const numberOfChannels = Math.max(
        buffer1.numberOfChannels,
        buffer2.numberOfChannels
      );
      const sampleRate = audioContext.sampleRate;

      // Crear nuevo buffer para el audio concatenado
      const mergedBuffer = audioContext.createBuffer(
        numberOfChannels,
        Math.ceil(totalDuration * sampleRate),
        sampleRate
      );

      // Copiar datos del primer audio
      for (let channel = 0; channel < numberOfChannels; channel++) {
        const mergedData = mergedBuffer.getChannelData(channel);
        const buffer1Data = buffer1.getChannelData(
          Math.min(channel, buffer1.numberOfChannels - 1)
        );
        mergedData.set(buffer1Data, 0);
      }

      // Copiar datos del segundo audio después del primero
      const offset = buffer1.length;
      for (let channel = 0; channel < numberOfChannels; channel++) {
        const mergedData = mergedBuffer.getChannelData(channel);
        const buffer2Data = buffer2.getChannelData(
          Math.min(channel, buffer2.numberOfChannels - 1)
        );
        mergedData.set(buffer2Data, offset);
      }

      // Convertir el buffer a WAV y crear Blob
      const wavArrayBuffer = toWav(mergedBuffer);
      const wavBlob = new Blob([wavArrayBuffer], { type: "audio/wav" });
      const url = URL.createObjectURL(wavBlob);

      // Cerrar el contexto de audio
      await audioContext.close();

      return url;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : ERROR_MESSAGES.UNKNOWN_ERROR;
      throw new Error(`${ERROR_MESSAGES.PROCESSING_ERROR}: ${errorMessage}`);
    }
  };

  return {
    isReady,
    error,
    setError,
    mergeAudioFiles,
  };
};
