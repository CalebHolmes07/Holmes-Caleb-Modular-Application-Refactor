
export function createInitialState() {
    return {
        tasks: [],
        preferences: {
            filter: "all"
        }
    };
}

export function isValidState(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return false;
    }

    if (!Array.isArray(data.tasks)) {
        return false;
    }

    if (!data.preferences ||
        typeof data.preferences !== "object" ||
        Array.isArray(data.preferences)) {
        return false;
    }

    if (!["all", "active", "completed"].includes(data.preferences.filter)) {
        return false;
    }

    const ids = new Set();

    return data.tasks.every(function(task) {
        if (!task || typeof task !== "object" || Array.isArray(task)) {
            return false;
        }

        const valid = Number.isFinite(task.id) &&
            !ids.has(task.id) &&
            typeof task.name === "string" &&
            task.name.trim() !== "" &&
            ["normal", "high"].includes(task.priority) &&
            typeof task.completed === "boolean";

        if (valid) {
            ids.add(task.id);
        }

        return valid;
    });
}

export function createTask(name, priority, id) {
    const cleanName = name.trim();

    if (!cleanName) {
        return null;
    }

    return {
        id: id,
        name: cleanName,
        priority: priority === "high" ? "high" : "normal",
        completed: false
    };
}

export function getVisibleTasks(state) {
    return state.tasks
        .filter(function(task) {
            if (state.preferences.filter === "active") {
                return !task.completed;
            }

            if (state.preferences.filter === "completed") {
                return task.completed;
            }

            return true;
        })
        .slice()
        .sort(function(a, b) {
            return Number(b.priority === "high") -
                   Number(a.priority === "high");
        });
}

export function updateTask(state, id, action) {
    let tasks;

    if (action === "remove") {
        tasks = state.tasks.filter(function(task) {
            return task.id !== id;
        });
    } else if (action === "complete") {
        tasks = state.tasks.map(function(task) {
            return task.id === id
                ? { ...task, completed: !task.completed }
                : task;
        });
    } else if (action === "priority") {
        tasks = state.tasks.map(function(task) {
            return task.id === id
                ? {
                    ...task,
                    priority: task.priority === "high" ? "normal" : "high"
                }
                : task;
        });
    } else {
        return state;
    }

    return {
        ...state,
        tasks: tasks
    };
}

export function updateFilter(state, filter) {
    const validFilter = ["all", "active", "completed"].includes(filter)
        ? filter
        : "all";

    return {
        ...state,
        preferences: {
            ...state.preferences,
            filter: validFilter
        }
    };
}
