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


function evaluateMoves(playerMove) {
    computerMove = getComputerChoice()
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
const scissors = document.querySelector("#scissors")

rock.addEventListener("click", () => {
    evaluateMoves('rock')
})

paper.addEventListener("click", () => {
    evaluateMoves('paper')
})

scissors.addEventListener("click", () => {
    evaluateMoves('scissors')
})