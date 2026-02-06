// Global variables
let tasks = [];
const taskForm = document.getElementById('taskForm');
const taskTable = document.getElementById('taskTable');

function handleSubmission(event) {
    event.preventDefault();
    // TODO: Get form input values
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;
    // TODO: Validate input fields
    if (!taskName|| !taskDeadline) {
        alert('Task name and deadline are required!');
return;
}
// TODO: Update the tasks array
tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });
// TODO: Call the render function
render();
}
// Function to render tasks in the table
function render() {
// TODO: Use array methods to create a new table row of data for each item in the arr
taskTable.innerHTML = tasks.map((task, index) =>
`
<tr ${task.completed ? 'class="completed"' : ''}>
<td>${task.name}</td>
<td>${task.description}</td>
<td>${task.deadline}</td>
<td><button onclick="markTaskComplete(${index})">Complete</button></td>
<td><button onclick="removeTask(${index})">Remove</button></td>
</tr>
`).join('');
}

// Function to mark a task as complete
function markTaskComplete(index) {
    if (index >= 0 && index < tasks.length) {
        tasks[index].completed = true;
        render();
    }
}

// Function to remove a task
function removeTask(index) {
    if (index >= 0 && index < tasks.length) {
        tasks.splice(index, 1);
        render();
    }
}
// Function to initialize the table
function init() {
taskTable.innerHTML = ''; // Clear the table
tasks = []; // Reset the tasks array
render(); // Call the render function
}
// Event listener for form submission
taskForm.addEventListener('submit'
, handleSubmission);
// Call the init function to set up the initial state of the app
init();