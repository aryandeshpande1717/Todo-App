const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click",function(){
    const task= todoInput.value;
    if(task ===""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = task;

    todoList.appendChild(li);

    todoInput.value = "";



});