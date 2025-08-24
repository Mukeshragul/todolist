function loadTasks() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}
function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const taskTitle = document.getElementById('taskTitle');
const taskDesc = document.getElementById('taskDesc');
const taskCategory = document.getElementById('taskCategory');
let tasks = loadTasks();
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');
    const header = document.createElement('div');
    header.className = 'task-header';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.completed;
    check.onchange = () => toggleComplete(idx);
    const title = document.createElement('span');
    title.textContent = task.title;
    if (task.completed) title.style.textDecoration = 'line-through';
    const category = document.createElement('span');
    category.className = 'category-tag';
    category.textContent = task.category || '';
    header.appendChild(check);
    header.appendChild(title);
    header.appendChild(category);
    li.appendChild(header);
    if (task.desc) {
      const desc = document.createElement('div');
      desc.textContent = task.desc;
      desc.style.marginTop = '6px';
      li.appendChild(desc);
    }
    const actions = document.createElement('div');
    actions.className = 'task-actions';
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => editTask(idx);
    actions.appendChild(editBtn);
    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => deleteTask(idx);
    actions.appendChild(delBtn);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}
taskForm.onsubmit = function(e) {
  e.preventDefault();
  const newTask = {
    title: taskTitle.value.trim(),
    desc: taskDesc.value.trim(),
    category: taskCategory.value,
    completed: false
  };
  if (!newTask.title) return alert('Task title required!');
  tasks.push(newTask);
  saveTasks(tasks);
  renderTasks();
  taskForm.reset();
};
function toggleComplete(idx) {
  tasks[idx].completed = !tasks[idx].completed;
  saveTasks(tasks);
  renderTasks();
}
function deleteTask(idx) {
  if (confirm('Delete this task?')) {
    tasks.splice(idx, 1);
    saveTasks(tasks);
    renderTasks();
  }
}
function editTask(idx) {
  const task = tasks[idx];
  const newTitle = prompt('Edit Title:', task.title);
  if (!newTitle) return;
  const newDesc = prompt('Edit Description (optional):', task.desc);
  const newCategory = prompt('Edit Category (Work/Study/Personal):', task.category);
  task.title = newTitle.trim();
  task.desc = newDesc ? newDesc.trim() : '';
  task.category = ['Work','Study','Personal'].includes(newCategory) ? newCategory : task.category;
  saveTasks(tasks);
  renderTasks();
}
renderTasks();