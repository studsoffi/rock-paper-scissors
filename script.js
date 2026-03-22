const container = document.querySelector("div");
const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");

const choiceText = document.createElement("p");
choiceText.textContent = "Pick between rock, paper or scissors";

const humanPick = document.createElement("p");
const computerPick = document.createElement("p");

const winnerRound = document.createElement("p");
const winnerGame = document.createElement("p");

const resetBtn = document.createElement("button");
resetBtn.textContent = "Reset the game";


rock.textContent = "Rock";
rock.id = "rock";
paper.textContent = "Paper";
paper.id = "paper";
scissors.textContent = "scissors";
scissors.id = "scissors";

container.appendChild(choiceText);
container.appendChild(rock);
container.appendChild(paper);
container.appendChild(scissors);
container.appendChild(resetBtn);

let humanscore = 0;
let computerscore = 0;

function getComputerChoice(){
    let computerChoice = Math.floor(Math.random() * 3);
    if (computerChoice === 0){
        return "Rock";
    } else if( computerChoice === 1){
        return "Paper";
    } else {
        return "Scissors";
    }
}

container.addEventListener("click", (event) =>{
    if(winnerGame.textContent === ""){
        let target = event.target;
        playGame(target.id)
    } else {
        resetGame();
    }
    
    
})

resetBtn.addEventListener("click", resetGame);

function resetGame(){
    humanscore = 0;
    computerscore = 0;
    winnerGame.textContent = "";
}

function playGame(target){
    playRoud(target, getComputerChoice())

    if (humanscore >= 5) {
        winnerGame.textContent = "You win the game!"
    } else if (computerscore >= 5) {
        winnerGame.textContent = "The computer win the game!"
    };
    container.appendChild(winnerGame);
}

function playRoud(humanChoice, computerChoice){
    
    if (computerChoice === "Rock" && humanChoice === "paper"){  
        humanscore++;
        console.log("User win!")
    } else if(computerChoice === "Rock" && humanChoice === "scissors"){
        computerscore++;
        console.log("Computer Win!");
    } else if(computerChoice === "Paper" && humanChoice === "rock"){
        computerscore++;
        console.log("Computer Win!");
    } else if(computerChoice === "Paper" && humanChoice === "scissors"){
        humanscore++;
        console.log("User Win!");
    } else if(computerChoice === "Scissors" && humanChoice === "rock"){
        humanscore++;
        console.log("User Win!");
    } else if(computerChoice === "Scissors" && humanChoice === "paper"){
        computerscore++;
        console.log("Computer Win!");
    } else {
        console.log("draw");
    }
    humanPick.textContent = `You picked ${humanChoice}`;
    container.appendChild(humanPick);
    computerPick.textContent = `The computer picked ${computerChoice}`;
    container.appendChild(computerPick);
    winnerRound.textContent = `score: You:${humanscore} Computer:${computerscore}`
    container.appendChild(winnerRound);
}
