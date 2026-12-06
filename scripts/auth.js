let token = "";
let userData = null

export function saveLogin(data) {
    token = data.token;
    userData = data.user;

    localStorage.setItem("todo_list_token", token);
    localStorage.setItem("todo_list_user", userData);
}

export function getToken() {
    return localStorage.getItem("todo_list_token") || "";
}

export function getUser() {
    const user = localStorage.getItem("todo_list_user");
    return user ? JSON.parse(user) : null;
}

export function isLoggedIn() {
    return Boolean(getToken());
}