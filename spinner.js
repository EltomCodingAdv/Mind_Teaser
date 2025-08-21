document.addEventListener('DOMContentLoaded', () => {
    const spinner = document.getElementById('spinner');
    const directionButton = document.getElementById('direction-button');
    const speedSlider = document.getElementById('speed-slider');
    const pyroButton = document.getElementById('pyro-button');
    const spinCounter = document.getElementById('spin-counter');
    const messageArea = document.getElementById('message-area');

    let rotation = 0;
    let spinCount = 0;
    let direction = 1; // 1 for clockwise, -1 for counter-clockwise

    let velocity = 0;
    let isDragging = false;
    let lastAngle = 0;
    const friction = 0.985; // How quickly the spinner slows down
    let animationFrameId;

    function spinLoop() {
        if (Math.abs(velocity) > 0.05) {
            rotation += velocity * direction;
            velocity *= friction;
            spinner.style.transform = `rotate(${rotation}deg)`;

            const fullRotations = Math.floor(Math.abs(rotation) / 360);
            if (fullRotations > spinCount) {
                spinCount = fullRotations;
                updateSpinCounter();
                checkMilestones();
            }
            animationFrameId = requestAnimationFrame(spinLoop);
        } else {
            velocity = 0;
        }
    }

    function getAngle(e) {
        const rect = spinner.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const clientX = e.clientX || e.touches[0].clientX;
        const clientY = e.clientY || e.touches[0].clientY;
        return Math.atan2(clientY - centerY, clientX - centerX);
    }

    function startDrag(e) {
        e.preventDefault();
        isDragging = true;
        velocity = 0; // Stop any previous spin
        cancelAnimationFrame(animationFrameId);
        lastAngle = getAngle(e);
    }

    function onDrag(e) {
        if (!isDragging) return;
        e.preventDefault();
        const currentAngle = getAngle(e);
        let angleDiff = currentAngle - lastAngle;

        // Handle angle wrapping around PI
        if (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
        if (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

        const speedMultiplier = parseInt(speedSlider.value, 10) / 2;
        velocity = (angleDiff * (180 / Math.PI)) * speedMultiplier;

        rotation += velocity * direction;
        spinner.style.transform = `rotate(${rotation}deg)`;
        lastAngle = currentAngle;
    }

    function endDrag(e) {
        if (!isDragging) return;
        e.preventDefault();
        isDragging = false;
        requestAnimationFrame(spinLoop);
    }

    spinner.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', endDrag);
    spinner.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', onDrag, { passive: false });
    document.addEventListener('touchend', endDrag);


    // --- Controls ---
    directionButton.addEventListener('click', () => {
        direction *= -1;
    });

    pyroButton.addEventListener('click', () => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) {
                return clearInterval(interval);
            }
            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
        displayMessage("PYRO!");
    });

    // --- Stats and Messages ---
    function updateSpinCounter() {
        spinCounter.textContent = spinCount;
    }

    const milestones = {
        10: "You're on a roll!",
        25: "Amazing! Keep it up!",
        50: "Halfway to 100! You're a star!",
        100: "100 SPINS! You're a legend!"
    };
    let triggeredMilestones = new Set();

    function checkMilestones() {
        for (const [count, message] of Object.entries(milestones)) {
            if (spinCount >= count && !triggeredMilestones.has(count)) {
                triggeredMilestones.add(count);
                displayMessage(message);
                if (parseInt(count) === 100) {
                    pyroButton.click();
                } else {
                    confetti({ particleCount: count * 3, spread: 100, origin: { y: 0.6 } });
                }
            }
        }
    }

    function displayMessage(text) {
        messageArea.textContent = text;
        setTimeout(() => {
            if (messageArea.textContent === text) {
                messageArea.textContent = '';
            }
        }, 3000);
    }
});
