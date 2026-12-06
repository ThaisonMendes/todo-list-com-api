import { apiURL } from '/scripts/config.js'
import { getToken, getUser, isLoggedIn } from '/scripts/auth.js'

const btnOpenModalAdd = document.getElementById('btn-open-modal-add'); // Botão de abrir modal de adicionar tarefas
const btnCloseModalAdd = document.getElementById('btn-close-modal-add'); // Botão de fechar modal de adicionar tarefas
const addTaskModal = document.getElementById("add-task-modal"); // Modal de adicionar tarefas
const loggoutBtn = document.getElementById("loggout-btn");

function refreshNavbar() {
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

class TodoList {
    constructor() {
        this.form = document.getElementById("task-form");
        this.titleInput = document.getElementById("task-title-input");
        this.descriptionInput = document.getElementById("task-description-input");
        this.tasksContainer = document.getElementById("tasks-container");
        this.tasks = [];
    }

    async getTasks() {
        const res = await fetch(apiURL + "/api/tasks/", {
            headers: "Bearer " + getToken()
        });
        const data = await res.json();
        this.tasks = JSON.parse(data);
    }

    async registerTask() {
        try {
            await fetch(apiURL + "/api/tasks/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: {
                    title: this.titleInput.value,
                    description: this.descriptionInput.value,
                    done: false
                }
            });
        } catch (error) {
            throw new Error(error);
        }
    }

    submitForm() {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            this.registerTask();
        });
    }

    init() {
        this.getTasks();
        this.submitForm();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Abrir e fechar modal
    btnOpenModalAdd.addEventListener("click", () => {addTaskModal.showModal()});
    btnCloseModalAdd.addEventListener("click", () => {addTaskModal.close()});
    refreshNavbar();
})