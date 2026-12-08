const idTodo = document.getElementById("todo");
const idNew_Task = document.getElementById("new_task");
const idModalOverlay = document.getElementById("modal-overlay");
const idCloseModal = document.getElementById("close-modal");
const idNewTaskInput = document.getElementById("new-task-input");
const idSaveTask = document.getElementById("save-task");
let userId = localStorage.getItem('tasksfy_user_id');



if(!userId){
    userId = crypto.randomUUID();
    localStorage.setItem('tasksfy_user_id',userId);
}





async function afficheTaches(){
    const response = await fetch('/api/tasks',{headers: {'x-user-id': userId}});
    const tasks = await response.json();
    idTodo.innerHTML = "";
    tasks.forEach(element => {
        const tasks_row = document.createElement("div");
        tasks_row.className= "task-row";
        idTodo.appendChild(tasks_row);

        const tasks_check = document.createElement("label");
        tasks_check.className="task-check";
        tasks_row.appendChild(tasks_check);

        const task_button_delete = document.createElement("button");
        task_button_delete.type="button";
        task_button_delete.className="btn-primary";
        task_button_delete.textContent="x";
        tasks_row.appendChild(task_button_delete);
        task_button_delete.addEventListener('click', async () => {
            await fetch(`/api/tasks/${element.id}`, {
            method: 'DELETE',
            headers :{ 'x-user-id' : userId}
            }
        );
    afficheTaches();
    });





        
        const checkbox = document.createElement("input")
        checkbox.type = "checkbox";
        checkbox.id = element.id;
        checkbox.checked = element.done;
        tasks_check.appendChild(checkbox);

        checkbox.addEventListener('change', async () => {
            await fetch(`/api/tasks/${element.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json',
                        'x-user-id': userId
             },
            body: JSON.stringify({ done: checkbox.checked })
        });
    });
        const tasks_title = document.createElement("span");
        tasks_title.className="task-title";
        tasks_title.textContent = element.title;
        tasks_check.appendChild(tasks_title)
    });
}

idNew_Task.addEventListener('click', ()=>{idModalOverlay.classList.remove('hidden'); idNewTaskInput.focus();});   

function fermerModale(){
    idModalOverlay.classList.add('hidden');
    idNewTaskInput.value = "";
}
idCloseModal.addEventListener('click', fermerModale);
idModalOverlay.addEventListener('click', (event) => {if(event.target === idModalOverlay)fermerModale();});


async function ajouterTache(){
    const title = idNewTaskInput.value.trim();
    if(!title)return;
    const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-user-id': userId
        },
    body: JSON.stringify({ title: title })
});
     fermerModale();
     afficheTaches();

}
idSaveTask.addEventListener('click',ajouterTache);
idNewTaskInput.addEventListener('keydown', (event => {if(event.key === 'Enter')ajouterTache();}));



afficheTaches();