let humanScore = 0;
let computerScore = 0;

const getHumanChoice = () => {
    return prompt("Choose rock, paper, or scissors:").toUpperCase();
}

const getComputerChoice = () => {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "ROCK";
    } else if (choice === 1) {
        return "PAPER";
    } else {
        return "SCISSORS";
    }
}

const incrementScore = (player) => {
    if (player === "human") {
        humanScore++;
    } else if (player === "computer") {
        computerScore++;
    } else {
        if (player === "both") {
            humanScore++;
            computerScore++;
        }
    }
}

const calculateResults = () => {
    if (humanScore === computerScore) {
        console.log("Final: It's a tie!", `Human: ${humanScore}, Computer: ${computerScore}`);
    } else if (humanScore > computerScore) {
        console.log("Final: Human wins!", `Human: ${humanScore}, Computer: ${computerScore}`);
    } else {
        console.log("Final: Computer wins!", `Human: ${humanScore}, Computer: ${computerScore}`);
    }
}