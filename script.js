const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Event Listeners
addBtn.addEventListener("click", addTask);
taskList.addEventListener("click", manageTask);

function addTask(e) {
  e.preventDefault();
  if (taskInput.value === "") return;

  const taskDiv = document.createElement("li");
  taskDiv.innerHTML = `
        <span>${taskInput.value}</span>
        <button class="delete-btn">❌</button>
    `;

  taskList.appendChild(taskDiv);
  taskInput.value = "";
}

function manageTask(e) {
  const item = e.target;

  // Delete
  if (item.classList.contains("delete-btn")) {
    const todo = item.parentElement;
    todo.remove();
  }

  // Check Mark
  if (item.tagName === "SPAN") {
    item.classList.toggle("completed");
  }
}
