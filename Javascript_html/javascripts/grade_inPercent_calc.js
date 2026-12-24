let totalScore = 0;
let yourScore = 0;
let percentageScore = 0;

function getTotalScore() {
  let input = prompt("What is the total score of the exam?");
  totalScore = parseFloat(input);
}

function getYourScore() {
  let input = prompt("What is your score out of the total score?");
  yourScore = parseFloat(input);
}

function calculateScore() {
  if (totalScore > 0) {
    percentageScore = (yourScore / totalScore) * 100;
    if (percentageScore > 100) {
      alert("This is definitely a wrong input. Please enter a valid score");
    } else {
      alert("Your score in percentage is: " + percentageScore.toFixed(2) + "%");
    }
  } else {
    alert("Please enter the total score first!");
  }
}
