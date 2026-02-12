// enum EnumAudioQuality {
//   LOW = "MP3",
//   HIGH = "WAV",
//   LOSSLESS = "FLAC",
// }

export const AudioQuality={
	LOW: "MP3",
  HIGH: "WAV",
  LOSSLESS: "FLAC"
} as const

export type AudioQuality = typeof AudioQuality[keyof typeof AudioQuality]