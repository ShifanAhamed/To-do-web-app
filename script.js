function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dateTimeInput = document.getElementById("dateTimeInput");

  const taskText = taskInput.value.trim();
  const dateTimeValue = dateTimeInput.value;

  if (!taskText || !dateTimeValue) {
    alert("Please enter task and date & time");
    return;
  }

  const li = document.createElement("li");

  const left = document.createElement("div");
  left.className = "task-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = taskText;

  const time = document.createElement("small");
  time.className = "task-time";
  time.textContent = new Date(dateTimeValue).toLocaleString();

  checkbox.onchange = () => {
    li.classList.toggle("completed");
  };

  left.appendChild(checkbox);
  left.appendChild(text);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(left);
  li.appendChild(time);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
  dateTimeInput.value = "";
}
