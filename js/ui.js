

function displayTasks(tasks, onEdit, onDelete, onComplete) {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.textContent = "No tasks available";
        return;
    }

    tasks.forEach(task => {

        const li = document.createElement("li");

        const title = document.createElement("span");
        title.textContent = task.title;

        if (task.completed) {
            title.style.textDecoration = "line-through";
        }

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => onEdit(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => onDelete(task.id));

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.addEventListener("click", () => onComplete(task.id));

        li.append(title, editButton, deleteButton, completeButton);

        taskList.appendChild(li);
    });
}

function updateStatistics(tasks) {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
}

export { displayTasks, updateStatistics };
