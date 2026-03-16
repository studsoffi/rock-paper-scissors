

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
function getHumanChoice(){
    let humanChoice = prompt("Pick between rock, paper or scissors");
    return humanChoice.toLowerCase();
}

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
    
    for(let i = 0; i < 5; i++){
        console.log(i);
        playRoud(getHumanChoice(), getComputerChoice())
    }

    
    if (humanscore > computerscore){
        console.log("You win!")
    } else{
        console.log("You lost!")
    }
    
}


playGame()

