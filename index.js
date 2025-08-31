let totalMinutes = 60;
const timerDisplay = document.getElementById('timer');
const messageDisplay = document.getElementById('message');

function updateTimer() {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    const formattedTime = 
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

    timerDisplay.textContent = formattedTime;
    if (totalMinutes === 29) { 
        messageDisplay.textContent = 'Залишилось менше половини часу!';
    }
    totalMinutes--
    if (totalMinutes < 0) {
        clearInterval(timerInterval);
        timerDisplay.textContent = '00:00';
        messageDisplay.textContent = 'Час вийшов!';
    }
}
const timerInterval = setInterval(updateTimer, 6000);
updateTimer();

//2


const timerDisplay2 = document.getElementById('timer-display');
const startButton = document.getElementById('start-button');
let timerId;
let timeLeft; 

function updateTimer2() {
    timeLeft -= 1;
    
    if (timeLeft <= 10000) {
        if (!timerDisplay2.classList.contains('pulsing')) {
            timerDisplay2.classList.add('pulsing');
        }
    }

    if (timeLeft <= 0) {
        clearInterval(timerId);
        timerDisplay2.textContent = '0.000';
        timerDisplay2.classList.remove('pulsing');
        startButton.disabled = false;
        startButton.textContent = 'Почати знову';
        return;
    }

    const seconds = Math.floor(timeLeft / 1000);
    const milliseconds = timeLeft % 1000;
    const formattedTime = `${seconds}.${String(milliseconds).padStart(3, '0')}`;
    
    timerDisplay2.textContent = formattedTime;
}

function startTimer2() {
    timeLeft = 30000;
    
    startButton.disabled = true;
    startButton.textContent = 'Відлік...';

    timerId = setInterval(updateTimer2, 1);
}

startButton.addEventListener('click', startTimer2);
const initialTime = 30000;
const initialSeconds = Math.floor(initialTime / 1000);
const initialMilliseconds = initialTime % 1000;
timerDisplay.textContent = `${initialSeconds}.${String(initialMilliseconds).padStart(3, '0')}`;