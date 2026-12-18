import { createAudioPlayer, type AudioPlayer } from "expo-audio";

let successPlayer: AudioPlayer | null = null;

export async function loadSounds() {
  try {
    successPlayer?.remove();
    successPlayer = createAudioPlayer(
      require("../../assets/sounds/success.mp3")
    );
  } catch {
    successPlayer = null;
  }
}

export async function playSuccess() {
  try {
    if (successPlayer) {
      await successPlayer.seekTo(0);
      successPlayer.play();
    }
  } catch {
    // ignore playback errors
  }
}

export async function unloadSounds() {
  try {
    successPlayer?.remove();
  } catch {
    // ignore
  }
  successPlayer = null;
}
