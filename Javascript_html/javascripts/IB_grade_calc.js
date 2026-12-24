function percentageGrade() {
  let grade = prompt("Please give your grade in %");
  let sevenLine = prompt(
    "Does your subject have a different 7 point line? Y/N"
  );
  if (grade > 100) {
    alert("IB is too small for you, you should go and conquer the world!!!!");
  }

  if (grade < 0) {
    alert("You should probably be better to your teacher...");
  }

  if (sevenLine.toUpperCase() === "Y") {
    if (grade == 100) {
      alert(
        "You did a very, very good job considering this is IB and you get a 7\n" +
          "Congratulations, You passed!!!"
      );
    }

    if (grade < 100 && grade >= 90) {
      alert("Your IB grade is 7\n" + "Congratulations, You passed!!");
    }

    if (grade < 90 && grade >= 80) {
      alert("Your IB grade is 6\n" + "Congratulations, You passed!");
    }

    if (grade < 80 && grade >= 70) {
      alert("Your IB grade is 5\n" + "Congratulations, You passed");
    }

    if (grade < 70 && grade >= 60) {
      alert("Your IB grade is 4\n" + "You passed");
    }

    if (grade < 60 && grade >= 50) {
      alert("Your IB grade is 3\n" + "You didn't pass");
    }

    if (grade < 50 && grade >= 40) {
      alert("Your IB grade is 2\n" + "You didn't pass!");
    }

    if (grade < 40 && grade >= 30) {
      alert(
        "Your IB grade is 5\n" +
          "You didn't pass!!\n" +
          "You should consider changing courses if you keep getting this!!!"
      );
    }

    if (grade < 30 && grade > 0) {
      alert(
        "Your IB grade is 1\n" +
          "You failed miserably\n" +
          "You should consider changing courses if you keep getting this!!!"
      );
    }

    if (grade == 0) {
      alert(
        "Your IB grade is 0\n" +
          "Wasted\n" +
          "You should consider changing courses if you keep getting this!!!"
      );
    }
  } else {
    if (grade == 100) {
      alert(
        "You did a very, very good job considering this is IB and you get a 7\n" +
          "Congratulations, You passed!!!"
      );
    }

    if (grade < 100 && grade >= 85) {
      alert("Your IB grade is 7\n" + "Congratulations, You passed!!");
    }

    if (grade < 85 && grade >= 75) {
      alert("Your IB grade is 6\n" + "Congratulations, You passed!");
    }

    if (grade < 75 && grade >= 65) {
      alert("Your IB grade is 5\n" + "Congratulations, You passed");
    }

    if (grade < 65 && grade >= 55) {
      alert("Your IB grade is 4\n" + "You passed");
    }

    if (grade < 55 && grade >= 45) {
      alert("Your IB grade is 3\n" + "You didn't pass");
    }

    if (grade < 45 && grade >= 35) {
      alert("Your IB grade is 2\n" + "You didn't pass!");
    }

    if (grade < 35 && grade >= 25) {
      alert(
        "Your IB grade is 5\n" +
          "You didn't pass!!\n" +
          "You should consider changing courses if you keep getting this!!!"
      );
    }

    if (grade < 25 && grade > 0) {
      alert(
        "Your IB grade is 1\n" +
          "You failed miserably\n" +
          "You should consider changing courses if you keep getting this!!!"
      );
    }

    if (grade == 0) {
      alert(
        "Your IB grade is 0\n" +
          "Wasted\n" +
          "You should consider changing courses if you keep getting this!!!"
      );
    }
  }
}
