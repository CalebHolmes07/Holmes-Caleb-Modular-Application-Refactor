
Test Results

Test 1: Domain Module Without DOM

Input:
Import domain.js without loading an HTML document. Create a task and check its properties.

Expected Result:
The module loads successfully. A task is created with the correct name, priority, ID, and completion status.

Actual Result:
The module loads successfully. A task is created with the correct name, priority, ID, and completion status.

Status: Pass

Test 2: Storage Round Trip

Input:
Create a state containing one task. Save it using saveState(), then retrieve it using loadState().

Expected Result:
The retrieved state matches the original state, including task information and filter preference.

Actual Result:
The retrieved state matches the original state, including task information and filter preference.

Status: Pass

Test 3: Render Empty State

Input:
Load the application with no saved tasks.

Expected Result:
The page displays "No tasks to display." and shows Total: 0 | Completed: 0.

Actual Result:
The page displays "No tasks to display." and shows Total: 0 | Completed: 0.

Status: Pass
Test 4: Full Integration

Input:
Add a task, change its priority, complete it, change the filter, and reload the page.

Expected Result:
All task operations work correctly. Tasks and filter preferences remain saved after reloading.

Actual Result:
All task operations work correctly. Tasks and filter preferences remain saved after reloading.

Status: Pass
