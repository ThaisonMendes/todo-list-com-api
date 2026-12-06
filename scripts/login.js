import {apiURL} from '/scripts/config.js';

class Login {
    constructor() {
        this.form = document.getElementById('login-form');
        this.usernameInput = document.getElementById('username-input');
        this.passwordInput = document.getElementById('password-input');
        this.token = "";
        this.userData = null;
    }

    // Guardar o login
    saveLogin(data) {
        this.token = data.token;
        this.userData = data.user;

        localStorage.setItem("blue_note_token", this.token);
        localStorage.setItem("blue_note_usuario", JSON.stringify(this.userData));
    };

    async login () {
        try {
            const res = await fetch(apiURL + "/api/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: JSON.stringify({
                    username: this.usernameInput.value,
                    password: this.passwordInput.value
                })
            });
            const dados = await res.json();
            this.saveLogin(dados);
        } catch (error) {
            throw new Error(error);
        }
    }

    submitForm() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault()
            this.fazerLogin();
        })
    }

    init() {
        this.submitForm();
    }
}

const login = new Login();
login.init();