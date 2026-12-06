import {apiURL, token, user, salveLogin, loggout, isLoggedIn, getToken, getUser} from '/scripts/config.js'

const addTaskModal = document.getElementById("add-task-modal");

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
            headers: ""
        });
        const data = await res.json();
        this.tasks = JSON.parse(data);
        console.log(this.tasks);
    }

    async createTask() {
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
            this.createTask();
            console.log(this.tasks);
        });
    }

    init() {
        this.getTasks();
        this.submitForm();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Abrir e fechar modal
    document.getElementById('btn-open-modal-add').addEventListener("click", () => {addTaskModal.showModal()});
    document.getElementById('btn-close-modal-add').addEventListener("click", () => {addTaskModal.close()});

    const todoList = new TodoList();
    todoList.init();
})

