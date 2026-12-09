
import { getVisibleTasks } from "./domain.js";

export function renderTasks(state, elements, doc) {
    const {
        taskList,
        taskCount,
        filterSelect
    } = elements;

    taskList.textContent = "";
    filterSelect.value = state.preferences.filter;

    const visibleTasks = getVisibleTasks(state);

    if (visibleTasks.length === 0) {
        const emptyMessage = doc.createElement("li");
        emptyMessage.textContent = "No tasks to display.";
        taskList.appendChild(emptyMessage);
    }

    visibleTasks.forEach(function(task) {
        const li = doc.createElement("li");

        li.classList.toggle("completed", task.completed);
        li.classList.toggle("high", task.priority === "high");

        const name = doc.createElement("span");
        name.textContent = task.name;

        const buttons = doc.createElement("div");
        buttons.className = "task-buttons";

        const completeButton = createButton(
            doc,
            task.completed ? "Undo" : "Complete",
            "complete",
            task.id
        );

        const priorityButton = createButton(
            doc,
            task.priority === "high" ? "Normal Priority" : "Prioritize",
            "priority",
            task.id
        );

        const removeButton = createButton(
            doc,
            "Remove",
            "remove",
            task.id
        );

        buttons.appendChild(completeButton);
        buttons.appendChild(priorityButton);
        buttons.appendChild(removeButton);

        li.appendChild(name);
        li.appendChild(buttons);

        taskList.appendChild(li);
    });

    const completedCount = state.tasks.filter(function(task) {
        return task.completed;
    }).length;

    taskCount.textContent =
        "Total: " + state.tasks.length +
        " | Completed: " + completedCount;
}

function createButton(doc, text, action, id) {
    const button = doc.createElement("button");

    button.textContent = text;
    button.type = "button";
    button.dataset.action = action;
    button.dataset.id = id;

    return button;
}
