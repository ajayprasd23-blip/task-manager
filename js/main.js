
import {
    tasks,
    addTask,
    deleteTask,
    completeTask,
    editTask
} from "./taskService.js";

import {
    displayTasks,
    updateStatistics
} from "./ui.js";

import { fetchQuote } from "./quoteService.js";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

let currentFilter = "all";

function renderTasks() {

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    displayTasks(filteredTasks, handleEdit, handleDelete, handleComplete);

    updateStatistics(tasks);
}

addTaskBtn.addEventListener("click", () => {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    addTask(title);

    taskInput.value = "";

    renderTasks();
});

function handleDelete(id) {
    deleteTask(id);
    renderTasks();
}

function handleComplete(id) {
    completeTask(id);
    renderTasks();
}

function handleEdit(id) {

    const task = tasks.find(task => task.id === id);

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {
        editTask(id, newTitle.trim());
        renderTasks();
    }
}

document.querySelector(".filters").addEventListener("click", (event) => {

    const filter = event.target.dataset.filter;

    if (filter) {
        currentFilter = filter;
        renderTasks();
    }
});

async function loadQuote() {

    const quote = await fetchQuote();

    if (quote) {
        document.getElementById("quoteText").textContent = quote.quote;
        document.getElementById("quoteAuthor").textContent = "- " + quote.author;
    } else {
        document.getElementById("quoteText").textContent = "Unable to load quote.";
    }
}

renderTasks();
loadQuote();
