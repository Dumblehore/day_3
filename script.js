document.addEventListener('DOMContentLoaded', () => {
    // 1. Mood Check-in
    const moodButtons = document.querySelectorAll('.pill');
    const moodResponse = document.getElementById('mood-response');

    const moodMessages = {
        crampy: "It's okay. Heat, rest, and time. Your body is doing a lot right now.",
        tired: "You have full permission to do absolutely nothing today.",
        emotional: "Feel whatever you need to feel. It's all valid, and it will pass.",
        irritable: "Take a deep breath. You don't have to carry it all right now.",
        okayish: "Steady and soft. You're doing great."
    };

    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            moodButtons.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            // Show message
            const mood = btn.getAttribute('data-mood');
            moodResponse.textContent = moodMessages[mood];
            moodResponse.classList.remove('hidden');
        });
    });

    // 2. Breathing Exercise
    const breatheBtn = document.getElementById('breathe-btn');
    const breatheCircle = document.querySelector('.breathing-circle');
    const breatheText = document.getElementById('breathing-text');
    let breathingInterval;
    let isBreathing = false;

    const breatheCycle = () => {
        breatheText.textContent = "Breathe In...";
        breatheCircle.style.transform = "scale(1.5)";
        
        setTimeout(() => {
            if (!isBreathing) return;
            breatheText.textContent = "Hold...";
            
            setTimeout(() => {
                if (!isBreathing) return;
                breatheText.textContent = "Breathe Out...";
                breatheCircle.style.transform = "scale(1)";
            }, 4000); // Hold for 4s
            
        }, 4000); // Inhale for 4s
    };

    breatheBtn.addEventListener('click', () => {
        if (isBreathing) {
            // Stop
            isBreathing = false;
            clearInterval(breathingInterval);
            breatheBtn.textContent = "Start Breathing";
            breatheText.textContent = "Ready";
            breatheCircle.style.transform = "scale(1)";
        } else {
            // Start
            isBreathing = true;
            breatheBtn.textContent = "Stop Breathing";
            breatheCycle();
            breathingInterval = setInterval(breatheCycle, 12000); // 4 + 4 + 4 = 12s cycle
        }
    });

    // 3. Heating Pad Timer
    const timerBtn = document.getElementById('timer-btn');
    const timerReset = document.getElementById('timer-reset');
    const timeDisplay = document.getElementById('time-display');
    const timerProgress = document.querySelector('.timer-ring-progress');
    
    let timerInterval;
    let timeLeft = 20 * 60; // 20 minutes in seconds
    const totalTime = 20 * 60;
    let isTimerRunning = false;
    const circleCircumference = 339.292; // 2 * pi * r (r=54)

    const updateTimerDisplay = () => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const offset = circleCircumference - (timeLeft / totalTime) * circleCircumference;
        timerProgress.style.strokeDashoffset = offset;
    };

    timerBtn.addEventListener('click', () => {
        if (isTimerRunning) {
            // Pause
            clearInterval(timerInterval);
            isTimerRunning = false;
            timerBtn.textContent = "Resume";
        } else {
            // Start
            isTimerRunning = true;
            timerBtn.textContent = "Pause";
            timerReset.classList.remove('hidden');
            
            if (timeLeft === 0) {
                timeLeft = totalTime;
            }
            
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    isTimerRunning = false;
                    timerBtn.textContent = "Start Timer";
                    timeDisplay.textContent = "Done!";
                    timerProgress.style.strokeDashoffset = circleCircumference;
                }
            }, 1000);
        }
    });

    timerReset.addEventListener('click', () => {
        clearInterval(timerInterval);
        isTimerRunning = false;
        timeLeft = totalTime;
        updateTimerDisplay();
        timerBtn.textContent = "Start Timer";
        timerReset.classList.add('hidden');
    });

    // 4. Affirmations Carousel
    const affirmations = [
        "Your body is doing hard work today.",
        "Rest is productive.",
        "You are allowed to go slow.",
        "Listen to what your body needs right now.",
        "It's okay to just exist today.",
        "Softness is a strength."
    ];
    
    const affirmationText = document.getElementById('affirmation-text');
    const affirmationSection = document.querySelector('.affirmations');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let currentAffirmation = 0;
    let affirmationInterval;

    // Create dots
    affirmations.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (idx === 0) dot.classList.add('active');
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.dot');

    const changeAffirmation = (index) => {
        affirmationText.style.opacity = '0';
        
        setTimeout(() => {
            currentAffirmation = index;
            affirmationText.textContent = affirmations[currentAffirmation];
            
            dots.forEach(d => d.classList.remove('active'));
            dots[currentAffirmation].classList.add('active');
            
            affirmationText.style.opacity = '1';
        }, 500); // Wait for fade out
    };

    const nextAffirmation = () => {
        let nextIndex = (currentAffirmation + 1) % affirmations.length;
        changeAffirmation(nextIndex);
    };

    const startAffirmationRotation = () => {
        clearInterval(affirmationInterval);
        affirmationInterval = setInterval(nextAffirmation, 8000);
    };

    // User clicking to advance
    affirmationSection.addEventListener('click', () => {
        nextAffirmation();
        startAffirmationRotation(); // Reset timer
    });

    startAffirmationRotation();

    // 5. Comfort Checklist
    const listItems = document.querySelectorAll('.task-item');
    listItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('completed');
        });
    });
});
