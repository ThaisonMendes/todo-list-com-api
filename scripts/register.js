const apiURL = "https://todo-api-0hhb.onrender.com";

const registerForm = document.getElementById("register-form");
const registerBtn = document.getElementById("register-btn");
const usernameInput = document.getElementById('username-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');

function updateButtonText (msg) {
    registerBtn.textContent = msg;
}

function disableButton () {
    registerBtn.disabled = true;
    updateButtonText("Aguarde...");
}

function enableButtton () {
    registerBtn.disabled = false;
    updateButtonText("Cadastrar");
}

async function register() {
    try {
        disableButton();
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
            enableButtton();
            throw new Error(`Erro HTTP: ${res.status}`);
            return
        }

        console.log("Usuário cadastrado com sucesso!");

        updateButtonText("Redirecionando usuário...");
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
    init()
})
