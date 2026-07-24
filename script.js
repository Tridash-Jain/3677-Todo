const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

let todos = [];

function renderTodos() {
  list.innerHTML = ""; 
  for (let i = 0; i < todos.length; i++) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todos[i].completed || false;
    checkbox.onclick = function () {
      todos[i].completed = checkbox.checked;
      renderTodos();
    };

    const span = document.createElement("span");
    span.textContent = todos[i].text;
    if (todos[i].completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }


    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function () {
      const newText = prompt("Edit your task:", todos[i].text);
      if (newText) {
        todos[i].text = newText;
        renderTodos();
      }
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
      todos.splice(i, 1); 
      renderTodos();      
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  }
}

addBtn.onclick = function () {
  const text = input.value.trim();
  if (text !== "") {
    todos.push({ text: text, completed: false }); 
    input.value = "";  
    renderTodos();      
  } else {
    alert("Task cannot be empty!");
  }
};
