// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Function to add a new task
function addTask() {

    const taskValue = taskInput.value.trim();

    // Prevent empty tasks
    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Create left section
    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskValue;

    // Check if task is completed
    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed");
        updateCounts();
    });

    // Add checkbox and text to left section
    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";

    // Delete task when clicked
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCounts();
    });

    // Add elements to list item
    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);

    // Add task to webpage
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    // Update task counts
    updateCounts();
}

// Function to update task counts
function updateCounts() {

    const allTasks = taskList.querySelectorAll("li");

    const completed = taskList.querySelectorAll(
        "li.completed"
    );

    totalTasks.textContent = allTasks.length;

    completedTasks.textContent = completed.length;
}
// Add sample tasks when the page opens

const sampleTasks = [
    "Learn HTML",
    "Practice CSS",
    "Build JavaScript Projects",
    "Revise DOM Manipulation"
];

sampleTasks.forEach(function(task) {
    taskInput.value = task;
    addTask();
});

// Mark first two tasks as completed

const checkboxes = taskList.querySelectorAll(
    'input[type="checkbox"]'
);

checkboxes[0].checked = true;
checkboxes[0].dispatchEvent(new Event("change"));

checkboxes[1].checked = true;
checkboxes[1].dispatchEvent(new Event("change"));