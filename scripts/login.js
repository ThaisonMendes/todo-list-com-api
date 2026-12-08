import { saveLogin } from '/scripts/auth.js'

const apiURL = "https://todo-api-0hhb.onrender.com";

const loginForm = document.getElementById('login-form');
const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');

function updateButtonText (msg) {
    loginBtn.textContent = msg;
}

function disableButton () {
    loginBtn.disabled = true;
    updateButtonText("Aguarde...");
}

function enableButtton () {
    loginBtn.disabled = false;
    updateButtonText("Entrar");
}

async function login () {
    try {
        disableButton();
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
            enableButtton();
            return;
        }
        
        const data = await res.json();
        console.log(data);

        saveLogin(data);

        updateButtonText("Redirecionando usuário...");

        // Redireciona usuário para o painel de admin
        setTimeout(() => {
            location.assign("/pages/painel-admin.html");
        }, 2000);

    } catch (error) {
        throw new Error(error);
    }
}

function submitForm() {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault()
        login();
    })
}

function init() {
    submitForm();
}

document.addEventListener("DOMContentLoaded", () => {
    init()
});