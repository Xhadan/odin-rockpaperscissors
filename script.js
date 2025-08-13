let humanScore = 0;
let computerScore = 0;

const getComputerChoice = () => {
    let randomNumber = Math.random();

    if(randomNumber < 0.33){
       return "rock";
    }
    else if(randomNumber <0.67){
       return "paper";
    }
    else{
       return "scissors";
    }

};

// const getHumanChoice = () => {
 
//     let userInput = prompt("Please enter your choice (rock, paper, or scissors)");
//     userInput = userInput.toLowerCase();

//     while (userInput !== "rock" && userInput !== "paper" && userInput !== "scissors") {
//         userInput = prompt("Invalid choice. Please enter rock, paper, or scissors:");
//     }

//     return userInput;
// }

const playRound = (computerChoice, userChoice) => {

  if (userChoice === computerChoice){
       return `Its a tie, both chose ${userChoice}`;
  }
  
  if(userChoice === "rock"){
     if(computerChoice === "paper"){
        computerScore++;
        return "Paper beats rock, you lose";
    }
    else{
        humanScore++;
        return "Rock beats Scissors, you win";
        
    }
  }    

  
  if(userChoice === "paper"){
     if(computerChoice === "rock"){
        
        humanScore++;
        return "Paper beats rock, you win";
    }
    else{
        computerScore++;
        return "Scissors beat paper, you lose";
        
    }
    }
   
  if(userChoice === "scissors"){
     if(computerChoice === "paper"){
        humanScore++;
        return "Scissors beat paper, you win";
        
    }
    else{
        computerScore++;
        return "Rock beats scissors, you lose";
        
    }
    }

}

// const playGame = () => {
    
//         const computerChoice = getComputerChoice();
//         const userChoice = getHumanChoice();
//         const roundResult = playRound(computerChoice, userChoice);
//         console.log(roundResult);

//    if (humanScore > computerScore) {
//         console.log(`🎉 You won the game with a score of ${humanScore} to ${computerScore}!`);
//     } else if (computerScore > humanScore) {
//         console.log(`😭 The computer won with a score of ${computerScore} to ${humanScore}. Better luck next time!`);
//     } else {
//         console.log(`🤝 The game is a tie!`);
//     }

// };


// humanScore = 0;
// computerScore = 0; //resets the score to zero before next game

// playGame();
// playGame();
const buttons = document.querySelectorAll('.choice');
const resultsDiv = document.querySelector('#results');

buttons.forEach(button => {
 button.addEventListener("click", () => {
     const playerSelection = button.textContent.toLowerCase();
     const computerSelection = getComputerChoice();
     const roundResult = playRound(playerSelection, computerSelection);

     console.log(`player selected ${playerSelection} and computer selected ${computerSelection}`);
     console.log(roundResult)

    
    resultsDiv.textContent = `${roundResult} Current Score: Human ${humanScore}, Computer ${computerScore}`;

     
});
});
 

