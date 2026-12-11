import { apiURL } from '/scripts/config.js'
import { updateButtonText , disableButton , enableButton } from '/scripts/form-functions.js';

const registerForm = document.getElementById("register-form");
const registerBtn = document.getElementById("register-btn");
const usernameInput = document.getElementById('username-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');

function togglePass() {
    let icone = registerForm.querySelector(".eye-icon");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        icone.className = `eye-icon fa-regular fa-eye`;
    } else {
        passwordInput.type =  "password";
        icone.className = `eye-icon fa-regular fa-eye-slash`;
    }
}

async function register() {
    try {
        disableButton(registerBtn, "Aguarde...");
        const res = await fetch(apiURL + "/api/register/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=UTF-8",
            },
            body: JSON.stringify({
                username: usernameInput.value,
                email: emailInput.value,
                password: passwordInput.value
            }),
        });

        if (!res.ok) {
            enableButton(registerBtn, "Cadastrar");
            throw new Error(`Erro HTTP: ${res.status}`);
        }

        updateButtonText(registerBtn, "Indo para login...");
        setTimeout(() => {
            location.assign("/index.html"); // Redireciona pro Formulário de Login
        }, 3000);
        
    } catch (error) {
        throw new Error(error);
    }
}

function submitForm () {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        register();
    });
}

function init() {
    submitForm();
}

document.addEventListener("DOMContentLoaded", () => {
    registerForm.querySelector('.togglePassBtn').addEventListener("click", () => { togglePass() });
    init()
})
