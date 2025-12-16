const startBtn = document.getElementById("startBtn");
const box = document.getElementById("box");
const message = document.getElementById("message");
const result = document.getElementById("result");

let startTime;
let timeoutID;
let waiting = false;

startBtn.addEventListener("click", () => {
  result.textContent = "";
  message.textContent = "Wait for green...";
  box.style.display = "block";
  box.className = "red";
  waiting = true;

  const delay = Math.floor(Math.random() * 3000) + 2000;

  timeoutID = setTimeout(() => {
    box.className = "green";
    message.textContent = "CLICK NOW!";
    startTime = Date.now();
    waiting = false;
  }, delay);
});

box.addEventListener("click", () => {
  if (!waiting && box.classList.contains("green")) {
    const reactionTime = Date.now() - startTime;
    result.textContent = `Your reaction time: ${reactionTime} ms`;
    message.textContent = "Click Start to try again";
    box.style.display = "none";
  } else {
    clearTimeout(timeoutID);
    message.textContent = "Too early! Try again.";
    box.style.display = "none";
  }
});
