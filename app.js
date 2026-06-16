function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;

  const list = document.getElementById('taskList');
  const emptyMsg = document.getElementById('emptyMsg');

  const li = document.createElement('li');
  li.className = 'list-group-item';

  li.innerHTML = `
    <input type="checkbox" onchange="toggleDone(this)" />
    <span class="task-text" onclick="toggleDone(this.previousElementSibling)">${text}</span>
    <button class="btn btn-danger btn-sm" onclick="removeTask(this)">✕</button>
  `;

  list.appendChild(li);
  input.value = '';
  emptyMsg.style.display = 'none';
}

function toggleDone(checkbox) {
  const li = checkbox.closest('li');
  li.classList.toggle('done', checkbox.checked);
}

function removeTask(btn) {
  const li = btn.closest('li');
  li.remove();

  const list = document.getElementById('taskList');
  if (list.children.length === 0) {
    document.getElementById('emptyMsg').style.display = 'block';
  }
}

// Allow pressing Enter to add task
document.getElementById('taskInput').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addTask();
});
