// State variables
let startTime = 0;
let elapsedTime = 0;
let animationFrameId = null;
let isRunning = false;
let isPaused = false;
let laps = [];

// DOM Elements
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const statusTextEl = document.getElementById('status-text');
const timerProgressEl = document.getElementById('timer-progress');
const cardContainerEl = document.querySelector('.stopwatch-card');

// Buttons
const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnLap = document.getElementById('btn-lap');
const btnReset = document.getElementById('btn-reset');

// Laps Section
const lapsSection = document.getElementById('laps-section');
const lapsList = document.getElementById('laps-list');
const lapsCountEl = document.getElementById('laps-count');

// Circle Circumference: 2 * Math.PI * 90 = 565.48
const CIRCUMFERENCE = 565.48;

/**
 * Format milliseconds into HH, MM, SS, MS components
 */
function formatTime(totalMs) {
  const hrs = Math.floor(totalMs / 3600000);
  const mins = Math.floor((totalMs % 3600000) / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  const ms = Math.floor(totalMs % 1000);

  return {
    hours: String(hrs).padStart(2, '0'),
    minutes: String(mins).padStart(2, '0'),
    seconds: String(secs).padStart(2, '0'),
    milliseconds: String(ms).padStart(3, '0')
  };
}

/**
 * Update the HTML elements with formatted time
 */
function updateDisplay(timeObj) {
  hoursEl.textContent = timeObj.hours;
  minutesEl.textContent = timeObj.minutes;
  secondsEl.textContent = timeObj.seconds;
  millisecondsEl.textContent = timeObj.milliseconds;
}

/**
 * Update the outer glowing timer progress circle
 */
function updateProgressCircle(timeMs) {
  // Rotate complete circle every 60 seconds (60000 milliseconds)
  const remainder = timeMs % 60000;
  const fraction = remainder / 60000;
  const offset = CIRCUMFERENCE - (fraction * CIRCUMFERENCE);
  timerProgressEl.style.strokeDashoffset = offset;
}

/**
 * Main animation loop running on requestAnimationFrame
 */
function runTimer() {
  if (!isRunning) return;

  const now = performance.now();
  elapsedTime = now - startTime;

  const formatted = formatTime(elapsedTime);
  updateDisplay(formatted);
  updateProgressCircle(elapsedTime);

  animationFrameId = requestAnimationFrame(runTimer);
}

/**
 * Sets button disabled/enabled states based on current stopwatch state
 */
function updateButtonStates() {
  if (isRunning) {
    btnStart.disabled = true;
    btnPause.disabled = false;
    btnLap.disabled = false;
    btnReset.disabled = true;
    
    // UI Visual States
    cardContainerEl.classList.add('running');
    cardContainerEl.classList.remove('paused');
    statusTextEl.textContent = 'RUNNING';
  } else if (isPaused) {
    btnStart.disabled = false;
    btnPause.disabled = true;
    btnLap.disabled = true;
    btnReset.disabled = false;

    // UI Visual States
    cardContainerEl.classList.remove('running');
    cardContainerEl.classList.add('paused');
    statusTextEl.textContent = 'PAUSED';
  } else {
    // Initial / Reset State
    btnStart.disabled = false;
    btnPause.disabled = true;
    btnLap.disabled = true;
    btnReset.disabled = true;

    // UI Visual States
    cardContainerEl.classList.remove('running', 'paused');
    statusTextEl.textContent = 'READY';
  }
}

/**
 * Starts the stopwatch
 */
function startTimer() {
  if (isRunning) return;

  isRunning = true;
  isPaused = false;
  
  // Set start time relative to already elapsed time
  startTime = performance.now() - elapsedTime;
  
  updateButtonStates();
  runTimer();
}

/**
 * Pauses the stopwatch
 */
function pauseTimer() {
  if (!isRunning) return;

  isRunning = false;
  isPaused = true;

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  updateButtonStates();
}

/**
 * Resets the stopwatch to 0
 */
function resetTimer() {
  isRunning = false;
  isPaused = false;
  elapsedTime = 0;

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  // Clear display
  updateDisplay({ hours: '00', minutes: '00', seconds: '00', milliseconds: '000' });
  timerProgressEl.style.strokeDashoffset = CIRCUMFERENCE;

  // Clear laps
  laps = [];
  lapsList.innerHTML = '';
  lapsCountEl.textContent = '0 Laps';
  lapsSection.style.display = 'none';

  updateButtonStates();
}

/**
 * Records a lap split time
 */
function recordLap() {
  if (!isRunning) return;

  const currentTotal = elapsedTime;
  const lastTotal = laps.length > 0 ? laps[0].totalTime : 0;
  const lapSplit = currentTotal - lastTotal;
  const lapNumber = laps.length + 1;

  const lapData = {
    number: lapNumber,
    lapTime: lapSplit,
    totalTime: currentTotal
  };

  // Add to beginning of array
  laps.unshift(lapData);

  // Render the new lap row
  const formattedLap = formatTime(lapSplit);
  const formattedTotal = formatTime(currentTotal);

  const row = document.createElement('tr');
  row.className = 'lap-row-anim';
  row.innerHTML = `
    <td class="col-lap">Lap ${lapNumber}</td>
    <td class="col-lap-time">${formattedLap.hours}:${formattedLap.minutes}:${formattedLap.seconds}.${formattedLap.milliseconds}</td>
    <td class="col-total-time">${formattedTotal.hours}:${formattedTotal.minutes}:${formattedTotal.seconds}.${formattedTotal.milliseconds}</td>
  `;

  // Prepend to top of display list
  lapsList.insertBefore(row, lapsList.firstChild);

  // Show laps container card
  if (lapsSection.style.display === 'none') {
    lapsSection.style.display = 'flex';
  }

  // Update counts
  lapsCountEl.textContent = `${laps.length} Lap${laps.length > 1 ? 's' : ''}`;
}

// Event Listeners
btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);
btnLap.addEventListener('click', recordLap);

// Keyboard Shortcuts Listener
window.addEventListener('keydown', (e) => {
  // Ignore shortcuts if focusing input elements (if any exist)
  if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
    return;
  }

  const key = e.key.toLowerCase();

  if (e.code === 'Space' || key === ' ') {
    e.preventDefault(); // Stop page scrolling
    if (isRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  } else if (key === 'l' && !btnLap.disabled) {
    e.preventDefault();
    recordLap();
  } else if (key === 'r' && !btnReset.disabled) {
    e.preventDefault();
    resetTimer();
  }
});

// Initialize UI
resetTimer();
