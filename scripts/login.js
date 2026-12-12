import { apiURL } from '/scripts/config.js'
import { saveLogin } from '/scripts/auth.js'
import { updateButtonText , disableButton , enableButton } from '/scripts/form-functions.js';

const loginForm = document.getElementById('login-form');
const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');
const errorElements = document.querySelectorAll(".error-message");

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

function isPassValid() {
    if (passwordInput.value.trim().length < 6) {
        displayError(errorElements[1], "A senha deve ter pelo menos 6 caracteres");
        return false;
    }

    clearError(errorElements[1]);
    return true;
}

function togglePass() {
    let icone = loginForm.querySelector(".eye-icon");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        icone.className = `eye-icon fa-regular fa-eye`;
    } else {
        passwordInput.type =  "password";
        icone.className = `eye-icon fa-regular fa-eye-slash`;
    }
}

async function login () {
    try {
        disableButton(loginBtn, "Aguarde...");
        const res = await fetch(apiURL + "/api/login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            },
            body: JSON.stringify({
                username: usernameInput.value,
                password: passwordInput.value
            })
        });

        if (!res.ok) {
            throw new Error(`Erro HTTP: ${res.status}`);
        }
        
        const data = await res.json();

        saveLogin(data);

        clearError(errorElements[2]);
        updateButtonText(loginBtn, "Entrando...");

        // Redireciona usuário para o painel de admin
        setTimeout(() => {
            location.assign("/pages/painel-admin.html");
        }, 2000);

    } catch (error) {
        displayError(errorElements[2], "Usuario ou senha inválida");
        enableButton(loginBtn, "Entrar");
        throw new Error(error);
    }
}

function submitForm () {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameOk = isNameValid();
        const passOk = isPassValid();

        if (!(nameOk && passOk)) {
            displayError(errorElements[2], "Preencha todos os campos corretamente!");
            return;
        }

        login();
    });
}

function init() {
    loginForm.addEventListener('input', (e) => {
        const el = e.target;

        // só valida visualmente o campo que o usuário está digitando
        if (el === usernameInput) isNameValid();
        if (el === passwordInput) isPassValid();

    });

    loginForm.querySelector('.togglePassBtn').addEventListener("click", () => { togglePass() });
    submitForm();
}

document.addEventListener("DOMContentLoaded", () => {
    init()
});