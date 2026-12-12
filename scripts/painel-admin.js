import { apiURL } from '/scripts/config.js'
import { logout, getToken, getUser, isLoggedIn } from '/scripts/auth.js'
import { displayToast } from '/scripts/toast.js'
import { updateButtonText , disableButton , enableButton } from '/scripts/form-functions.js';

// FORMULARIO
const form = document.getElementById("task-form");
const addTaskBtn = document.getElementById("addTaskBtn");
const titleInput = document.getElementById("task-title-input");
const descriptionInput = document.getElementById("task-description-input");
const tasksContainer = document.getElementById("tasks-container");
const filterForm = document.getElementById("filterForm");
const filterSelect = document.getElementById("filter");
let tasksDataArr = [];

// MODAL
const addTaskModal = document.getElementById("add-task-modal"); // Modal de adicionar tarefas

// NAVBAR
const logoutBtn = document.getElementById("logout-btn");

function atualizarNavbar() {
    logoutBtn.hidden = !isLoggedIn();
    document.getElementById('btn-open-modal-add').hidden = !isLoggedIn();

    if (isLoggedIn()) {
        const userData = getUser();
        document.getElementById("user-profile-name").textContent = userData.username;
        document.getElementById("user-profile-photo").textContent = userData.username[0];
        document.querySelector(".user-profile").classList.add('user-profile--open');
    } else {
        document.querySelector(".user-profile").classList.remove('user-profile--open');
    }
}

const filtrarTarefas  = (array, option) => {
  const filtrados = array.filter((task) => {
    if (option === "concluidas") {
        return task.done === true
    }
    if (option === "pendentes") {
        return task.done === false
    }
  });
  console.log(filtrados);
  return filtrados;
}

async function getTasks() {
    try {
        const res = await fetch(apiURL + "/api/tasks/", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`,
                "Content-Type": "application/json"
            }
        });

        if (!res.ok) {
            throw new Error(`Erro HTTP: ${res.status}`);
        }
        
        tasksDataArr = await res.json();
        
        renderTasks(filtrarTarefas(tasksDataArr, filterSelect.value))
    } catch (error) {
        throw new Error(error);
    }
}

async function addTask() {
    try {
        disableButton(addTaskBtn, "Aguarde...");
        const res = await fetch(apiURL + "/api/tasks/", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ` + getToken(),
                "Content-Type": "application/json; charset=UTF-8"
            },
            body: JSON.stringify({
                title: titleInput.value,
                description: descriptionInput.value,
                done: false
            })
        });

        if (!res.ok) {
            enableButton(addTaskBtn, "Adicionar");
            displayToast("Não foi possível adicionar a tarefa!", "error");
            throw new Error(`Erro HTTP: ${res.status}`);
        }

        displayToast("Tarefa adicionada com sucesso!", "success");

        enableButton(addTaskBtn, "Adicionar");
        form.reset()
        addTaskModal.close();
        
        getTasks();
    } catch (error) {
        enableButton(addTaskBtn, "Adicionar");
        displayToast("Não foi possível adicionar a tarefa!", "error");
        throw new Error(error);
    }
}

async function deleteTask(taskID) {
    try {
        const res = await fetch(apiURL + "/api/tasks/" + taskID, {
            method: "DELETE",
            headers: {
                "Authorization": "Bearer " + getToken(),
                "Content-Type": "application/json; charset=UTF-8"
            }
        })

        if (!res.ok) {
            displayToast("Não foi possível deletar.", "error");
            throw new Error("Erro HTTP: " + res.status);
        }

        displayToast("Tarefa deletada com sucesso!", "success");
    } catch (error) {
        displayToast("Não foi possível deletar a tarefa!", "error");
        throw new Error(error);
    }
}

async function editTask(taskID, newTitle, newDescription) {

    try {
        const res = await fetch(apiURL + "/api/tasks/" + taskID, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ` + getToken(),
                "Content-Type": "application/json; charset=UTF-8"
            },
            body: JSON.stringify({
                title: newTitle,
                description: newDescription
            })
        });

        if (!res.ok) {
            displayToast("Não foi possível atualizar a tarefa!", "error");
            throw new Error(`Erro HTTP: ${res.status}`);
        }

        displayToast("Tarefa atualiza com sucesso!", "success");
        getTasks();
    } catch (error) {
        displayToast("Não foi possível atualizar a tarefa!", "error");
        throw new Error(error);
    }
}

function modalEditTask(taskIDAtual, tituloAtual, descricaoAtual) {
    const modal = document.getElementById("update-task-modal");
    const btnClose = modal.querySelector(".btn-close-modal");

    const updateTaskForm = document.getElementById("update-task-form");
    const titleInput = modal.querySelector(".new-title-input");
    const descriptionInput = modal.querySelector(".new-description-input");

    titleInput.value = tituloAtual;
    descriptionInput.value = descricaoAtual;
  
    modal.showModal();

    btnClose.addEventListener("click", () => {
        modal.close();
    });

    updateTaskForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        await editTask(taskIDAtual, titleInput.value, descriptionInput.value);
        getTasks();
        modal.close();
    })

}

async function completeTask(taskID, newStatus) {
    try {
        const res = await fetch(apiURL + "/api/tasks/" + taskID, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ` + getToken(),
                "Content-Type": "application/json; charset=UTF-8"
            },
            body: JSON.stringify({
                done: newStatus
            })
        });

        if (!res.ok) {
            displayToast("Não foi possível atualizar o status da tarefa!", "error");
            throw new Error(`Erro HTTP: ${res.status}`);
        }
        
    } catch (error) {
        displayToast("Não foi possível atualizar o status da tarefa!", "error");
        throw new Error(error);
    }
}

function renderTasks(tasks) {
    tasksContainer.textContent = "";
    let html = "";

    tasks.forEach((task) => {
        html += `<li class="task-card ${task.done ? "task-card--checked": ""}" data-id="${task.id}">
            <h2 class="task-card__title">${task.title}</h2>
            <p class="task-card__description">${task.description}</p>
            <div class="task-card__btn-area">
                <button type="button" class="task-card__btn--blue" data-action="edit">
                    <i class="fa-solid fa-pen-to-square"></i>
                    <span>Editar</span>
                </button>
                <button type="button" class="task-card__btn--red" data-action="delete">
                    <i class="fa-solid fa-trash-can"></i>
                    <span>Deletar</span>
                </button>
                <button type="button" class="task-card__btn--green btn-check ${task.done ? "hidden": ""}" data-action="complete">
                    <i class="fa-solid fa-check"></i>
                    <span>Concluir</span>
                </button>
                <button type="button" class="task-card__btn--red btn-unchecked ${task.done ? "": "hidden"}" data-action="complete">
                    <i class="fa-solid fa-x"></i>
                    <span>Desmarcar</span>
                </button>
            </div>
        </li>`
    });
    tasksContainer.innerHTML = html;
}

function taskActions () {
    tasksContainer.addEventListener("click", async (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;

        const card = btn.closest(".task-card");
        const id = btn.closest(".task-card").dataset.id;

        if (btn.dataset.action === "delete") {
            await deleteTask(id);
            getTasks();
        }

        if (btn.dataset.action === "edit") {

            const tituloAtual = card.querySelector(".task-card__title").textContent;
            const descricaoAtual = card.querySelector(".task-card__description").textContent;
            
            modalEditTask(id, tituloAtual, descricaoAtual);
        }

        if (btn.dataset.action === "complete") {
            const buttons = card.querySelectorAll('[data-action="complete"]')

            if (btn.classList.contains("btn-check")) {
                await completeTask(id, true);
                buttons[1].classList.remove("hidden");
                buttons[0].classList.add("hidden");
            }

            if (btn.classList.contains("btn-unchecked")) {
                await completeTask(id, false);
                buttons[0].classList.remove("hidden");
                buttons[1].classList.add("hidden");
            }
            getTasks();
        }
    
    });
}

function sendTask () {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        addTask();
    });
}

async function init () {
    if (isLoggedIn()) {
        try {
            await getTasks();
            taskActions();
            sendTask()
        } catch (error) {
            throw new Error(error);
        }
    }
    filterForm.addEventListener("change", () => {
    
        let filtrados = filtrarTarefas(tasksDataArr, filterSelect.value);
        tasksContainer.textContent = "";
        renderTasks(filtrados);
    
    });
}

document.addEventListener("DOMContentLoaded", () => {
    atualizarNavbar();
    // Impedi entrada de pessoas não logadas
    if (!isLoggedIn()) {
        location.assign("/index.html");
        return;
    }

    // Abrir e fechar modal
    document.getElementById('btn-open-modal-add').addEventListener("click", () => { addTaskModal.showModal() });
    document.getElementById('btn-close-modal-add').addEventListener("click", () => { addTaskModal.close() });

    // Desloga usuário
    logoutBtn.addEventListener("click", () => {
        logout();
        location.assign("/index.html");
    })

    // Inicializa funções de tarefa.
    init();
});
