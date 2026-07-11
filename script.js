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
    

    const span = document.createElement("span");
    span.textContent= task;

    //Create complete-task checkbox
    const checkbox =document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.addEventListener("change", function(){
        if (checkbox.checked){
             span.style.textDecoration = "line-through";
        }
        else {
            span.style.textDecoration = "none";
        }
    });



    //Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    //Delete task when clicked
    deleteBtn.addEventListener("click", function(){
        li.remove();
    });
    
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);


    todoList.appendChild(li);
    
    todoInput.value = "";



});