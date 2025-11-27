let seconds = parseInt(prompt("Enter number of seconds to count down:"), 10);

let timer = setInterval(() => {
  console.log(`Time Left: ${seconds}s`);
  seconds--;

  if (seconds < 0) {
    clearInterval(timer);
    console.log("Countdown Complete!");
  }
}, 1000);

// Check every 500ms if the user pressed "s" to stop the countdown
let stopCheck = setTimeout(function checkKey() {
  let input = prompt("Press 's' to stop the countdown (or ignore):");

  if (input === "s") {
    clearInterval(timer);
    console.log("Countdown Stopped by User!");
  } else if (seconds >= 0) {
    // Keep checking until countdown ends
    stopCheck = setTimeout(checkKey, 500);
  }
}, 500);
