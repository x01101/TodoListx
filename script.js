'use strict';

const form = document.querySelector('form');
const input = document.getElementById('input-task');
const list = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    list.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        if (task.completed) {
            li.classList.add('checked');
        }

        li.innerHTML = `
            ${task.text}
            <span data-index="${index}">&times;</span>
        `;

        li.dataset.index = index;

        list.appendChild(li);
    });
}

function addTask(e) {
    e.preventDefault();

    const taskText = input.value.trim();

    if (!taskText) {
        alert('Please enter a task');
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    renderTasks();

    input.value = '';
}

function handleTask(e) {
    const index = e.target.dataset.index || e.target.parentElement.dataset.index;

    if (e.target.tagName === 'LI') {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    }

    if (e.target.tagName === 'SPAN') {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
}

form.addEventListener('submit', addTask);
list.addEventListener('click', handleTask);

renderTasks();