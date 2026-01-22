let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let interval = null;
let lapCounter = 1;

const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsContainer = document.getElementById('laps');
const lapsHeader = document.getElementById('lapsHeader');
const lapsCount = document.getElementById('lapsCount');

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);

function start() {
    if (interval) return;
    
    interval = setInterval(() => {
        milliseconds += 10;
        
        if (milliseconds === 1000) {
            milliseconds = 0;
            seconds++;
        }
        
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
        
        updateDisplay();
    }, 10);
    
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    
    startBtn.style.opacity = '0.3';
    pauseBtn.style.opacity = '1';
    lapBtn.style.opacity = '1';
}

function pause() {
    clearInterval(interval);
    interval = null;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    
    startBtn.style.opacity = '1';
    pauseBtn.style.opacity = '0.3';
}

function reset() {
    clearInterval(interval);
    interval = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    lapCounter = 1;
    updateDisplay();
    lapsContainer.innerHTML = '';
    lapsHeader.style.display = 'none';
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    
    startBtn.style.opacity = '1';
    pauseBtn.style.opacity = '0.3';
    lapBtn.style.opacity = '0.3';
}

function recordLap() {
    const lapTime = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(Math.floor(milliseconds / 10))}`;
    
    const lapItem = document.createElement('div');
    lapItem.className = 'lap-item';
    lapItem.innerHTML = `
        <span class="lap-number">LAP ${lapCounter}</span>
        <span class="lap-time">${lapTime}</span>
    `;
    
    lapsContainer.insertBefore(lapItem, lapsContainer.firstChild);
    lapCounter++;
    
    lapsHeader.style.display = 'flex';
    lapsCount.textContent = `${lapCounter - 1} ${lapCounter - 1 === 1 ? 'Lap' : 'Laps'}`;
}

function updateDisplay() {
    hoursEl.textContent = formatTime(hours);
    minutesEl.textContent = formatTime(minutes);
    secondsEl.textContent = formatTime(seconds);
    millisecondsEl.textContent = formatTime(Math.floor(milliseconds / 10));
}

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}