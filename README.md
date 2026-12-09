
Persistent Study Queue

Purpose
A study task manager that lets users add, complete, prioritize, remove, and filter tasks. Tasks and filter preferences are saved using localStorage.

Modules

- domain.js: Handles task creation, validation, filtering, and updates.
- storage.js: Handles saving, loading, and clearing data.
- render.js: Displays tasks and updates the page.
- app.js: Connects modules and handles user events.

Setup
1. Put all project files in the same folder.
2. Start a local server in that folder.
3. Open the local server address in your browser.

Operation
- Enter a task and select its priority.
- Click Add Task.
- Use Complete to mark tasks finished.
- Use Prioritize to change priority.
- Use Remove to delete tasks.
- Use the filter to display selected tasks.
- Use Clear My Data to reset the queue.

Dependencies

app.js imports domain.js, storage.js, and render.js.

storage.js and render.js both import domain.js.

Module Diagram

app.js
├── domain.js
├── storage.js
└── render.js

storage.js ──> domain.js
render.js ──> domain.js

Design Decision

I kept the createButton function inside render.js instead of creating another module. It is a small helper used only for displaying task buttons. Extracting it would add unnecessary complexity.

Known Limitations
- Data is saved only in the current browser.
- Clearing browser storage removes saved tasks.
- Tasks are not synchronized between devices.
- If browser storage is unavailable, the application can still operate temporarily, but changes will not persist.

The hardest decision was separating the application into modules. I kept task logic, storage, rendering, and events separate. I didn't create a separate button module because button creation is only used for rendering, so keeping it there avoids unnecessary complexity.