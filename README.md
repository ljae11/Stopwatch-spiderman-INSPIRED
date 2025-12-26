# Stopwatch-spiderman-INSPIRED

A simple, responsive stopwatch web app with start, stop, reset, and lap functionality. Includes milliseconds display, lap tracking, and highlights fastest and slowest laps.

# Features

Start, Stop, Reset, and Lap buttons

Displays hours, minutes, seconds, and milliseconds

Track multiple laps

Highlights fastest (green) and slowest (red) laps

Responsive and visually styled with a modern gradient UI

Background image support

# How to Use

Open index.html in a modern browser.

Click Start to begin timing.

Click Lap to record the current time.

Click Stop to pause the timer.

Click Reset to reset the timer and clear laps.

Scroll through laps in the lap container; fastest and slowest laps are highlighted.

# Technology

HTML5 – Structure of stopwatch

CSS3 – Styling, gradients, buttons, and lap container

JavaScript – Timer logic, lap calculations, DOM updates

# How It Works

Timer starts using setInterval with 10ms updates.

Elapsed time is calculated using Date.now() - startTime.

Lap times are stored in an array and displayed dynamically.

Fastest and slowest laps are calculated using Math.min and Math.max.

Timer and laps update in real-time, with proper formatting for display.

# Project Structure

index.html – Stopwatch interface

style.css – Styling for stopwatch, buttons, laps

script.js – Timer logic, lap handling

photos/ – Background image

# Customization

Change background image in style.css under body { background-image: url(...) }.

Modify button colors or gradients in style.css.

Adjust timer update interval in script.js if higher precision is desired.
