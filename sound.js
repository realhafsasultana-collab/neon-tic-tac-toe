
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = "sine") {
    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.15, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function moveSound() {
    playSound(600, 0.12);
}

function winSound() {
    playSound(700, 0.15);
    setTimeout(() => playSound(900, 0.2), 150);
    setTimeout(() => playSound(1100, 0.3), 300);
}

function drawSound() {
    playSound(300, 0.3);
}

function buttonSound() {
    playSound(450, 0.1);
}
