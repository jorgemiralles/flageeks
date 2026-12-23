const STORAGE_KEY = "flageeks-sound";

const VOLUME = 0.32;
const RIGHT = { notes: [523.25, 659.26, 783.99], gap: 0.09 }; // The gap is in seconds, from the start of a note to the next one.
const WRONG = { notes: [392, 311.13], gap: 0.14 };

const picker = document.getElementById("sound-select");

let context = null; // Browsers allow sound only after a press, so the first answer creates it.

/** Plays a plain tone that fades out. */
function playTone(frequency, start, length, loudness) {
  const tone = context.createOscillator();
  const volume = context.createGain();
  tone.frequency.value = frequency;
  // A tone that starts or ends at full volume clicks.
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(loudness, start + 0.008);
  volume.gain.exponentialRampToValueAtTime(0.001, start + length);
  tone.connect(volume).connect(context.destination);
  tone.start(start);
  tone.stop(start + length);
}

/** Plays the notes one after another, like a marimba. Without sound, the quiz still works. */
function play({ notes, gap }) {
  if (picker.value === "off") return;
  try {
    context ??= new AudioContext();
    if (context.state !== "running") context.resume().catch(() => {});
    notes.forEach((frequency, index) => {
      const start = context.currentTime + index * gap;
      playTone(frequency, start, 0.28, VOLUME);
      playTone(frequency * 4, start, 0.07, VOLUME * 0.35); // The knock of the wood, two octaves higher.
    });
  } catch {}
}

export const playRight = () => play(RIGHT);
export const playWrong = () => play(WRONG);

// Storage can be blocked: the sound still changes, but isn't remembered.
picker.addEventListener("change", () => {
  try {
    if (picker.value === "off") localStorage.setItem(STORAGE_KEY, "off");
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
});

try {
  if (localStorage.getItem(STORAGE_KEY) === "off") picker.value = "off";
} catch {}
