import {apiURL} from '/scripts/config.js';

const form = document.getElementById("signup-form");
const usernameInput = document.getElementById('username-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');

async function register() {
    try {
        await fetch(apiURL + "/api/register/", {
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
        console.log("Usuário cadastrado com sucesso!");
    } catch (error) {
        throw new Error(error);
    }
}

function submitForm () {
    form.addEventListener("submit", (e) => {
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
