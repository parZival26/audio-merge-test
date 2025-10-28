// Tipos relacionados con archivos de audio
export interface AudioFile extends File {
  type: `audio/${string}`;
}

// Estado del hook useAudioMerger
export interface AudioMergerState {
  audio1: File | null;
  audio2: File | null;
  mergedAudio: string | null;
  isProcessing: boolean;
  error: string;
  ffmpegLoaded: boolean;
}

// Props de componentes
export interface AudioUploaderProps {
  label: string;
  audioFile: File | null;
  onFileChange: (file: File | null) => void;
  inputId: string;
}

export interface ErrorAlertProps {
  message: string;
}

export interface MergeButtonProps {
  onClick: () => void;
  disabled: boolean;
  isProcessing: boolean;
}

export interface MergedAudioResultProps {
  audioUrl: string;
}

// Tipos de FFmpeg
export type AudioNumber = 1 | 2;

export interface FFmpegState {
  ffmpegLoaded: boolean;
  error: string;
}
