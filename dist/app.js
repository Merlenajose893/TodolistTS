import { TaskManager } from "./taskManager.js";
const manager = new TaskManager();
const input = document.getElementById("taskInput");
const select = document.getElementById("taskType");
const addBtn = document.getElementById("addTaskBtn");
addBtn.addEventListener("click", () => {
    const title = input.value.trim();
    const type = select.value;
    if (!title)
        return alert("Enter a task");
    manager.addTask(type, title);
    input.value = "";
});
