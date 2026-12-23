const STORAGE_KEY = "flageeks-sound";

const NOTE_GAP = 0.12; // Seconds from the start of a note to the start of the next one.
const NOTE_LENGTH = 0.3;
const VOLUME = 0.25;

const picker = document.getElementById("sound-select");

let context = null; // Browsers allow sound only after a press, so the first answer creates it.

/** Plays the notes one after another. Without sound, the quiz still works. */
function play(notes) {
  if (picker.value === "off") return;
  try {
    context ??= new AudioContext();
    if (context.state !== "running") context.resume().catch(() => {});
    notes.forEach((frequency, index) => {
      const start = context.currentTime + index * NOTE_GAP;
      const note = context.createOscillator();
      const volume = context.createGain();
      note.type = "triangle";
      note.frequency.value = frequency;
      // A note that starts or ends at full volume clicks.
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(VOLUME, start + 0.01);
      volume.gain.exponentialRampToValueAtTime(0.001, start + NOTE_LENGTH);
      note.connect(volume).connect(context.destination);
      note.start(start);
      note.stop(start + NOTE_LENGTH);
    });
  } catch {}
}

export const playRight = () => play([523.25, 783.99]);
export const playWrong = () => play([311.13, 233.08]);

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
