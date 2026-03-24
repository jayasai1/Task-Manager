document.addEventListener("DOMContentLoaded", () => {
  const taskForm = document.getElementById("taskForm");
  const taskList = document.getElementById("taskList");
  const clearAllBtn = document.getElementById("clearAll");
  const exportBtn = document.getElementById("exportTasks");
  const importBtn = document.getElementById("importTasks");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Display tasks on load
  renderTasks();

  // Add new task
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    if (!title) {
      alert("Please enter a task title.");
      return;
    }

    const priority = document.getElementById("priority").value;
    const due = document.getElementById("due").value;
    const estimate = document.getElementById("estimate").value;
    const reminderTime = document.getElementById("reminderTime").value;

    const newTask = {
      id: Date.now(),
      title,
      priority,
      due,
      estimate,
      reminderTime,
      completed: false,
    };

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();

    taskForm.reset();
  });

  // Render all tasks
  function renderTasks() {
    taskList.innerHTML = "";
    if (tasks.length === 0) {
      taskList.innerHTML = "<p>No tasks yet. Add one!</p>";
      return;
    }

    tasks.forEach((task) => {
      const div = document.createElement("div");
      div.className = `task-item ${task.completed ? "completed" : ""}`;
      div.innerHTML = `
        <div>
          <strong>${task.title}</strong><br>
          <small>Priority: ${task.priority} | Due: ${task.due || "N/A"}</small><br>
          <small>Est: ${task.estimate || "-"} | Time: ${task.reminderTime || "-"}</small>
        </div>
        <button class="toggle-btn">${task.completed ? "Undo" : "Done"}</button>
      `;

      div.querySelector(".toggle-btn").addEventListener("click", () => {
        task.completed = !task.completed;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      });

      taskList.appendChild(div);
    });
  }

  // Clear all tasks
  clearAllBtn.addEventListener("click", () => {
    if (confirm("Clear all tasks?")) {
      tasks = [];
      localStorage.removeItem("tasks");
      renderTasks();
    }
  });

  // Export tasks to JSON
  exportBtn.addEventListener("click", () => {
    const data = JSON.stringify(tasks, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tasks.json";
    a.click();
  });

  // Import tasks
  importBtn.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        tasks = JSON.parse(event.target.result);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      };
      reader.readAsText(file);
    };
    input.click();
  });
});
