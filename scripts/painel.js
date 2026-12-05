import {apiURL} from '/scripts/config.js'

const addTaskModal = document.getElementById("add-task-modal");
document.getElementById('btn-open-modal-add').addEventListener("click", () => {addTaskModal.showModal()});
document.getElementById('btn-close-modal-add').addEventListener("click", () => {addTaskModal.close()});

class TodoList {
    constructor() {
        this.form = document.getElementById("task-form");
        this.titleInput = document.getElementById("task-title-input");
        this.descriptionInput = document.getElementById("task-description-input");
    }

    submitForm() {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault()
            alert("Funciona!")
        });
    }

    init() {
        this.submitForm();
    }
}

const todoList = new TodoList();
todoList.init();