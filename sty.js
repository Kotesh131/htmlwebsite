const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');


function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task');
    }

    const li = document.createElement('li');
    li.innerHTML = `
    <span>${taskText}</span>
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>
    `;

    taskList.appendChild(li);
    taskInput.value = '';

    const editBtn = li.querySelector('.edit-btn').addEventListener('click', function () {
        const newTaskText = prompt('Edit your task:', taskText);
        if (newTaskText !== null && newTaskText.trim() !== '') {
            li.querySelector('span').textContent = newTaskText.trim();
        }
    });

    const deleteBtn = li.querySelector('.delete-btn').addEventListener('click', function () {
        li.remove();
    });

}

addTaskButton.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        addTask();
    }
});
