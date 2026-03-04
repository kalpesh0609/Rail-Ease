const toggle = document.getElementById("modeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggle.textContent = "☀️";
    } else {
        toggle.textContent = "🌙";
    }
});
window.onload = function () {
    setTimeout(function () {
        document.getElementById("loader").style.display = "none";
    }, 2000); // loader stays 2 seconds
};
function downloadApp(button) {
    // Change button text
    button.classList.add("loading");
    const originalText = button.innerText;
    button.innerText = "Preparing download...";

    // Fake loading
    setTimeout(() => {
        button.innerText = originalText;
        button.classList.remove("loading");

        // Show toast
        const toast = document.getElementById("toast");
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);

    }, 1800);
}function downloadApp(button) {
    // Change button text
    button.classList.add("loading");
    const originalText = button.innerText;
    button.innerText = "Preparing download...";

    // Fake loading
    setTimeout(() => {
        button.innerText = originalText;
        button.classList.remove("loading");

        // Show toast
        const toast = document.getElementById("toast");
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);

    }, 1800);
}
let score = 0;
let timeLeft = 15;
let gameInterval;
let timerInterval;

function moveTrain() {
  const train = document.getElementById("train");
  const gameArea = document.getElementById("gameArea");

  const maxX = gameArea.clientWidth - 40;
  const maxY = gameArea.clientHeight - 40;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  train.style.left = randomX + "px";
  train.style.top = randomY + "px";
}

function startGame() {
  score = 0;
  timeLeft = 20;
  document.getElementById("score").innerText = score;
  document.getElementById("timer").innerText = "Time: " + timeLeft;

  moveTrain();

  gameInterval = setInterval(moveTrain, 800);

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "Time: " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      clearInterval(timerInterval);
      alert("Game Over! Your Score: " + score);
    }
  }, 1000);
}

document.getElementById("train").addEventListener("click", function() {
  score++;
  document.getElementById("score").innerText = score;
});