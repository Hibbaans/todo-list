document.addEventListener('DOMContentLoaded', function () {

  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');


  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const taskText = input.value.trim();

    if (taskText !== '') {
      addTask(taskText);
      input.value = '';
    }
  });

  list.addEventListener('click', function (event) {
    const target = event.target;

    
    if (target.classList.contains('delete-btn')) {
    
      target.parentElement.remove();
    }
    
    else if (target.tagName === 'LI') {
    
      target.classList.toggle('completed');
    }
  });


  function addTask(text) {
    
    const listItem = document.createElement('li');


    listItem.textContent = text;


    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Hapus';
    deleteButton.className = 'delete-btn'; 

    listItem.appendChild(deleteButton);

    list.appendChild(listItem);
  }
});