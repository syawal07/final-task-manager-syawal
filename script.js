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
// --- NEW FEATURES ---

// Dark Mode
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');
        
        const filterValue = e.target.getAttribute('data-filter');
        const tasks = taskList.childNodes;
        
        tasks.forEach(task => {
            if (task.nodeType === 1) { // Ensure it's an element
                switch(filterValue) {
                    case "all":
                        task.style.display = "flex";
                        break;
                    case "completed":
                        if (task.querySelector('span').classList.contains('completed')) {
                            task.style.display = "flex";
                        } else {
                            task.style.display = "none";
                        }
                        break;
                    case "active":
                        if (!task.querySelector('span').classList.contains('completed')) {
                            task.style.display = "flex";
                        } else {
                            task.style.display = "none";
                        }
                        break;
                }
            }
        });
    });
});// End of script
