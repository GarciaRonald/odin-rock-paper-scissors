let humanScore = 0;
let computerScore = 0;

const playGame = () => {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
}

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

const playRound = (humanChoice, computerChoice) => {
    if (humanChoice === computerChoice) {
        console.log("Round: It's a tie!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
        incrementScore("both");
    } else if (humanChoice === "ROCK") {
        if (computerChoice === "SCISSORS") {
            console.log("Round: Human wins!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
            incrementScore("human");
        } else {
            console.log("Round: Computer wins!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
            incrementScore("computer");
        }
    } else if (humanChoice === "PAPER") {
        if (computerChoice === "ROCK") {
            console.log("Round: Human wins!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
            incrementScore("human");
        } else {
            console.log("Round: Computer wins!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
            incrementScore("computer");
        }
    } else if (humanChoice === "SCISSORS") {
        if (computerChoice === "PAPER") {
            console.log("Round: Human wins!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
            incrementScore("human");
        } else {
            console.log("Round: Computer wins!", `Human: ${humanChoice}, Computer: ${computerChoice}`);
            incrementScore("computer");
        }
    }
}

const incrementScore = player => {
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

playGame();
playGame();
playGame();
playGame();
playGame();
calculateResults();