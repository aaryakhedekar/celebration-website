document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    const nameInput = document.getElementById('nameInput');
    const messageDisplay = document.getElementById('message');
    const inputGroup = document.getElementById('inputGroup');
    const instruction = document.getElementById('instruction');
    const greeting = document.getElementById('greeting');
    const card = document.getElementById('mainCard');

    function fireConfetti() {
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff9a9e', '#fecfef']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff9a9e', '#fecfef']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
        
        // Add a central burst as well
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }

    submitBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        
        if (name) {
            // Hide input
            inputGroup.classList.add('hidden');
            instruction.classList.add('hidden');
            
            // Adjust greeting and show message
            greeting.textContent = 'Yay!';
            messageDisplay.innerHTML = `Hello, <span style="color: #fecfef">${name}</span>! <br> Hope you have a fantastic day! 🎉`;
            messageDisplay.classList.remove('hidden');
            
            // Add a small pulse animation to the card
            card.style.transform = 'scale(1.05)';
            setTimeout(() => {
                card.style.transform = 'translateY(-5px)';
            }, 300);

            // Trigger the celebration!
            fireConfetti();
        } else {
            // Shake horizontal if empty
            nameInput.style.transform = 'translateX(10px)';
            setTimeout(() => nameInput.style.transform = 'translateX(-10px)', 100);
            setTimeout(() => nameInput.style.transform = 'translateX(10px)', 200);
            setTimeout(() => nameInput.style.transform = 'translateX(0)', 300);
            
            nameInput.placeholder = 'Please enter a name first!';
        }
    });

    // Enter key support
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitBtn.click();
        }
    });
});
