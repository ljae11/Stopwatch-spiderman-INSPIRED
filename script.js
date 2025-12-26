let startTime = null;
let elapsedTime = 0;
let timerInterval = null;
const display = document.getElementById('display');
const lapsContainer = document.getElementById('laps');
let laps = [];

function timeToString(time, forDisplay = true) {
    let ms = Math.floor((time % 1000) / 10);
    let totalSeconds = Math.floor(time / 1000);
    let s = totalSeconds % 60;
    let m = Math.floor(totalSeconds / 60) % 60;
    let h = Math.floor(totalSeconds / 3600);

    if (forDisplay) {
        return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}.<span class="ms">${ms.toString().padStart(2,'0')}</span>`;
    } else {
        return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}.<span class="lap-ms">${ms.toString().padStart(2,'0')}</span>`;
    }
}

function startTimer() {
    if (timerInterval) return;
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        display.innerHTML = timeToString(elapsedTime, true);
    }, 10);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    elapsedTime = 0;
    display.innerHTML = timeToString(0, true);
    lapsContainer.innerHTML = '';
    laps = [];
}

function lapTimer() {
    const lapTime = elapsedTime;
    laps.push(lapTime);

    lapsContainer.innerHTML = '';
    const minLap = Math.min(...laps);
    const maxLap = Math.max(...laps);

    laps.forEach((lap, index) => {
        const lapDiv = document.createElement('div');
        const lapText = document.createElement('span');
        lapText.innerHTML = `Lap ${index+1}: ${timeToString(lap, false)}`;

        const indicator = document.createElement('span');
        if (lap === minLap) indicator.textContent = 'Fastest';
        else if (lap === maxLap) indicator.textContent = 'Slowest';

        if (lap === minLap) lapText.classList.add('fastest');
        if (lap === maxLap) lapText.classList.add('slowest');

        lapDiv.appendChild(lapText);
        lapDiv.appendChild(indicator);
        lapsContainer.appendChild(lapDiv);
    });

    lapsContainer.scrollTop = lapsContainer.scrollHeight;
}
