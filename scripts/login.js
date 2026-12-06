import {apiURL, token, user, salveLogin} from '/scripts/config.js';

class Login {
    constructor() {
        this.form = document.getElementById('login-form');
        this.username = document.getElementById('username-input');
        this.password = document.getElementById('password-input');
    }

    async fazerLogin () {
        try {
            const res = await fetch(apiURL + "/api/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                },
                body: JSON.stringify({
                    username: this.username.value,
                    password: this.password.value
                })
            });
            const data = await res.json();
            console.log(data);
            salveLogin(data);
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