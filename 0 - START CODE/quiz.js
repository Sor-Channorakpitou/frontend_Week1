// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
    renderQuestion();

    hide(dom_start);
    show(dom_quiz);
};

function renderQuestion() {
  // Render the current question on the quiz view

  let ranQuestion = questions[runningQuestionIndex];
  dom_question.textContent = ranQuestion.title;
  dom_choiceA.textContent = ranQuestion.choiceA;
  dom_choiceB.textContent = ranQuestion.choiceB;
  dom_choiceC.textContent = ranQuestion.choiceC;
  dom_choiceD.textContent = ranQuestion.choiceD;

}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  score += (answer == questions[runningQuestionIndex].correct)? 1 : 0;
  if ( runningQuestionIndex < questions.length - 1) {
    runningQuestionIndex++;
    renderQuestion();
  }else {
    renderSCore();
  }

}

function renderSCore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the percentage
  hide(dom_quiz);
  show(dom_score);

  let percentage = Math.round(score/questions.length * 100);
  
    comment = "AMAZING !";
  if (percentage <= 20) {
    comment = "HUMM !";
  } else if (percentage <= 40) {
    comment = "YOU CAN IMPROVE !";
  } else if (percentage <= 60) {
    comment = "NOT BAD !";
  } else if (percentage <= 80) {
    comment = "GOOD !";
  }
  dom_score.innerHTML += "<p>" + comment + " : " + percentage + " %</p>";
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
