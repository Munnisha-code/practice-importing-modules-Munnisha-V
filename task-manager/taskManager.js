
//Create the taskManager.js Module:
// Define and export the following functions:

//2. listTasks(tasks): Logs all tasks to the console.


//1. addTask(tasks, task): Adds a new task to the task list.

function addTask(tasks, task){
     
    tasks.push(task);
    
    return tasks;
}

//2. listTasks(tasks): Logs all tasks to the console.

function listTasks(tasks){
    
    console.log("List Of Tasks:\n");
    
    for(let i=0; i<tasks.length; i++){
        
        console.log(`${i+1}) ${tasks[i]}`);
    }
}

module.exports = {addTask, listTasks};