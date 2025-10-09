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

function createExplosion() {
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
}

if (lovePageBody) {
    lovePageBody.addEventListener('click', createExplosion);
    lovePageBody.addEventListener('touchstart', createExplosion);
}