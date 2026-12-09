
import {
    createInitialState,
    createTask,
    updateTask,
    updateFilter
} from "./domain.js";

import {
    loadState,
    saveState,
    clearStorage
} from "./storage.js";

import { renderTasks } from "./render.js";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const priorityInput = document.querySelector("#priorityInput");
const filterSelect = document.querySelector("#filterSelect");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const clearDataButton = document.querySelector("#clearDataButton");
const statusMessage = document.querySelector("#statusMessage");

const elements = {
    taskList,
    taskCount,
    filterSelect
};

// Get browser storage safely.
let storage = null;

try {
    storage = window.localStorage;
} catch (error) {
    statusMessage.textContent = "Browser storage is unavailable.";
}

let state = loadState(storage);

function render() {
    renderTasks(state, elements, document);
}

function update(newState) {
    state = newState;

    const saved = saveState(state, storage);

    render();

    return saved;
}

// Add a new task.
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = taskInput.value.trim();

    if (!name) {
        statusMessage.textContent = "Enter a task before adding it.";
        return;
    }

    let newId = Date.now();

    while (state.tasks.some(function(task) {
        return task.id === newId;
    })) {
        newId++;
    }

    const newTask = createTask(
        name,
        priorityInput.value,
        newId
    );

    const saved = update({
        ...state,
        tasks: [...state.tasks, newTask]
    });

    taskInput.value = "";
    priorityInput.value = "normal";

    statusMessage.textContent = saved
        ? "Task added."
        : "Task added, but could not be saved.";
});

// Handle task buttons using event delegation.
taskList.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !taskList.contains(button)) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const taskExists = state.tasks.some(function(task) {
        return task.id === id;
    });

    if (!taskExists) {
        return;
    }

    const saved = updateTask(state, id, action);

    const success = update(saved);

    statusMessage.textContent = success
        ? "Task updated."
        : "Task updated, but could not be saved.";
});

// Change the task filter.
filterSelect.addEventListener("change", function() {
    const newState = updateFilter(state, filterSelect.value);
    const saved = update(newState);

    statusMessage.textContent = saved
        ? "Filter updated."
        : "Filter updated, but could not be saved.";
});

// Clear saved data and reset the application.
clearDataButton.addEventListener("click", function() {
    const cleared = clearStorage(storage);

    state = createInitialState();

    render();

    statusMessage.textContent = cleared
        ? "Your study queue data was cleared from this browser."
        : "The page was reset, but saved data could not be cleared.";
});

// Initial page display.
render();
