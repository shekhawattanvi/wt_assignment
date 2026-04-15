let guessNumber = document.getElementById("container");
let input = document.getElementById("number");
let ans = Math.floor(Math.random() * 100);
let result = document.getElementById("result");
let attempts = document.getElementById("attempts");
let count = 0;

let restartBtn = document.getElementById("restart");
restartBtn.style.display = "none";


guessNumber.addEventListener("submit", function (event) {
    event.preventDefault();

    if (input.value === "") {
        result.textContent = "Make Your Guess!";
        return;
    }
    let guess = Number(input.value);

    if (isNaN(guess)) {
        result.textContent = "Invalid Number";
        return;
    }

    count++; 

    if (guess === ans) {
        result.textContent = "Congrats, You Win!";
        attempts.textContent = "";
        restartBtn.style.display = "block";
        return;

    }

    if (count === 5) {
        result.textContent = "GAME OVER!";
        attempts.textContent = `The number was ${ans}`;
        restartBtn.style.display = "block";
        return;
    }

    if (guess < ans) {
        result.textContent = "TOO LOW!";  
        attempts.textContent = `Attempts left: ${5 - count}`;
    }
    else if (guess > ans) {
        result.textContent = "TOO HIGH!";
        attempts.textContent = `Attempts left: ${5 - count}`;
    }
    

input.value = "";
});

restartBtn.addEventListener("click", function () {
    ans = Math.floor(Math.random() * 100);
    count = 0;
    input.value = "";
    result.textContent = "";
    attempts.textContent = "";
    restartBtn.style.display = "none";
});
