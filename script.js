const container = document.querySelector("div");
const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");

const choiceText = document.createElement("p");
choiceText.textContent = "Pick between rock, paper or scissors";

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

container.addEventListener("click", (event) => {
    let target = event.target;
    switch (target.id) {
        case "rock":
            console.log("rock");
            break;
        case "paper":
            console.log("paper");
            break;
        case "scissors":
            console.log("scissors");
            break;

    }
})


let humanscore = 0;
let computerscore = 0;

function playRoud(humanChoice, computerChoice){

    if (computerChoice === "Rock" && humanChoice === "paper"){  
        humanscore++;
        console.log("User Win!");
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
    } else{
        console.log("draw");
    }
    
}
function playGame(){
    
    // for(let i = 0; i < 5; i++){
    //     console.log(i);
    //     playRoud(getHumanChoice(), getComputerChoice())
    // }

    
    // if (humanscore > computerscore){
    //     console.log("You win!")
    // } else{
    //     console.log("You lost!")
    // }
    
}


playGame()

