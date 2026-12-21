let audioContext = null;

function getAudioContext() {
    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            return null;
        }

        audioContext = new AudioContextClass();
    }

    return audioContext;
}

export function playSound(
    frequency = 440,
    duration = 0.15,
    type = "sine"
) {
    const context = getAudioContext();

    if (!context) return;

    if (context.state === "suspended") {
        context.resume();
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.15, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        context.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + duration);
}

export function playClickSound() {
    playSound(600, 0.08);
}

export function playSuccessSound() {
    playSound(880, 0.15);
    setTimeout(() => playSound(1100, 0.2), 120);
}

export function playFailSound() {
    playSound(220, 0.25, "triangle");
}
