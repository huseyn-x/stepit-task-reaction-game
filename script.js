const button = document.getElementById("btn");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const result = document.getElementById("result");

let score = 0;
let time = 10;
let gameStarted = false;
let interval;

button.style.left = (window.innerWidth / 2 - button.offsetWidth / 2) + "px";
button.style.top = (window.innerHeight / 2 - button.offsetHeight / 2) + "px";

button.addEventListener("click", () => {

    if (!gameStarted) {

        gameStarted = true;

        interval = setInterval(() => {
            time--;
            timerText.textContent = time;

            if (time === 0) {
                clearInterval(interval);
                button.disabled = true;
                button.style.display = "none";
                result.textContent = `Oyun bitdi! Sənin xalın: ${score}`;
            }
        }, 1000);

    }

    score++;
    scoreText.textContent = score;

    moveButton();

});

function moveButton() {

    const maxX = window.innerWidth - button.offsetWidth;
    const maxY = window.innerHeight - button.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    button.style.left = randomX + "px";
    button.style.top = randomY + "px";

}