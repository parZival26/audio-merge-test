export const downloadAudio = (
  audioUrl: string,
  filename: string = "audio_unido.mp3"
) => {
  const a = document.createElement("a");
  a.href = audioUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

export const createObjectURL = (file: File): string => {
  return URL.createObjectURL(file);
};
