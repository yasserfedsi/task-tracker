const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const FILE_NAME = path.join(__dirname, "tasks.json");

const STATUS = {
  TODO: "todo",
  IN_PROGRESS: "in-progress",
  DONE: "done",
};

function loadTasks() {
  try {
    if (!fs.existsSync(FILE_NAME)) {
      saveTasks([]);
      return [];
    }

    const data = fs.readFileSync(FILE_NAME, "utf-8").trim();

    if (!data) return [];

    const parsed = JSON.parse(data);

    return parsed.tasks || [];
  } catch (error) {
    console.log("Error loading tasks:", error.message);
    return [];
  }
}

function saveTasks(tasks) {
  fs.writeFileSync(FILE_NAME, JSON.stringify({ tasks }, null, 2));
}

function addTask(description, taskStatus = STATUS.TODO) {
  const tasks = loadTasks();

  const task = {
    id: crypto.randomUUID(),
    description,
    status: taskStatus,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tasks.push(task);

  saveTasks(tasks);

  console.log("Task added:");
  console.log(task);
}

const [, , command, ...args] = process.argv;

switch (command) {
  case "add":
    addTask(args.join(" "));
    break;

  default:
    console.log("Usage:");
    console.log('node app.js add "task name"');
}
