// todo/script.js
//
// Demonstrates: DOM manipulation, event handling (including event delegation),
// array methods (map/filter), and block scope with let/const.

const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const countLabel = document.getElementById("countLabel");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

// State lives in plain JS, not the DOM — the DOM is just a rendering target.
// Each todo: { id, text, completed }
let todos = [];
let nextId = 1; // simple incrementing id, scoped to this module

function render() {
  list.innerHTML = ""; // clear and rebuild — simplest mental model for DOM sync

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.dataset.id = todo.id; // store id on the element for event delegation

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.className = "toggle-checkbox";

    const span = document.createElement("span");
    span.textContent = todo.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✕";
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.setAttribute("aria-label", "Delete task");

    li.append(checkbox, span, deleteBtn);
    list.appendChild(li);
  });

  emptyState.style.display = todos.length === 0 ? "block" : "none";

  const remaining = todos.filter((t) => !t.completed).length;
  countLabel.textContent = `${remaining} task${remaining === 1 ? "" : "s"} left`;
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return; // ignore empty/whitespace-only input

  todos.push({ id: nextId++, text: trimmed, completed: false });
  render();
}

function toggleTodo(id) {
  todos = todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  render();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  render();
}

// --- Event handling ---

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading on submit
  addTodo(input.value);
  input.value = "";
  input.focus();
});

// Event delegation: one listener on the parent `list`, instead of attaching
// a separate listener to every single item (which would also need re-wiring
// every time render() rebuilds the list).
list.addEventListener("click", (event) => {
  const li = event.target.closest(".todo-item");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.classList.contains("delete-btn")) {
    deleteTodo(id);
  } else if (event.target.classList.contains("toggle-checkbox")) {
    toggleTodo(id);
  }
});

clearCompletedBtn.addEventListener("click", clearCompleted);

// Initial paint
render();
