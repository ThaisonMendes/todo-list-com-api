import {apiURL} from '/scripts/config.js';

class Signup {
    constructor() {
        this.form = document.getElementById("signup-form");
        this.username = document.getElementById('username-input');
        this.email = document.getElementById('email-input');
        this.password = document.getElementById('password-input');
    }

    async register() {
        try {
            await fetch(apiURL + "/api/register/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8",
                },
                body: JSON.stringify({
                    username: this.username.value,
                    email: this.email.value,
                    password: this.password.value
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

const signup = new Signup();
signup.init();