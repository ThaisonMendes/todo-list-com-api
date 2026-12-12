import { apiURL } from './config.js'
import { updateButtonText , disableButton , enableButton } from './form-functions.js';

const registerForm = document.getElementById("register-form");
const registerBtn = document.getElementById("register-btn");
const usernameInput = document.getElementById('username-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const errorElements = document.querySelectorAll(".error-message");

const emailRegex = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function displayError(el, msg) {
    el.textContent = msg;
}

function clearError(el) {
    el.textContent = "";
}

// ---------- VALIDAÇÕES DE FORMULÁRIO ----------
function isNameValid() {
    if (!usernameInput.value.trim()) {
        displayError(errorElements[0], "Campo vazio");
        return false;
    }

    clearError(errorElements[0]);
    return true;
}

function isEmailValid() {
    const emailValue = emailInput.value.trim();

    if (!emailValue) {
        displayError(errorElements[1], "Campo vazio");
        return false;
    }

    if (!emailRegex.test(emailValue)) {
        displayError(errorElements[1], 'Por favor, insira um e-mail válido!');
        return false;
    }

    clearError(errorElements[1]);
    return true;
}

function isPassValid() {
    if (passwordInput.value.trim().length < 6) {
        displayError(errorElements[2], "A senha deve ter pelo menos 6 caracteres");
        return false;
    }

    clearError(errorElements[2]);
    return true;
}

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
            throw new Error(`Erro HTTP: ${res.status}`);
        }
        
        clearError(errorElements[3]);
        updateButtonText(registerBtn, "Indo para login...");
        setTimeout(() => {
            location.assign("./index.html"); // Redireciona pro Formulário de Login
        }, 3000);
        
    } catch (error) {
        displayError(errorElements[3], "Não foi possivel criar conta, confira os dados.");
        enableButton(registerBtn, "Cadastrar");
        throw new Error(error);
    }
}

function submitForm () {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameOk = isNameValid();
        const emailOk = isEmailValid();
        const passOk = isPassValid();

        if (!(nameOk && emailOk && passOk)) {
            displayError(errorElements[3], "Preencha todos os campos corretamente!");
            return;
        }

        register();
    });
}

function init() {
    registerForm.addEventListener('input', (e) => {
        const el = e.target;

        // só valida visualmente o campo que o usuário está digitando
        if (el === usernameInput) isNameValid();
        if (el === emailInput) isEmailValid();
        if (el === passwordInput) isPassValid();

    });

    registerForm.querySelector('.togglePassBtn').addEventListener("click", () => { togglePass() });
    submitForm();
}

document.addEventListener("DOMContentLoaded", () => {
    init()
})
