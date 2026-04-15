let form = document.getElementById("container");
let choices = ["ROCK", "PAPER", "SCISSORS"];
let comp = document.getElementById("comp");
let player = document.getElementById("player");
let result = document.getElementById("result");
let text1 = document.getElementById("text1");
let text2 = document.getElementById("text2");
let resetButton = document.getElementById("reset");

result.textContent = "";
let compu = 0, user = 0;

let cards = document.querySelectorAll(".card");
cards.forEach(card => {
    card.addEventListener("click", (e) => {
        let userChoice = e.target.id;
        let bot = choices[Math.floor(Math.random() * 3)];

        cards.forEach(c => {
            c.style.border = "none";
            c.style.boxShadow = "none";
            c.style.transform = "none";
        });
        
        cards.forEach(c => c.style.border = "none");
        for (let i = 0; i < cards.length; i++) {
            if (bot === cards[i].id) {
                // console.log(cards[i]);

                cards[i].style.border = "3px solid gold";
                cards[i].style.boxShadow = "0 0 10px gold, 0 0 20px gold";
                cards[i].style.transform = "scale(1.1)";
            }

            if (userChoice === cards[i].id) {
                cards[i].style.border = "3px solid #ff55da";
                cards[i].style.boxShadow = "0 0 10px #ff55da, 0 0 20px #ff70ab";
                cards[i].style.transform = "scale(1.1)";
            }
        }

        if (userChoice === bot) {
            result.textContent = 'DRAW!';
            comp.textContent = `BOT: ${compu}`;
            player.textContent = `PLAYER: ${user}`;
            text1.textContent = `YOU CHOSE: ${userChoice}`;
            text2.textContent = `BOT CHOSE: ${bot}`;
            return;
        }

        if ((userChoice === 'ROCK' && bot === 'SCISSORS') ||
            (userChoice === 'PAPER' && bot === 'ROCK') ||
            (userChoice === 'SCISSORS' && bot === 'PAPER')) {
            user++;
            result.textContent = 'YOU WIN!';
            comp.textContent = `BOT: ${compu}`;
            player.textContent = `PLAYER: ${user}`;
            text1.textContent = `YOU CHOSE: ${userChoice}`;
            text2.textContent = `BOT CHOSE: ${bot}`;
            return;
        }

        else if ((bot === 'ROCK' && userChoice === 'SCISSORS') ||
            (bot === 'PAPER' && userChoice === 'ROCK') ||
            (bot === 'SCISSORS' && userChoice === 'PAPER')) {
            compu++;
            result.textContent = 'YOU LOSE!';
            comp.textContent = `BOT : ${compu}`;
            player.textContent = `PLAYER : ${user}`;
            text1.textContent = `YOU CHOSE : ${userChoice}`;
            text2.textContent = `BOT CHOSE : ${bot}`;
            return;
        }


    });
});

resetButton.addEventListener("click", () => {
    compu = 0;
    user = 0;
    comp.textContent = `BOT : ${compu}`;
    player.textContent = `YOU : ${user}`;
    result.textContent = '';
    text1.textContent = `YOU CHOSE : `;
    text2.textContent = `BOT CHOSE : `;
    cards.forEach(c => {
        c.style.border = "none";
        c.style.boxShadow = "none";
        c.style.transform = "none";
    });
});


