let isStarted = false;
let audioPlayer;

document.addEventListener('DOMContentLoaded', () => {
    audioPlayer = document.getElementById('bg-music');
});

document.getElementById('start-btn').addEventListener('click', () => {
    if (isStarted) return;
    
    // Attempt to play immediately on user interaction
    if (audioPlayer) {
        // Set exact time format natively
        audioPlayer.currentTime = 43;
        audioPlayer.play().then(() => {
            isStarted = true;
            transitionAndStartHeart();
        }).catch(err => {
            console.error("Audio playback failed:", err);
            alert("Could not play audio. Please ensure you have added a 'music.mp3' file to the folder.");
            // Still run the animation even if audio fails!
            isStarted = true;
            transitionAndStartHeart();
        });
    } else {
        console.error("Audio element not found!");
    }
});

function transitionAndStartHeart() {
    // UI Transition
    const landing = document.getElementById('landing-state');
    const animation = document.getElementById('animation-state');

    landing.classList.add('fade-out');
    
    setTimeout(() => {
        landing.style.display = 'none';
        animation.classList.remove('hidden');
        
        // Start effects
        createParticles();
        drawHeartAndFlowers();
    }, 1500);
}

function createParticles() {
    const container = document.querySelector('.main-container');
    const particlesDiv = document.createElement('div');
    particlesDiv.className = 'particles';
    container.appendChild(particlesDiv);

    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        
        p.innerHTML = '❤'; // Make it a heart
        
        const size = Math.random() * 15 + 10; // Random font size
        p.style.fontSize = `${size}px`;
        p.style.color = '#ef4444'; // Red color
        
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100 + 100}%`;
        p.style.animationDelay = `${Math.random() * 10}s`;
        
        const blurAmount = Math.random() * 3 + 1; // 1px to 4px blur
        p.style.filter = `blur(${blurAmount}px)`;
        
        const opacity = Math.random() * 0.5 + 0.3; // 0.3 to 0.8
        p.style.setProperty('--target-opacity', opacity.toString());
        
        particlesDiv.appendChild(p);
    }
}

function drawHeartAndFlowers() {
    // Show the love text, pictures, and credits shortly after particles start
    setTimeout(() => {
        const picContainer = document.getElementById('picture-container');
        if (picContainer) picContainer.classList.add('show');

        const heartText = document.getElementById('heart-text');
        if (heartText) heartText.classList.add('show');
        
        const credits = document.getElementById('credits');
        if (credits) credits.classList.add('show');
    }, 1000);
}
