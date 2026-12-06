import {apiURL} from '/scripts/config.js';

class RegisterUser {
    constructor() {
        this.form = document.getElementById("signup-form");
        this.usernameInput = document.getElementById('username-input');
        this.emailInput = document.getElementById('email-input');
        this.passwordInput = document.getElementById('password-input');
    }

    async register() {
        try {
            await fetch(apiURL + "/api/register/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8",
                },
                body: JSON.stringify({
                    username: this.usernameInput.value,
                    email: this.emailInput.value,
                    password: this.passwordInput.value
                }),
            });
            console.log("Cadastrado com sucesso!");
        } catch (error) {
            throw new Error(error);
        }
    }

    submitForm () {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            this.register();
        });
    }

    init() {
        this.submitForm();
    }
}

const registerUser= new RegisterUser();
registerUser.init();