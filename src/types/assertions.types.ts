import type { ITrack } from "./music.types";

export const audioElement = document.getElementById(
  "audio",
) as HTMLAudioElement | null;
export const pogressBar = document.getElementById(
  ".progress",
) as HTMLAudioElement | null;

interface ISpotifyResponse {
  tracks: ITrack[];
}

export async function fetchTracks(): Promise<ITrack[]> {
	const response = await fetch('api/tracks')
	const data = await response.json() as ISpotifyResponse

	return data.tracks
}
