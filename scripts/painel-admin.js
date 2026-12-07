import { apiURL } from '/scripts/config.js'
import { getToken, getUser, isLoggedIn } from '/scripts/auth.js'

/* FORMULÁRIO */
const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title-input");
const descriptionInput = document.getElementById("task-description-input");
const tasksContainer = document.getElementById("tasks-container");
let tasksDataArr = [];

/* MODAL */
const btnOpenModalAdd = document.getElementById('btn-open-modal-add'); // Botão de abrir modal de adicionar tarefas
const btnCloseModalAdd = document.getElementById('btn-close-modal-add'); // Botão de fechar modal de adicionar tarefas
const addTaskModal = document.getElementById("add-task-modal"); // Modal de adicionar tarefas

function refreshNavbar() {
    const loggoutBtn = document.getElementById("loggout-btn");

    loggoutBtn.hidden = !isLoggedIn();
    btnOpenModalAdd.hidden = !isLoggedIn();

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
        
        const data = await res.json();
        tasksDataArr = data.value
    } catch (error) {
        throw new Error(error);
    }
}

async function registerTask() {
    try {
        await fetch(apiURL + "/api/tasks/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            },
            body: {
                title: titleInput.value,
                description: descriptionInput.value,
                done: false
            }
        });
    } catch (error) {
        throw new Error(error);
    }
}

function submitRegister() {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        registerTask();
    });
}

function init() {
    document.addEventListener("DOMContentLoaded", () => {
        btnOpenModalAdd.addEventListener("click", () => { addTaskModal.showModal() });
        btnCloseModalAdd.addEventListener("click", () => { addTaskModal.close() });
        refreshNavbar();
        
        console.log(tasksDataArr)
        submitRegister();
    });
}

init()