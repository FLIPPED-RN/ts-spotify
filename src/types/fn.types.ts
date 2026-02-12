import type { ITrack } from "./music.types";

type TPlayFunction = (track: string) => void;
type TVolumeFunction = (level: number) => void;

export const play: TPlayFunction = (track) => {
  console.log(`играет: ${track}`);
};

// function setVolume(level: number): void {
//   if (level < 0 || level > 100) {
//     throw new Error("Volume level must be between 0 and 100");
//   }
//   console.log(`громкость: ${level}`);
// }

export const setVolume: TVolumeFunction = function (level) {
  if (level < 0 || level > 100) {
    throw new Error("Volume level must be between 0 and 100");
  }
  console.log(`громкость: ${level}`);
};

export function addToQueue(
  track: ITrack,
  position: number = 1,
  isPlayNext: boolean = false,
): void {
  //logic
	console.log(
		`${track.title} ${position} ${isPlayNext}`
	)
}
