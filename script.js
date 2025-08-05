let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let running = false;

const clockLabel = document.getElementById('clock-label');
const startBtn = document.getElementById('start-btn');
const lapBtn = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps-list');

function formatTime(ms) {
    const centiseconds = Math.floor((ms % 1000) / 10);
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor(ms / (1000 * 60 * 60));
    return `${hours.toString().padStart(2, '0')}:${minutes
        .toString().padStart(2, '0')}:${seconds
        .toString().padStart(2, '0')}.${centiseconds
        .toString().padStart(2, '0')}`;
}

function updateClock() {
    const now = Date.now();
    const diff = running ? now - startTime + elapsed : elapsed;
    clockLabel.textContent = formatTime(diff);
}

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(updateClock, 10);
    running = true;
    startBtn.textContent = 'Stop';
    startBtn.classList.add('stop');
    lapBtn.textContent = 'Lap';
    lapBtn.classList.remove('reset');
}

function stopTimer() {
    clearInterval(timerInterval);
    elapsed += Date.now() - startTime;
    running = false;
    startBtn.textContent = 'Start';
    startBtn.classList.remove('stop');
    lapBtn.textContent = 'Reset';
    lapBtn.classList.add('reset');
}

function resetTimer() {
    elapsed = 0;
    updateClock();
    lapsList.innerHTML = '';
    lapBtn.textContent = 'Lap';
    lapBtn.classList.remove('reset');
}

function lapTime() {
    const now = running ? Date.now() - startTime + elapsed : elapsed;
    const li = document.createElement('li');
    li.textContent = formatTime(now);
    lapsList.insertBefore(li, lapsList.firstChild);
}

startBtn.addEventListener('click', () => {
    if (!running) {
        startTimer();
    } else {
        stopTimer();
    }
});

lapBtn.addEventListener('click', () => {
    if (running) {
        lapTime();
    } else {
        resetTimer();
    }
});

updateClock();
