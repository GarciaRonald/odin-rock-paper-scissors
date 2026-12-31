let humanScore = 0;
let computerScore = 0;

const getHumanChoice = () => {
    return prompt("Choose rock, paper, or scissors:").toUpperCase();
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