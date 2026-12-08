// Get HTML Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// Load tasks when page opens
loadTasks();

// Add button click
addBtn.addEventListener("click", addTask);

// Press Enter to add task
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Add Task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText, false);

    saveTasks();

    updateCounter();

    taskInput.value = "";
}

// Create Task
function createTask(taskText, completed) {

    // Create List Item
    const li = document.createElement("li");

    // Left Section
    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    // Task Text
    const span = document.createElement("span");
    span.innerText = taskText;

    if (completed) {
        span.classList.add("completed");
    }

    // Checkbox Event
    checkbox.addEventListener("change", function () {

        span.classList.toggle("completed");

        saveTasks();

        updateCounter();

    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "deleteBtn";

    deleteBtn.addEventListener("click", function () {

        li.remove();

        saveTasks();

        updateCounter();

    });

    // Append Elements
    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

}

// Save Tasks
function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (li) {

        const checkbox = li.querySelector("input");
        const span = li.querySelector("span");

        tasks.push({

            text: span.innerText,
            completed: checkbox.checked

        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Load Tasks
function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {

        createTask(task.text, task.completed);

    });

    updateCounter();

}

// Update Counter
function updateCounter() {

    const total = document.querySelectorAll("#taskList li").length;

    const completed = document.querySelectorAll(
        "#taskList input:checked"
    ).length;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

    pendingTasks.innerText = total - completed;

}