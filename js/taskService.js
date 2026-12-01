
let tasks = [];

function addTask(title) {
    const task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(task);

    return tasks;
}



function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
}

function completeTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );
}

function editTask(id, newTitle) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, title: newTitle }
            : task
    );
}

export { tasks, addTask, deleteTask, completeTask, editTask };
