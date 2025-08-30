function allowDrop(event) {
  event.preventDefault();
}
function drag(event) {
  event.dataTransfer.setData("text", event.target.id);
}
function drop(event, columnId) {
  event.preventDefault();
  var data = event.dataTransfer.getData("text");
  var task = document.getElementById(data);
  document.querySelector("#" + columnId + " .task-container").appendChild(task);
}
function addTask(columnId) {
  var input = document.getElementById('taskInput');
  var taskText = input.value.trim();
  if (!taskText) return;
  var task = document.createElement('div');
  task.className = 'task';
  task.id = 'task-' + Date.now();
  task.draggable = true;
  task.textContent = taskText;
  task.addEventListener('dragstart', drag);
  document.querySelector("#" + columnId + " .task-container").appendChild(task);
  input.value = '';
}