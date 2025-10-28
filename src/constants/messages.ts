// Mensajes de error
export const ERROR_MESSAGES = {
  INVALID_AUDIO_FILE: "Por favor selecciona un archivo de audio válido",
  MISSING_FILES: "Por favor selecciona ambos archivos de audio",
  PROCESSOR_LOAD_ERROR: "Error al inicializar el procesador de audio",
  PROCESSING_ERROR: "Error al procesar los audios",
  UNKNOWN_ERROR: "Error desconocido",
} as const;

// Mensajes de éxito
export const SUCCESS_MESSAGES = {
  AUDIO_MERGED: "¡Audio unido exitosamente!",
} as const;

// Mensajes informativos
export const INFO_MESSAGES = {
  PROCESSOR_AUTO_LOAD:
    "Procesamiento nativo del navegador - rápido y eficiente",
  SELECT_BOTH_FILES: "Sube dos archivos de audio y únelos en uno solo",
} as const;

// Etiquetas de UI
export const UI_LABELS = {
  FIRST_AUDIO: "Primer Audio",
  SECOND_AUDIO: "Segundo Audio",
  MERGE_BUTTON: "Unir Audios",
  PROCESSING: "Procesando...",
  DOWNLOAD_BUTTON: "Descargar Audio Unido",
  UPLOAD_PLACEHOLDER: "Click para subir archivo",
  PAGE_TITLE: "Unir Archivos de Audio",
} as const;
