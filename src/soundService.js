import { Howl } from "howler";

const SOUNDS = {
  spin: new Howl({
    src: ["/sounds/spin.mp3"], // From: https://www.freesoundslibrary.com/slot-machine-sound-effects/
    volume: 0.5,
  }),
  win: new Howl({
    src: ["/sounds/win.mp3"], // From: https://www.freesoundslibrary.com/wp-content/uploads/2022/11/explosion-sound-effect.mp3
    volume: 0.8,
  }),
  background: new Howl({
    src: ["/sounds/background.mp3"], // From: https://www.freesoundslibrary.com/cinematic-mysterious-background-sound-effect/
    loop: true,
    volume: 0.3,
  }),
  click: new Howl({
    src: ["/sounds/click.mp3"], // From: https://www.freesoundslibrary.com/camera-clicking-sound-effect/
    volume: 0.7,
  }),
  bonus_background: new Howl({
    src: ["/sounds/bonusbackground.mp3"],
    loop: true,
    volume: 0.4,
  }),
};

let isMuted = false;
let globalVolume = 1.0;

const soundService = {
  play: (soundName) => {
    if (!isMuted && SOUNDS[soundName]) {
      SOUNDS[soundName].play();
    }
  },

  stop: (soundName) => {
    if (SOUNDS[soundName]) {
      SOUNDS[soundName].stop();
    }
  },

  setVolume: (volume) => {
    globalVolume = volume;
    Object.values(SOUNDS).forEach((sound) => sound.volume(volume));
  },

  toggleMute: () => {
    isMuted = !isMuted;
    if (isMuted) {
      Object.values(SOUNDS).forEach((sound) => sound.mute(true));
    } else {
      Object.values(SOUNDS).forEach((sound) => {
        sound.mute(false);
        sound.volume(globalVolume * (sound.originalVolume || 1));
      });
    }
  },

  isMuted: () => isMuted,

  getVolume: () => globalVolume,
};

Object.values(SOUNDS).forEach((sound) => {
  sound.originalVolume = sound.volume();
});

export default soundService;
