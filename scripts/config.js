export const apiURL = "https://todo-api-0hhb.onrender.com";

export let token = "";

export let user = null;

// Guardar o login
export function salveLogin(data) {
    token = data.token;
    user = data.user;

    localStorage.setItem("blue_note_token", token);
    localStorage.setItem("blue_note_user", JSON.stringify(user));
};