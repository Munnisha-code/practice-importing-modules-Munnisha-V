/*
Import the custom modules (taskManager.js and fileHandler.js)
and the path built-in module.
*/

/* Use the Modules in app.js:
○ Import the custom modules (taskManager.js and fileHandler.js)
and the path built-in module.
○ Implement the following functionality:
1. Load existing tasks from a file named tasks.json.
2. Add new tasks to the list.
3. List all tasks.
4. Save the updated task list back to the file. */



const path = require("path");
const taskManager = require("./taskManager.js");
const fileHandler = require("./fileHandler.js");
const filePath = path.join(process.cwd(), "tasks.json");

// Implement the following functionality:
//1.Load existing tasks from a file named
const tasks = fileHandler.loadTasks(filePath);

//2. Add new tasks to the list.

taskManager.addTask(tasks,"Go to Party");

//3. List all tasks.
taskManager.listTasks(tasks);

//4. Save the updated task list back to the file.
fileHandler.saveTasks(filePath,tasks);

