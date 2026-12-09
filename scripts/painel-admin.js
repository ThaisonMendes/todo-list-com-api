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

function refreshNavbar() {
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

async function renderTasks(tasks) {
    tasksContainer.textContent = "";

    tasks.forEach((task) => {
        tasksContainer.innerHTML += `<li class="task-card">
            <h2 class="task-card__title">${task.title}</h2>
            <p class="task-card__description">${task.description}</p>
            <div class="task-card__btn-area">
                <button type="button" class="task-card__btn--blue" onclick="editTask(${task.id})">
                    <i class="fa-solid fa-pen-to-square"></i>
                    <span>Editar</span>
                </button>
                <button type="button" class="task-card__btn--red" onclick="deleteTask(${task.id})">
                    <i class="fa-solid fa-trash-can"></i>
                    <span>Deletar</span>
                </button>
                <button type="button" class="task-card__btn--green" onclick="completeTask(${task.id})">
                    <i class="fa-solid fa-check"></i>
                    <span>Concluir</span>
                </button>
            </div>
        </li>`
    });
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
                done: true
            })
        });

        if (!res.ok) {
            throw new Error(`Erro HTTP: ${res.status}`);
        }

        displayToast("Tarefa adicionada com sucesso!", "success");
        getTasks();
    } catch (error) {
        displayToast("Não foi possível adicionar a tarefa!", "error");
        throw new Error(error);
    }
}

// async function deleteTask() {
//     try {

//     } catch (error) {

//     }
// }

function displayToast(mensage, status) {
    const toast = document.getElementById("toast");
    const btnClose = document.getElementById("close-toast-btn");
    const toastIcon = document.querySelector(".toast-icon");
    const toastText = document.querySelector(".toast-mensage");
    const toastArea = document.querySelector(".toast-area");

    if (status === "success") {
        toast.style.borderColor = "green";
        toastArea.style.color = "green";
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    } else if (status === "error") {
        toast.style.borderColor = "red";
        toastArea.style.color = "red";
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

function submitRegister() {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        addTask();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    refreshNavbar();

    document.getElementById('btn-open-modal-add').addEventListener("click", () => { addTaskModal.showModal() });
    document.getElementById('btn-close-modal-add').addEventListener("click", () => { addTaskModal.close() });
    
    logoutBtn.addEventListener("click", () => {
        logout();
        location.assign("/index.html");
    })

    getTasks();
    submitRegister();
});
