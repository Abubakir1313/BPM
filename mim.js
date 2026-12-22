
const dot = document.getElementById("dot");
const track = document.getElementById("track");
const bpmText = document.getElementById("bpmText");

let bpm = 150;
let position = 0;
let direction = 1;
let running = true;
let previousTime = 0;

const audio = new AudioContext();

function playSound() {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = "square";
    oscillator.frequency.value = 180;

    gain.gain.setValueAtTime(0.5, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001, audio.currentTime + 0.08
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.08);
}

function setBPM(value, button) {
    bpm = value;
    bpmText.textContent = value + " BPM";

    document.querySelectorAll(".buttons button")
    .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
}

function toggle() {
    running = !running;
    document.getElementById("stopBtn").textContent =
        running ? "STOP" : "START";

    previousTime = 0;

    if (running) requestAnimationFrame(animate);
}

function animate(time) {
    if (!running) return;

    if (previousTime === 0) previousTime = time;

    let delta = (time - previousTime) / 1000;
    previousTime = time;

    let max = track.clientWidth - dot.offsetWidth;

    position += direction * max * bpm / 60 * delta;

    if (position >= max) {
        position = max;
        direction = -1;
        playSound();
    }

    if (position <= 0) {
        position = 0;
        direction = 1;
        playSound();
    }

    dot.style.left = position + "px";

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
