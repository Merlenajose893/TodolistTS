import { TaskManager } from "./taskManager.js";

const manager = new TaskManager();

const input = document.getElementById("taskInput") as HTMLInputElement;
const select = document.getElementById("taskType") as HTMLSelectElement;
const addBtn = document.getElementById("addTaskBtn") as HTMLButtonElement;

addBtn.addEventListener("click", () => {
    const title = input.value.trim();
    const type = select.value;

    if (!title) return alert("Enter a task");

    manager.addTask(type, title);
    input.value = "";
});
