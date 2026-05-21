let tasky = JSON.parse(localStorage.getItem("tasky")) || [];

const form = document.querySelector(".taskForm");
const search = document.getElementById("searchNote");
const taskList = document.getElementById("taskList");
const input = document.querySelector(".new-note");

let openNewNoteWindow = document.querySelector(".newNoteBtn");
let newNoteWindow = document.querySelector(".modal");
let overlay = document.querySelector(".overlay");

const apply = document.getElementById("applyBtn");
const cancel = document.getElementById("cancelBtn");

const count = document.querySelector(".count");
const extraDeleteBtn = document.querySelector(".delete-all");

const textEl = document.querySelector(".taskTextElement");

const dropdown = document.querySelector(".dropdown");
const dropbtn = document.querySelector(".dropdown-btn");
const arrow = document.getElementById("arrow");
const list = document.querySelector(".dropdown-list");
const selected = document.getElementById("selected");

let currentFilter = "all";
let themeBtn = document.querySelector(".themeBtn");
const searchNote = document.querySelector(".search-note");

function saveTasks() {
  localStorage.setItem("tasky", JSON.stringify(tasky));
}

function updateCount() {
  count.textContent = `Total Tasks: ${tasky.length}`;
}

function getVisibleTasks() {
  let tasks = [...tasky];

  if (currentFilter === "complete") {
    tasks = tasks.filter((t) => t.completed);
  }
  if (currentFilter === "incomplete") {
    tasks = tasks.filter((t) => !t.completed);
  }

  const value = searchNote.value.toLowerCase().trim();

  if (value) {
    tasks = tasks.filter((t) => t.text.toLowerCase().includes(value));
  }
  return tasks;
}

function renderTasks() {
  const tasks = getVisibleTasks();

  taskList.innerHTML = tasks
    .map((task) => {
      return `
        <li class="taskElement" data-id="${task.id}">
        <div class="square ${task.completed ? "active" : ""}">
        <i class="fa-solid fa-check check ${task.completed ? "" : "hidden"}"></i>
        </div>
        <span id='taskTextElement' class="taskTextElement ${task.completed ? "taskChecked" : ""}">${task.text}</span>
        <i class="fa-solid fa-pencil correctBtn"></i>
        <i class="fa-regular fa-trash-can deleteBtn"></i>
        </li>
        `;
    })
    .join("");
}

document.addEventListener("click", (e) => {
  if (e.target.closest(".themeBtn")) {
    document.body.classList.toggle("light-theme");
    document.querySelector(".fa-sun").classList.toggle("unvis");
    document.querySelector(".fa-moon").classList.toggle("unvis");

    const isLight = document.body.classList.contains("light-theme");
    localStorage.setItem("theme", isLight ? "light" : "dark");
  }

  if (e.target.closest(".newNoteBtn")) {
    newNoteWindow.classList.add("active");
    overlay.classList.add("active");
  }

  if (e.target.closest(".delete-all")) {
    extraDeleteBtn.classList.add("active");

    setTimeout(() => {
      extraDeleteBtn.classList.remove("active");
    }, 200);

    tasky = [];
    saveTasks();
    updateCount();
    renderTasks();
  }

  const taskEl = e.target.closest("li");
  if (!taskEl) return;

  const id = Number(taskEl.dataset.id);
  const task = tasky.find((task) => task.id === id);

  if (!task) return;

  if (
    e.target.classList.contains("taskTextElement") ||
    e.target.classList.contains("square")
  ) {
    task.completed = !task.completed;
  }

  if (e.target.classList.contains("deleteBtn")) {
    tasky = tasky.filter((task) => task.id !== id);
  }

  saveTasks();
  updateCount();
  renderTasks();
});

overlay.addEventListener("click", (e) => {
  if (!e.target.closest(".modal")) {
    overlay.classList.remove("active");
    newNoteWindow.classList.remove("active");
  }

  if (e.target.closest(".cancel")) {
    overlay.classList.remove("active");
    newNoteWindow.classList.remove("active");
  }

  if (e.target.closest(".apply")) {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      text: input.value,
      completed: false,
    };

    if (!newTask.text) return;

    tasky.push(newTask);

    input.value = "";

    saveTasks();
    updateCount();
    renderTasks();

    newNoteWindow.classList.remove("active");
    overlay.classList.remove("active");
  }
});

dropbtn.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.toggle("open");
  arrow.classList.toggle("rotate");
});

list.addEventListener("click", (e) => {
  if (e.target.tagName !== "LI") return;
  currentFilter = e.target.dataset.value;
  selected.textContent = e.target.textContent;
  dropdown.classList.remove("open");
  renderTasks();
});

searchNote.addEventListener("input", () => {
  renderTasks();
});

function init() {
  let savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    document.querySelector(".fa-sun").classList.toggle("unvis");
    document.querySelector(".fa-moon").classList.toggle("unvis");
  }

  updateCount();
  renderTasks();
}

init();
