// 1. Number Guessing Game Function
function numberGuessGame() {
  let userNum = readInt("Enter a number between 1 and 20: ");
  let matches = 0;

  for (let i = 0; i < 5; i++) {
    let randNum = Randomizer.nextInt(1, 20);
    console.log("Random number generated: " + randNum);

    if (randNum === userNum) {
      console.log("It's a match!");
      matches++;
    } else if (randNum > userNum) {
      console.log("The random number is higher than your number.");
    } else {
      console.log("The random number is lower than your number.");
    }
  }

  console.log("Total matches: " + matches);
}

// 2. Rock-Paper-Scissors Robot Challenge Function
function rpsRobotChallenge() {
  let userHealth = 100;
  let compHealth = Randomizer.nextInt(100, 150);

  console.log("Starting Robot RPS Challenge!");
  console.log(
    "Your Health: " + userHealth + " | Opponent Health: " + compHealth,
  );

  for (let round = 1; round <= 7; round++) {
    if (userHealth <= 0 || compHealth <= 0) {
      break;
    }

    console.log("--- Round " + round + " ---");
    let userChoice = readLine("Enter rock, paper, or scissors: ");

    let compChoiceNum = Randomizer.nextInt(1, 3);
    let compChoice = "";
    if (compChoiceNum === 1) {
      compChoice = "rock";
    } else if (compChoiceNum === 2) {
      compChoice = "paper";
    } else {
      compChoice = "scissors";
    }

    console.log("Opponent chose: " + compChoice);

    if (userChoice === compChoice) {
      console.log("It's a tie! Both lose 5 health.");
      userHealth -= 5;
      compHealth -= 5;
    } else if (
      (userChoice === "rock" && compChoice === "scissors") ||
      (userChoice === "paper" && compChoice === "rock") ||
      (userChoice === "scissors" && compChoice === "paper")
    ) {
      console.log("You win this round! Opponent loses 10 health.");
      compHealth -= 10;
    } else {
      console.log("Opponent wins this round! You lose 15 health.");
      userHealth -= 15;
    }

    console.log(
      "Updated Stats -> Your Health: " +
        userHealth +
        " | Opponent Health: " +
        compHealth,
    );
  }

  console.log("=================================");
  if (userHealth <= 0 && compHealth <= 0) {
    console.log("It's a tie game! Both ran out of health.");
  } else if (userHealth <= 0) {
    console.log("The opponent wins! You ran out of health.");
  } else if (compHealth <= 0) {
    console.log("You win! The opponent ran out of health.");
  } else {
    if (userHealth > compHealth) {
      console.log("You win with higher remaining health!");
    } else if (compHealth > userHealth) {
      console.log("The opponent wins with higher remaining health!");
    } else {
      console.log("It's a tie!");
    }
  }
}

// 3. Survival Function
function survivalGame() {
  let name = readLine("Enter your name: ");
  let health = 100;
  let food = 50;
  let points = 0;

  for (let day = 1; day <= 15; day++) {
    if (health < 0) {
      break;
    }

    console.log("--- Day " + day + " ---");
    let event = Randomizer.nextInt(1, 4);

    if (event === 1) {
      console.log("Event: You found extra food supplies!");
      food += 15;
      points += 5;
    } else if (event === 2) {
      console.log("Event: Some of your food spoiled.");
      food -= 20;
    } else if (event === 3) {
      console.log("Event: You ran into harsh weather!");
      health -= 15;
      food -= 10;
    } else if (event === 4) {
      console.log("Event: Foraged for food, but got hurt.");
      food += 5;
      health -= 10;
    }

    console.log(
      "Stats -> Health: " +
        health +
        " | Food: " +
        food +
        " | Points: " +
        points,
    );
  }

  console.log("=================================");
  if (health < 0) {
    console.log(
      "Game Over! " +
        name +
        ", your health dropped too low and you did not survive.",
    );
  } else {
    console.log("Congratulations " + name + "! You survived all 15 days.");
    console.log("Final Stats:");
    console.log("Name: " + name);
    console.log("Health: " + health);
    console.log("Food: " + food);
    console.log("Points: " + points);
  }
}
