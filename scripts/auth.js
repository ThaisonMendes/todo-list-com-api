export let token = "";

export let usuario = null;

// Guardar o login
export function guardarLogin(data) {
    token = data.token;
    usuario = data.user;

    localStorage.setItem("blue_note_token", token);
    localStorage.setItem("blue_note_usuario", JSON.stringify(usuario));
};