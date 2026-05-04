
// let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// let currentFilter = "all";

// function saveTasks() {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// function addTask() {
//     const input = document.getElementById("taskInput");
//     const text = input.value.trim();

//     if (text === "") return;

//     const newTask = {
//         id: Date.now(),
//         text: text,
//         completed: false
//     };

//     tasks.push(newTask);
//     saveTasks();
//     input.value = "";
//     renderTasks();
// }

// function toggleTask(id) {
//     tasks = tasks.map(task =>
//         task.id === id ? { ...task, completed: !task.completed } : task
//     );
//     saveTasks();
//     renderTasks();
// }

// function deleteTask(id) {
//     tasks = tasks.filter(task => task.id !== id);
//     saveTasks();
//     renderTasks();
// }

// function setFilter(filter) {
//     currentFilter = filter;
//     renderTasks();
// }

// function getFilteredTasks() {
//     if (currentFilter === "pending") {
//         return tasks.filter(task => !task.completed);
//     } else if (currentFilter === "completed") {
//         return tasks.filter(task => task.completed);
//     }
//     return tasks;
// }

// function renderTasks() {
//     const list = document.getElementById("taskList");
//     list.innerHTML = "";

//     const filteredTasks = getFilteredTasks();

//     filteredTasks.forEach(task => {
//         const li = document.createElement("li");

//         const span = document.createElement("span");
//         span.textContent = task.text;
//         span.className = task.completed ? "completed" : "";
//         span.onclick = () => toggleTask(task.id);

//         const delBtn = document.createElement("button");
//         delBtn.textContent = "Delete";
//         delBtn.onclick = () => deleteTask(task.id);

//         li.appendChild(span);
//         li.appendChild(delBtn);
//         list.appendChild(li);
//     });
// }

// // Enter key support
// document.getElementById("taskInput").addEventListener("keypress", function (e) {
//     if (e.key === "Enter") {
//         addTask();
//     }
// });

// // Load tasks on start
// renderTasks();
