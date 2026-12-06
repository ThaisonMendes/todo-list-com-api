let token = "";

let user = null

export function getToken() {
    return localStorage.getItem("blue_note_token") || "";
}

export function getUser() {
    const user = localStorage.getItem("blue_note_user");
    return user ? JSON.parse(user) : null;
}

export function isLoggedIn() {
    return Boolean(getToken());
}