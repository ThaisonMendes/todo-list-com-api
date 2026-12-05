import {apiURL} from '/scripts/config.js';

let token = ""

class Login {
    constructor() {
        this.form = document.getElementById('login-form');
        this.username = document.getElementById('username-input');
        this.password = document.getElementById('password-input');
    }

    async login () {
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
            const data = res.json();
            console.log(data);
            token = data.token;
        } catch (error) {
            throw new Error(error);
        }
    }

    submitForm() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault()
            this.login();
        })
    }

    init() {
        this.submitForm();
    }
}

const login = new Login();
login.init();