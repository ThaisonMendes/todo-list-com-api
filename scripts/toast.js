export function displayToast(mensage, status) {
    const toast = document.getElementById("toast");
    const btnClose = toast.querySelector(".close-toast-btn");
    const toastIcon = toast.querySelector(".toast-icon");
    const toastText = toast.querySelector(".toast-mensage");

    if (status === "success") {
        toast.style.borderColor = "#10B981";
        toastIcon.style.color = "#10B981"
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
    } else if (status === "error") {
        toast.style.borderColor = "red";
        toastIcon.style.color = "red";
        toastIcon.innerHTML = `<i class="fa-solid fa-circle-xmark"></i>`;
    } else {
        return;
    }

    toastText.textContent = mensage;
    
    toast.classList.add("show");
    btnClose.addEventListener("click", () => {
        toast.classList.remove("show");
    });
    setTimeout(() => {
        toast.classList.remove("show");
    }, 5000);
}