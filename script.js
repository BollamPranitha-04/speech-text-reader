 const textInput = document.getElementById("text");
const pitch = document.getElementById("pitch");
const rate = document.getElementById("rate");
const volume = document.getElementById("volume");

const speakBtn = document.getElementById("speak");
const pauseBtn = document.getElementById("pause");
const resumeBtn = document.getElementById("resume");
const stopBtn = document.getElementById("stop");

let utterance;

// Speak Text
speakBtn.addEventListener("click", () => {
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel(); // stop current speech
  }
  utterance = new SpeechSynthesisUtterance(textInput.value);
  utterance.pitch = pitch.value;
  utterance.rate = rate.value;
  utterance.volume = volume.value;
  speechSynthesis.speak(utterance);
});

// Pause
pauseBtn.addEventListener("click", () => {
  if (speechSynthesis.speaking && !speechSynthesis.paused) {
    speechSynthesis.pause();
  }
});

// Resume
resumeBtn.addEventListener("click", () => {
  if (speechSynthesis.paused) {
    speechSynthesis.resume();
  }
});

// Stop
stopBtn.addEventListener("click", () => {
  speechSynthesis.cancel();
});
