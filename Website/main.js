document.getElementById("submit-btn").addEventListener("click", btnClicked);

function btnClicked() {
  let question1 = document.getElementById("q1").value;
  let question2 = document.getElementById("q2").value;
  let question3 = document.getElementById("q3").value;
  let question4 = document.getElementById("q4").value;
  let question5 = document.getElementById("q5").value;

  let count = 0;

  // Check question 1
  if (question1 == "House Targaryen" || question1 == "Targaryen") {
    document.getElementById("q1").style.borderColor = "green";
    document.getElementById("answer1").innerHTML = "Correct! :)";
    count++;
  } else {
    document.getElementById("q1").style.borderColor = "red";
    document.getElementById("answer1").innerHTML = "Incorrect. :(";
  }

  // Check question 2
  if (question2 == "Casterly Rock") {
    document.getElementById("q2").style.borderColor = "green";
    document.getElementById("answer2").innerHTML = "Correct! :)";
    count++;
  } else {
    document.getElementById("q2").style.borderColor = "red";
    document.getElementById("answer2").innerHTML = "Incorrect. :(";
  }

  // Check question 3
  if (question3 == "House Martell" || question3 == "Martell") {
    document.getElementById("q3").style.borderColor = "green";
    document.getElementById("answer3").innerHTML = "Correct! :)";
    count++;
  } else {
    document.getElementById("q3").style.borderColor = "red";
    document.getElementById("answer3").innerHTML = "Incorrect. :(";
  }

  // Check question 4
  if (question4 == "direwolf" || question4 == "Direwolf") {
    document.getElementById("q4").style.borderColor = "green";
    document.getElementById("answer4").innerHTML = "Correct! :)";
    count++;
  } else {
    document.getElementById("q4").style.borderColor = "red";
    document.getElementById("answer4").innerHTML = "Incorrect. :(";
  }

  // Check question 5
  if (question5 == "highgarden" || question5 == "Highgarden") {
    document.getElementById("q5").style.borderColor = "green";
    document.getElementById("answer5").innerHTML = "Correct! :)";
    count++;
  } else {
    document.getElementById("q5").style.borderColor = "red";
    document.getElementById("answer5").innerHTML = "Incorrect. :(";
  }

  let percentage = Math.round((count / 5) * 100);
  document.getElementById(
    "total-out"
  ).innerHTML = `${count}/5 (${percentage}%)`;

  let imgElement = document.getElementById("image");

  if (count == 5) {
    message = "Congratualtions! You Passed!";
    imgElement.src = "img/giphy.gif";
  } else if (count == 4) {
    message = "Amazing Job!";
  } else if (count == 3) {
    message = "Good Job!";
  } else if (count == 2) {
    message = "Almost There!";
  } else if (count == 1) {
    message = "You can do it!";
  } else {
    message = "Sorry, you failed.";
    imgElement.src = "img/spongebob1.jpg";
  }

  document.getElementById("message").innerHTML = message;
  document.getElementById("submit-btn").disabled = true;
}
