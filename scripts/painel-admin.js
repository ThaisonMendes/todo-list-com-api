import { logout, getToken, getUser, isLoggedIn } from '/scripts/auth.js'

const apiURL = "https://todo-api-0hhb.onrender.com";

// FORMULARIO
const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title-input");
const descriptionInput = document.getElementById("task-description-input");
const tasksContainer = document.getElementById("tasks-container");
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

        renderTasks(tasksDataArr)
    } catch (error) {
        throw new Error(error);
    }
}

async function addTask() {
    try {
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
            displayToast("Não foi possível adicionar a tarefa!", "error");
            throw new Error(`Erro HTTP: ${res.status}`);
        }

        displayToast("Tarefa adicionada com sucesso!", "success");
        addTaskModal.close();
        form.reset()
        getTasks();
    } catch (error) {
        displayToast("Não foi possível adicionar a tarefa!", "error");
        throw new Error(error);
    }
}

async function deleteTask(id) {
    try {
        const res = await fetch(apiURL + "/api/tasks/" + id, {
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
                description: newDescription,
                done: false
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

function modalUpdateTask(taskIDAtual, tituloAtual, descricaoAtual) {
    const modal = document.getElementById("update-task-modal");
    const btnClose = modal.querySelector(".btn-close-modal");

    const titleInput = modal.querySelector(".new-title-input");
    console.log(titleInput)
    const descriptionInput = modal.querySelector(".new-description-input");
    const updateTaskForm = document.getElementById("update-task-form");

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
        displayToast("Tarefa alterada com sucesso!", "success");
        modal.close();
    })

}

function renderTasks(tasks) {
    tasksContainer.textContent = "";
    let html = "";

    tasks.forEach((task) => {
        html += `<li class="task-card" data-id="${task.id}">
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
                <button type="button" class="task-card__btn--green" data-action="complete">
                    <i class="fa-solid fa-check"></i>
                    <span>Concluir</span>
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
            // mostra os inputs e esconde o texto
            const tituloAtual = card.querySelector(".task-card__title").textContent;
            const descricaoAtual = card.querySelector(".task-card__description").textContent;
            
            modalUpdateTask(id, tituloAtual, descricaoAtual);
        }
        
        // if (btn.dataset.action === "complete") completeTask(id);
    });
}

function displayToast(mensage, status) {
    const toast = document.getElementById("toast");
    const btnClose = document.getElementById("close-toast-btn");
    const toastIcon = toast.querySelector(".toast-icon");
    const toastText = toast.querySelector(".toast-mensage");

    if (status === "success") {
        toast.style.borderColor = "#10B981";
        toastIcon.style.color = "#10B981"
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    } else if (status === "error") {
        toast.style.borderColor = "red";
        toastIcon.style.color = "red"
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-xmark"></i>`;
    } else {
        return;
    }

    toastText.textContent = mensage;
    
    toast.classList.add("show");
    btnClose.addEventListener("click", () => {
        toast.classList.remove("show");
    });
    setTimeout(() => {
        toast.classList.remove("show");
    }, 5000);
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
}

document.addEventListener("DOMContentLoaded", () => {
    atualizarNavbar();
    // Impedi entrada de pessoas não logadas
    if (!isLoggedIn()) {
        location.assign("/index.html");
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
