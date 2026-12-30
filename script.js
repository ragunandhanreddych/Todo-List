document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input")
  const todoBtn = document.getElementById("to-do-btn")
  const todoList = document.getElementById("todo-list")

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach((task) => {
      const li = document.createElement("li");
      //li.textContent = task.text;
      li.classList.toggle("completed", task.completed);

      // li.addEventListener("click", (e) => {
      //   if(e.target.tagName==="BUTTON")
      //     return;
      //   task.completed = !task.completed;
      //   saveTasks();
      //   console.log(tasks);
      //   renderTasks();
      // });
      const taskName = document.createElement("span");
    taskName.textContent = task.text;

    li.appendChild(taskName);
    li.addEventListener("click", (e) =>
   {
    console.log("Task clicked");
    if (e.target.tagName === "BUTTON") return;
    const Input = document.createElement("input");
      Input.value = task.text;

      taskName.replaceWith(Input);
      Input.focus();
      
     Input.addEventListener("keydown", (e) => {
     if (e.key === "Enter") {
        task.text = Input.value;
        saveTasks();
        renderTasks();
    }
});
  //  const newText = todoInput.value.trim();
  //  if (!newText) return; // nothing typed

  //   task.text += " "+newText;
  //   todoInput.value = "";

  
});

      const deleteBtn = document.createElement("button");

      deleteBtn.textContent = "delete";
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // don't toggle the task too
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        renderTasks();
      });


      const completedBtn = document.createElement("button")
      completedBtn.textContent = task.completed ? "Undo" : "Complete";
      completedBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // don't toggle the task too
        // tasks = tasks.filter((t) => t.completed !== task.completed);
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
      });
      li.appendChild(deleteBtn);
      li.appendChild(completedBtn);
      todoList.appendChild(li);
    });
  }
  renderTasks();

  const btn = document.createElement("button");
  btn.textContent = "Clear completed";
  btn.id = "clear-btn";
  btn.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.completed);
    saveTasks();
    renderTasks();
  });
  todoList.parentElement.appendChild(btn);

  todoBtn.addEventListener("click", (e) => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return
    console.log(taskText);
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    }
    tasks.push(newTask);
    saveTasks();
    console.log(tasks);
    renderTasks();
    todoInput.value = "";
  })
  todoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") todoBtn.click();
  })

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
})