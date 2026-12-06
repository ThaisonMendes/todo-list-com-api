import {apiURL} from '/scripts/config.js';
import { saveLogin } from '/scripts/auth.js'

const form = document.getElementById('login-form');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');

async function login () {
    try {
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
        const data = await res.json();
        saveLogin(data);
    } catch (error) {
        throw new Error(error);
    }
}

function submitForm() {
    form.addEventListener('submit', (e) => {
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