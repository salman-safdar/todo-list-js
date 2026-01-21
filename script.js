const barsContainer = document.querySelector(".bars");
const addBtn = document.querySelector(".add-sign button");

const defaultTasks = [
  { name: "Hello", status: "Inprogress", priority: "Priority 1", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "Html", status: "Pending", priority: "Priority 2", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "CSS", status: "Complete", priority: "Priority 3", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "Java Script", status: "Inprogress", priority: "Priority 1", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "Python", status: "Pending", priority: "Priority 2", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "React", status: "Inprogress", priority: "Priority 1", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "Education", status: "Pending", priority: "Priority 2", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" },
  { name: "About", status: "Complete", priority: "Priority 3", start: "July 30, 2025, 02:17 AM", end: "July 30, 2025, 03:10 AM" }
];

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const restoredTasks = [];
  defaultTasks.forEach((defTask) => {
    const existingTask = tasks.find(t => t.name === defTask.name);
    if (existingTask) restoredTasks.push(existingTask);
    else restoredTasks.push(defTask);
  });

  const extraTasks = tasks.filter(t => !defaultTasks.some(d => d.name === t.name));
  restoredTasks.push(...extraTasks);

  saveTasks(restoredTasks);
  return restoredTasks;
}

function renderTasks(tasks) {
  barsContainer.innerHTML = "";
  tasks.forEach((task, index) => {
    const bar = document.createElement("div");
    bar.classList.add("bar1");
    bar.innerHTML = `
      <h3>${index + 1}</h3>
      <div class="heading"><p>${task.name}</p></div>
      <div class="options">
        <select>
          <option ${task.status === "Inprogress" ? "selected" : ""}>Inprogress</option>
          <option ${task.status === "Pending" ? "selected" : ""}>Pending</option>
          <option ${task.status === "Complete" ? "selected" : ""}>Complete</option>
        </select>
      </div>
      <div class="priority">
        <select>
          <option ${task.priority === "Priority 1" ? "selected" : ""}>Priority 1</option>
          <option ${task.priority === "Priority 2" ? "selected" : ""}>Priority 2</option>
          <option ${task.priority === "Priority 3" ? "selected" : ""}>Priority 3</option>
        </select>
      </div>
      <div class="start">
        <p>Start Time</p><br>
        <span class="time">${task.start}</span>
        <input type="datetime-local" class="start-input" style="display:none;">
      </div>
      <div class="End">
        <p>Set End Time</p><br>
        <span class="time">${task.end}</span>
        <input type="datetime-local" class="end-input" style="display:none;">
      </div>
      <div class="close">
        <img src="images/image-of-a-cross-sign-icon-logo-design-vector.jpg" alt="close">
      </div>
    `;
    barsContainer.appendChild(bar);
  });
}

function syncTasks() {
  const tasks = [];
  document.querySelectorAll(".bar1").forEach(bar => {
    const name = bar.querySelector(".heading p").textContent;
    const status = bar.querySelector(".options select").value;
    const priority = bar.querySelector(".priority select").value;
    const start = bar.querySelector(".start .time").textContent;
    const end = bar.querySelector(".End .time").textContent;
    tasks.push({ name, status, priority, start, end });
  });
  saveTasks(tasks);
}

// ------------------- Events -------------------

const pageContainer = document.querySelector(".side-bar .page");

// Bars container click events
barsContainer.addEventListener("click", (e) => {
  const bar = e.target.closest(".bar1");
  if (!bar) return;

  if (e.target.closest(".close")) {
    bar.remove();
    syncTasks();
    return;
  }

  if (e.target.classList.contains("time") && e.target.closest(".start")) {
    const input = bar.querySelector(".start-input");
    input.style.display = "block";
    input.focus();
    input.onchange = () => {
      e.target.textContent = new Date(input.value).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
      input.style.display = "none";
      syncTasks();
    };
  }

  if (e.target.classList.contains("time") && e.target.closest(".End")) {
    const input = bar.querySelector(".end-input");
    input.style.display = "block";
    input.focus();
    input.onchange = () => {
      e.target.textContent = new Date(input.value).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
      input.style.display = "none";
      syncTasks();
    };
  }
});

// Handle select changes
barsContainer.addEventListener("change", (e) => {
  if (e.target.tagName === "SELECT") syncTasks();
});

// Tabs filter
function filterTasks(status) {
  const tasks = loadTasks();

  if (status.toLowerCase() === "all") {
    renderTasks(tasks);
    return;
  }

  const filtered = tasks.filter(task => task.status.toLowerCase() === status.toLowerCase());
  renderTasks(filtered);
}

document.querySelector(".tabs").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") filterTasks(e.target.textContent.trim());
});

// ------------------- Modal ------------------
const taskModal = document.getElementById("taskModal");
const modalInput = document.getElementById("modalInput");
const modalAddBtn = document.getElementById("modalAddBtn");
const modalCancelBtn = document.getElementById("modalCancelBtn");
const closeModal = document.querySelector(".close-modal");

let addType = "task"; // task or section

modalInput.addEventListener("input", function () {
  this.style.height = "2.4em"; // reset first

  // Get the max-height in pixels from your CSS
  const maxHeight = parseInt(window.getComputedStyle(this).getPropertyValue("max-height"), 10);

  // Apply either the scrollHeight or maxHeight
  this.style.height = Math.min(this.scrollHeight, maxHeight) + "px";
});





function openModal(type) {
  addType = type;
  modalInput.value = "";
  modalInput.style.height = "2.4em";
  taskModal.style.display = "flex";
  modalInput.focus();
}

function closeModalFunc() {
  taskModal.style.display = "none";
}

modalCancelBtn.onclick = closeModalFunc;
closeModal.onclick = closeModalFunc;
window.onclick = e => { if (e.target === taskModal) closeModalFunc(); };

modalAddBtn.onclick = () => {
  const value = modalInput.value.trim();
  if (!value) return;

  if (addType === "task") {
    const tasks = loadTasks();
    tasks.push({ name: value, status: "Inprogress", priority: "Priority 1", start: "Click to set", end: "Click to set" });
    saveTasks(tasks);
    renderTasks(tasks);
  } else if (addType === "section") {
    const p = document.createElement("p");
    p.textContent = value;
    pageContainer.appendChild(p);
  }

  closeModalFunc();
};

// ------------------- Add buttons -------------------
const addSectionBtn = document.querySelector(".side-bar button");
addBtn.addEventListener("click", () => openModal("task"));
addSectionBtn.addEventListener("click", () => openModal("section"));

// ------------------- Sidebar filtering -------------------
const sidebar = document.querySelector(".side-bar .page");
sidebar.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() !== "p") return;

  const sectionName = e.target.textContent.trim().toLowerCase();
  const bars = document.querySelectorAll(".bar1"); // dynamically fetch

  let found = false;
  bars.forEach(bar => {
    const heading = bar.querySelector(".heading p");
    if (heading && heading.textContent.trim().toLowerCase() === sectionName) {
      bar.style.display = "grid";
      found = true;
    } else {
      bar.style.display = "none";
    }
  });

  if (!found) console.log("No tasks found for:", sectionName);
});

// ------------------- Initial render -------------------
renderTasks(loadTasks());
