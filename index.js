// select all buttons with class drum
const drumButtons = document.querySelectorAll('.drum');
const soundMap = {
    'w': 'sounds/tom-1.mp3',
    'a': 'sounds/tom-2.mp3',
    's': 'sounds/tom-3.mp3',
    'd': 'sounds/tom-4.mp3',
    'j': 'sounds/snare.mp3',
    'k': 'sounds/crash.mp3',
    'l': 'sounds/kick-bass.mp3'
};
// Detecting keyboard press and playing sound
function handleDrumHit(key) {
    const soundFilePath = soundMap[key];
    if (!soundFilePath) {
        return;
    }
    const audio = new Audio(soundFilePath);
    audio.play();
    buttonAnimation(key);
};

//  Function to play sound

// Function to animate button
function buttonAnimation(currentKey) {
    
    const activeButton = document.querySelector(`.${currentKey}`);

    if (activeButton) {
        activeButton.classList.add('pressed');
        setTimeout(() => {
            activeButton.classList.remove('pressed');
        }, ANIMATION_DURATION_MS);
    }
}

// The duration for the button animation in milliseconds (150ms is within the 150-200ms range).
const ANIMATION_DURATION_MS = 150ms;

// --- Core Logic Functions ---



// --- Event Listeners ---
drumButtons.forEach(button => {
    button.addEventListener('click', function() {
        const buttonKey = this.innerHTML;
        handleDrumHit(buttonKey);
    });
});
document.addEventListener('keydown', event => {
    const pressedKey = event.key.toLowerCase();
    handleDrumHit(pressedKey);
});
