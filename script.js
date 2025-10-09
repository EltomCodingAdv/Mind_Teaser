const words = [
    "I Love You", "I Luv Ya", "Ti amo", "Je t'aime",
    "Ek het jou lief", "Te quiero", "Eu te amo"
];

const wordContainer = document.getElementById('word-container');

function createFloatingWord() {
    const wordElement = document.createElement('div');
    wordElement.className = 'floating-word';
    wordElement.textContent = words[Math.floor(Math.random() * words.length)];

    wordElement.style.left = `${Math.random() * 100}vw`;
    wordElement.style.top = '-10vh';
    wordElement.style.animationDuration = `${10 + Math.random() * 10}s`;
    wordElement.style.fontSize = `${1 + Math.random() * 1.5}rem`;

    wordContainer.appendChild(wordElement);

    setTimeout(() => {
        wordElement.remove();
    }, 20000); // Remove the word after 20 seconds
}

if (wordContainer) {
    setInterval(createFloatingWord, 1000);
}

const explosionContainer = document.getElementById('explosion-container');
const lovePageBody = document.querySelector('.love-page');

function createExplosion(event) {
    const randomWord = words[Math.floor(Math.random() * words.length)];

    explosionContainer.innerHTML = `
        <div class="explosion">
            <div class="explosion-heart">❤️</div>
            <div class="explosion-text">${randomWord}</div>
        </div>
    `;

    explosionContainer.style.display = 'flex';

    setTimeout(() => {
        explosionContainer.style.display = 'none';
        explosionContainer.innerHTML = '';
    }, 1000); // Hide after 1 second

    if (window.tsParticles && event) {
        const clickX = event.clientX;
        const clickY = event.clientY;

        tsParticles.load("fireworks-canvas", {
            preset: "fireworks",
            fullScreen: {
                zIndex: 101 // Place it on top of other content temporarily
            },
            emitters: [{
                position: {
                    x: (clickX / window.innerWidth) * 100,
                    y: (clickY / window.innerHeight) * 100
                },
                rate: {
                    quantity: 5,
                    delay: 0.1
                },
                life: {
                    count: 1,
                    duration: 0.2,
                    delay: 0.2
                }
            }]
        });
    }
}

if (lovePageBody) {
    lovePageBody.addEventListener('click', createExplosion);
    lovePageBody.addEventListener('touchstart', (e) => {
        e.preventDefault();
        createExplosion(e.touches[0]);
    });
}