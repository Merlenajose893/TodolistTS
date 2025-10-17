export class TaskManager {
    constructor() {
        this.tasks = [];
        this.counter = 0;
    }
    addTask(type, title) {
        this.tasks.push({ id: this.counter++, type, title });
        this.renderTasks();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.renderTasks();
    }
    editTask(id, newTitle, newType) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.title = newTitle;
            task.type = newType;
            this.renderTasks();
        }
    }
    // renderTasks() {
    //     const list = document.getElementById("taskList")!;
    //     list.innerHTML = "";
    //     this.tasks.forEach(task => {
    //         const li = document.createElement("li");
    //         li.className = `task ${task.type}`;
    //         li.innerHTML = `
    //             <span>${task.type}: ${task.title}</span>
    //             <div class="actions">
    //                 <button class="edit">Edit</button>
    //                 <button class="delete">Delete</button>
    //             </div>
    //         `;
    //         // Delete button
    //         li.querySelector(".delete")?.addEventListener("click", () => {
    //             this.deleteTask(task.id);
    //         });
    //         // Edit button
    //         li.querySelector(".edit")?.addEventListener("click", () => {
    //             const newTitle = prompt("Edit task title:", task.title);
    //             if (!newTitle) return;
    //             const newType = prompt("Edit task type (work/personal):", task.type) || task.type;
    //             this.editTask(task.id, newTitle, newType);
    //         });
    //         list.appendChild(li);
    //     });
    // }
    renderTasks() {
        const list = document.getElementById("taskList");
        list.innerHTML = "";
        this.tasks.forEach(task => {
            var _a, _b;
            const li = document.createElement("li");
            li.className = `task-card ${task.type}`; // card + type
            li.innerHTML = `
            <div class="task-content">
                <span class="task-type">${task.type}</span>
                <p class="task-title">${task.title}</p>
            </div>
            <div class="task-actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;
            (_a = li.querySelector(".delete-btn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
                this.deleteTask(task.id);
            });
            (_b = li.querySelector(".edit-btn")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
                const newTitle = prompt("Edit task title:", task.title);
                if (!newTitle)
                    return;
                const newType = prompt("Edit task type (work/personal):", task.type) || task.type;
                this.editTask(task.id, newTitle, newType);
            });
            list.appendChild(li);
        });
    }
}
