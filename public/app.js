


const idTodo = document.getElementById("todo");
async function afficheTaches(){
    const response = await fetch('/api/tasks');
    const tasks = await response.json();
    idTodo.innerHTML = "";
    tasks.forEach(element => {
       const tasks_row = document.createElement("div");
        tasks_row.className= "task-row";
        idTodo.appendChild(tasks_row);
    
        const tasks_check = document.createElement("label");
        tasks_check.className="task-check";
        tasks_row.appendChild(tasks_check);

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox";
        checkbox.checked = element.done;
        tasks_check.appendChild(checkbox);

        const tasks_title = document.createElement("span");
        tasks_title.className="task-title";
        tasks_title.textContent = element.title;
        tasks_check.appendChild(tasks_title)
    });
}
afficheTaches();