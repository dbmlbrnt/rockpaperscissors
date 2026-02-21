function getComputerChoice() {
    randomNum = Math.random()

    if (randomNum >= 0.66) {
        return 'rock'
    } else if (randomNum >= 0.33 & randomNum < 0.66) {
        return 'paper'
    } else {
        return 'scissors'
    }
}

function getPlayerChoice(choice) {
    if (choice.toLowerCase() == 'r') {
        return 'rock'
    } else if (choice.toLowerCase() == 'p') {
        return 'paper'
    } else if (choice.toLowerCase() == 's') {
        return 'scissors'
    } else {
        return 'quit'
    }
}

function evaluateMoves() {
    computerMove = getComputerChoice()
    playerMove = getPlayerChoice()
    matchesPlayed += 1

    if (computerMove == 'rock' & playerMove == 'paper') {
        playerScore += 1
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        return console.log('You win');
    } else if (computerMove == 'rock' & playerMove == 'scissors') {
        computerScore += 1
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        return console.log('You lose')
    } else if (computerMove == 'paper' & playerMove == 'rock') {
        computerScore += 1
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        return console.log('You lose')
    } else if (computerMove == 'paper' & playerMove == 'scissors') {
        playerScore += 1
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        return console.log('You win')
    } else if (computerMove == 'scissors' & playerMove == 'rock') {
        playerScore += 1
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        return console.log('You win')
    } else if (computerMove == 'scissors' & playerMove == 'paper') {
        computerScore += 1
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        return console.log('You lose')
    } else {
        console.log("Matches played:", matchesPlayed, "Your score: ", playerScore, "| Computer score :", computerScore)
        console.log("It's a draw")
    }
}


let matchesPlayed = 0;
let computerScore = 0;
let playerScore = 0;

const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper")
const scissor = document.querySelector("#scissor")

rock.addEventListener("click", () => {
    console.log(getPlayerChoice('r'))
})
