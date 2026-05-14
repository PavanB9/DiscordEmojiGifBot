export const DEFAULT_DELAY_MS = 650;
export const COOLDOWN_MS = 5_000;

export const animations = {
  smile: {
    label: "Smile",
    frames: ["🙂", "😮", "😲", "😳", "🙂"]
  },
  hype: {
    label: "Hype",
    frames: ["😐", "🙂", "😄", "🤩", "😎", "🤩"]
  },
  sleepy: {
    label: "Sleepy",
    frames: ["🙂", "😌", "😴", "💤", "😴"]
  },
  panic: {
    label: "Panic",
    frames: ["🙂", "😟", "😨", "😱", "😳", "🙂"]
  }
};

export function getAnimation(name) {
  return animations[name] ?? animations.smile;
}

export function animationChoices() {
  return Object.entries(animations).map(([value, animation]) => ({
    name: animation.label,
    value
  }));
}
