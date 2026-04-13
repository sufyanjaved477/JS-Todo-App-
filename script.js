const addBtn = document.querySelector("#addBtn");
const input = document.querySelector("#input");
const todoList = document.querySelector("#todolist");


addBtn.addEventListener("click", function(e){
   e.preventDefault();
  const task = input.value
  if (task !== "") {
    addTodo();
    input.value = "";
  } else {
    alert("Plase Enter The value");
  }
});

function addTodo() {
  const li = document.createElement("li");
  li.textContent = input.value;
  const dBtn = document.createElement("button");

  dBtn.textContent = "Delete";
  dBtn.addEventListener("click", function () {
    li.remove();
  });

  todoList.appendChild(li);
  li.appendChild(dBtn);
}
