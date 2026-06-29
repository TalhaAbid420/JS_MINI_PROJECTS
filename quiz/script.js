// quiz/script.js

// Demonstrates: Promises, async/await, simulated async data loading,
// DOM manipulation, and event handling.

const QUESTIONS = [
  {
    question: "What does `let` give you that `var` doesn't?",
    options: ["Block scope", "Hoisting", "Global scope", "Faster execution"],
    correctIndex: 0,
  },
  {
    question: "A closure is...",
    options: [
      "A syntax error",
      "A function bundled with its surrounding scope",
      "A loop that never ends",
      "A way to delete variables",
    ],
    correctIndex: 1,
  },
  {
    question: "Which one resolves asynchronously?",
    options: [
      "A for loop",
      "console.log()",
      "A Promise",
      "A regular function return",
    ],
    correctIndex: 2,
  },
  {
    question: "What does `await` do inside an async function?",
    options: [
      "Pauses execution until the Promise settles",
      "Deletes the Promise",
      "Runs the code twice",
      "Converts the function to a callback",
    ],
    correctIndex: 0,
  },
];

// --- Simulated async data fetch ---

function fetchQuestions() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const failed = Math.random() < 0.05; // small random failure, to exercise the catch path
      if (failed) {
        reject(new Error("Network error"));
      } else {
        resolve(QUESTIONS);
      }
    }, 800);
  });
}

// --- DOM references ---
const loadingState = document.getElementById("loadingState");
const quizState = document.getElementById("quizState");
const resultState = document.getElementById("resultState");
const errorState = document.getElementById("errorState");

const progressLabel = document.getElementById("progressLabel");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const scoreText = document.getElementById("scoreText");
const retryBtn = document.getElementById("retryBtn");
const retryFromErrorBtn = document.getElementById("retryFromErrorBtn");

let questions = [];
let currentIndex = 0;
let score = 0;

function showState(stateEl) {
  [loadingState, quizState, resultState, errorState].forEach((el) =>
    el.classList.add("hidden")
  );
  stateEl.classList.remove("hidden");
}

function renderQuestion() {
  const q = questions[currentIndex];
  progressLabel.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";

  q.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.textContent = optionText;
    btn.addEventListener("click", () => handleAnswer(index, btn));
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, clickedBtn) {
  const q = questions[currentIndex];
  const buttons = optionsContainer.querySelectorAll(".option-btn");

  buttons.forEach((btn, index) => {
    btn.disabled = true; // lock further answers for this question
    if (index === q.correctIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  if (selectedIndex === q.correctIndex) {
    score += 1;
  }

  setTimeout(() => {
    currentIndex += 1;
    if (currentIndex < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 700);
}

function showResult() {
  scoreText.textContent = `You scored ${score} / ${questions.length}`;
  showState(resultState);
}

// --- async/await version of loading the quiz ---
// This is functionally identical to using fetchQuestions().then(...).catch(...);
// async/await is just syntax sugar over the same Promise underneath.
async function loadQuiz() {
  showState(loadingState);
  currentIndex = 0;
  score = 0;

  try {
    questions = await fetchQuestions();
    showState(quizState);
    renderQuestion();
  } catch (err) {
    console.error(err);
    showState(errorState);
  }
}

retryBtn.addEventListener("click", loadQuiz);
retryFromErrorBtn.addEventListener("click", loadQuiz);

// Kick things off
loadQuiz();
