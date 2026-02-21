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

function getPlayerChoice() {
    choice = prompt("Choose your move: r, p or s")

    if (choice.toLowerCase() == 'r') {
        return 'rock'
    } else if (choice.toLowerCase() == 'p') {
        return 'paper'
    } else {
        return 'scissors'
    }
}