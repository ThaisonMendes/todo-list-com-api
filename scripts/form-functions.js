export function updateButtonText (button, msg) {
    button.textContent = msg;
}

export function disableButton (button, msg) {
    button.disabled = true;
    button.textContent = msg;
}

export function enableButton (button, msg) {
    button.disabled = false;
    button.textContent = msg;
}