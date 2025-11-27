const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
    <span>${taskText}</span>
    <button class="editButton">Edit</button>
    <button class="deleteButton">Delete</button>
    `; 

    taskList.appendChild(li);
    taskInput.value = '';

    const editBtn = li.querySelector('.editButton').addEventListener('click', function() {
        const newTaskText = prompt('Edit your task:', taskText);
        if (newTaskText !== null && newTaskText.trim() !== '') {
            li.querySelector('span').textContent = newTaskText.trim();
            
        }
    })

}