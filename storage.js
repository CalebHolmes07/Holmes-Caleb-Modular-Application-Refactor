
import { createInitialState, isValidState } from "./domain.js";

const STORAGE_KEY = "studyQueue:v1";
const CURRENT_VERSION = 1;

export function loadState(storage) {
    try {
        if (!storage) {
            return createInitialState();
        }

        const savedText = storage.getItem(STORAGE_KEY);

        if (savedText === null) {
            return createInitialState();
        }

        const data = JSON.parse(savedText);

        if (data.version !== CURRENT_VERSION ||
            !isValidState(data)) {
            storage.removeItem(STORAGE_KEY);
            return createInitialState();
        }

        return {
            tasks: data.tasks,
            preferences: {
                filter: data.preferences.filter
            }
        };

    } catch (error) {
        try {
            if (storage) {
                storage.removeItem(STORAGE_KEY);
            }
        } catch (storageError) {
            // Continue without saved data.
        }

        return createInitialState();
    }
}

export function saveState(state, storage) {
    if (!storage) {
        return false;
    }

    try {
        const data = {
            version: CURRENT_VERSION,
            tasks: state.tasks,
            preferences: {
                filter: state.preferences.filter
            }
        };

        storage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;

    } catch (error) {
        return false;
    }
}

export function clearStorage(storage) {
    try {
        if (!storage) {
            return false;
        }

        storage.removeItem(STORAGE_KEY);
        return true;

    } catch (error) {
        return false;
    }
}
