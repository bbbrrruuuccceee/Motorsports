let points = 0;
let questionNum = 0;
let name;
function askName() {
  name = prompt("What is your name?");
}

function firstQuestion() {
  let ans1 = prompt(
    "Question #1: Which song made Alan Walker famous?\n" +
      "A. The Spectre\n" +
      "B. Faded\n" +
      "C. Unity\n" +
      "D. The Drum\n" +
      "please just enter the one letter choice and don't type space. "
  );
  questionNum++;
  if (ans1.toUpperCase() === "B") {
    points++;
    alert("Congrats!");
  } else {
    alert("YOU ARE NOT AN ALAN WALKER FAN!\n" + "The correct answer is B");
  }
}

function secondQuestion() {
  let ans2 = prompt(
    "Question #2: Which program in GCGS(广东碧桂园学校) has the LEAST classes?\n\n" +
      "A. Advanced Placement\n" +
      "B. Advanced Level/International General Certificate of Secondary Education\n" +
      "C. International Baccalaureate\n" +
      "D. 普通高中\n\n" +
      "Please enter A, B, C, or D:"
  );

  questionNum++;

  if (ans2.toUpperCase() === "C") {
    points++;
    alert("Congrats!");
  } else {
    alert(
      "YOU ARE NOT FROM GCGS!\n" +
        "The correct answer is C because IB only has 4 homeroom classes"
    );
  }
}

function thirdQuestion() {
  let ans3 = prompt(
    "Question #3: Which version of apple iphone is out now?\n\n" +
      "A. Iphone 16\n" +
      "B. Iphone 15\n" +
      "C. Iphone 17\n" +
      "D. Iphone 18\n\n" +
      "Please enter A, B, C, or D:"
  );

  questionNum++;

  if (ans3.toUpperCase() === "C") {
    points++;
    alert("Congrats!");
  } else {
    alert(
      "YOU ARE NOT WITH THE TIDE (don't worry, me too, because I have to search to get this answer)\n" +
        "The correct answer is C"
    );
  }
}

function fourthQuestion() {
  let ans4 = prompt(
    "Question #4: How many songs have Alan Walker made?\n\n" +
      "A. 25 singles, 9 non-singles, 27 remixes, and 23 other songs\n" +
      "B. 26 singles, 30 non-singles, 23 remixes, and 56 other songs\n" +
      "C. 30 singles, 12 non-singles, 14 remixes, and 34 other songs\n" +
      "D. 500 singles, 90 non-singles, 270 remixes, and 43 other songs\n\n" +
      "Please enter A, B, C, or D:"
  );

  questionNum++;

  if (ans4.toUpperCase() === "A") {
    points++;
    alert("Congrats!");
  } else {
    alert(
      "I don't blame you for getting this incorrect, this is indeed very hard, and I found this on wiki\n" +
        "So I don't know how reliable it is\n" +
        "The correct answer is A"
    );
  }
}

function fifthQuestion() {
  let ans5 = prompt(
    "Question #5: Which game did SCS Software make?\n" +
      "A. American Truck Simulator\n" +
      "B. Grand Theft Auto 5\n" +
      "C. Horizon 5\n" +
      "D. Super Mario\n" +
      "Please enter A, B, C, or D:"
  );
  questionNum++;
  if (ans5.toUpperCase() === "A") {
    points++;
    alert("Congrats!");
  } else {
    alert(
      "I don't blame you for getting this incorrect, only truck enthusiasts (probably) know this\n" +
        "The correct answer is A"
    );
  }
}

function sixthQuestion() {
  let ans6 = prompt(
    "Question #6: What is the difference between <Fade> and <Faded> by Alan Walker?\n" +
      "A. No difference\n" +
      "B. Fade contains Lyrics while Faded does not\n" +
      "C. Faded contains Lyrics while Fade does not\n" +
      "D. I don't know\n" +
      "Please enter A, B, C, or D:"
  );
  questionNum++;

  if (ans6.toUpperCase() === "C") {
    points++;
    alert("Congrats!");
  } else if (ans6.toUpperCase() === "D") {
    alert("Pretty truthful\nThe correct answer is C");
  } else if (ans6.toUpperCase() === "A" || ans6.toUpperCase() === "B") {
    alert(
      "I literally do not have a comment for this....\nThe correct answer is C"
    );
  }
}

function seventhQuestion() {
  let ans7 = prompt(
    'Question #7: Which European truck is commonly called "The King of the Road"?\n' +
      "A. Man\n" +
      "B. Iveco\n" +
      "C. Volvo\n" +
      "D. Scania\n" +
      "Please enter A, B, C, or D:"
  );
  questionNum++;
  if (ans7.toUpperCase() === "D") {
    points++;
    alert("Congrats!");
  } else {
    alert("The correct answer is D");
  }
}

function eighthQuestion() {
  let ans8 = prompt(
    "Question #8: Who is the founder of Apple?\n" +
      "A. Steve Wozniak + Steve Jobs + Ronald Wayne\n" +
      "B. Joe Biden + Donald Trump + Elon Musk\n" +
      "C. Einstein + Newton + Roosevelt\n" +
      "D. Bill Gates + Steve Ballmer + Satya Nadella\n" +
      "Please enter A, B, C, or D:"
  );
  questionNum++;

  let upperAns = ans8.toUpperCase();

  if (upperAns === "A") {
    points++;
    alert("Congrats!");
  } else if (upperAns === "B") {
    alert(
      "WHAT THE F******* HELL? you probably did this on purpose\n" +
        "The correct answer is A"
    );
  } else {
    alert("The correct answer is A");
  }
}

function ninthQuestion() {
  let ans9 = prompt(
    "Question #9: Which truck uses V8 engine?\n" +
      "A. 东风\n" +
      "B. International\n" +
      "C. Scania\n" +
      "D. Tesla\n" +
      "Please enter A, B, C, or D:"
  );
  questionNum++;

  if (ans9.toUpperCase() === "C") {
    points++;
    alert("Congrats!");
  } else {
    if (ans9.toUpperCase() === "D") {
      alert(
        "How in the world did you get that answer???????????\n" +
          "The correct answer is C"
      );
    }
    alert("The correct answer is C");
  }
}

function getResults() {
  if (questionNum === 0) {
    alert("You haven't answered any questions yet!");
    return;
  }

  let percentage = (points / questionNum) * 100;

  alert(
    "Score: " +
      points +
      "/" +
      questionNum +
      "\n" +
      "Percentage: " +
      percentage.toFixed(1) +
      "%"
  );

  if (!name) {
    name = "Anonymous";
  }

  if (percentage >= 60) {
    alert(name + " has passed!!! Congrats!!!");
  } else if (percentage >= 30) {
    alert("Wasted! Better luck next time, " + name + "!");
  } else {
    alert(
      "Oh no! Only " + percentage.toFixed(1) + "%... Keep trying, " + name + "!"
    );
  }
}
