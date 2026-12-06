import {apiURL} from '/scripts/config.js';

class RegistrarUsuario {
    constructor() {
        this.form = document.getElementById("signup-form");
        this.nome = document.getElementById('username-input');
        this.email = document.getElementById('email-input');
        this.senha = document.getElementById('password-input');
    }

    async register() {
        try {
            await fetch(apiURL + "/api/register/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8",
                },
                body: JSON.stringify({
                    username: this.nome.value,
                    email: this.email.value,
                    password: this.senha.value
                }),
            });
            console.log("Cadastrado com sucesso!");
        } catch (error) {
            throw new Error(error);
        }
    }

    enviarFormulario () {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            this.register();
        });
    }

    init() {
        this.enviarFormulario();
    }
}

const registrarUsuario = new RegistrarUsuario();
registrarUsuario.init();