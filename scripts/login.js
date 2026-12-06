import {apiURL} from '/scripts/config.js';
import {guardarLogin} from '/scripts/auth.js';

class Login {
    constructor() {
        this.form = document.getElementById('login-form');
        this.nome = document.getElementById('username-input');
        this.senha = document.getElementById('password-input');
    }

    async fazerLogin () {
        try {
            const res = await fetch(apiURL + "/api/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: JSON.stringify({
                    username: this.nome.value,
                    password: this.senha.value
                })
            });
            const dados = await res.json();
            console.log(dados);
            guardarLogin(dados);
        } catch (error) {
            throw new Error(error);
        }
    }

    enviarFormulario() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault()
            this.fazerLogin();
        })
    }

    init() {
        this.enviarFormulario();
    }
}

const login = new Login();
login.init();