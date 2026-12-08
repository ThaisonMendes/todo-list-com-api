export function saveLogin(data) {
    localStorage.setItem("todo_list_token", data.token);
    localStorage.setItem("todo_list_user", JSON.stringify(data.user));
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

export function logout() {
    localStorage.removeItem("todo_list_token");
    localStorage.removeItem("todo_list_user");
}