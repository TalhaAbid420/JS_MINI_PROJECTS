// counter/script.js
//
// Demonstrates: closures, function scope, event handling, hoisting awareness.

// --- Closure example ---
// createCounter() returns a function that "remembers" the `count` variable
// from its own scope even after createCounter() has finished running.
// That's a closure: the inner function closes over its outer scope.
function createCounter(start = 0) {
  let count = start; // private to this closure — can't be accessed directly from outside

  return {
    increment(step) {
      count += step;
      return count;
    },
    decrement(step) {
      count -= step;
      return count;
    },
    reset() {
      count = start;
      return count;
    },
    getValue() {
      return count;
    },
  };
}

// Each call to createCounter() makes a brand new, independent closure.
const counter = createCounter(0);

// --- DOM references ---
const countDisplay = document.getElementById("countDisplay");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const stepInput = document.getElementById("stepInput");

// --- Hoisting note ---
// `render` is declared with `const`, so unlike a `function` declaration it is
// NOT hoisted in a usable way — it lives in the "temporal dead zone" until this
// line runs. That's why it's defined before any code below tries to call it.
const render = () => {
  countDisplay.textContent = counter.getValue();
};

function getStep() {
  const value = Number(stepInput.value);
  return value > 0 ? value : 1; // guard against 0/negative/garbage input
}

// --- Event handling ---
increaseBtn.addEventListener("click", () => {
  counter.increment(getStep());
  render();
});

decreaseBtn.addEventListener("click", () => {
  counter.decrement(getStep());
  render();
});

resetBtn.addEventListener("click", () => {
  counter.reset();
  render();
});

// Initial paint
render();
