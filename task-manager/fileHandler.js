
//Create the fileHandler.js Module:
//Use the fs (File System) built-in module to define and export the following functions:
//If the file doesn’t exist, return an empty array.



const fs = require('fs');
const { json } = require('stream/consumers');


//1. saveTasks(filePath, tasks): Writes the tasks to a file in JSON format.

function saveTasks(filepath, tasks) {
    try {
        //const data = {tasks};
        fs.writeFileSync(filepath,JSON.stringify(tasks))

    }
    catch(err){
        console.log("Error Occured");
    }
}

//2. loadTasks(filePath): Reads and parses the tasks from the file.

function loadTasks(filePath){
    try {
        const data = fs.readFileSync(filePath, "utf8");
        return JSON.parse(data);
    }
    catch(err){
        console.log("Error:No file found");
        return [];
    }
}

module.exports = {saveTasks, loadTasks};