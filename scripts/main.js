const btnOpenModalAdd = document.getElementById('btn-open-modal-add');
const btnCloseModalAdd = document.getElementById('btn-close-modal-add');
const modalTaskAdd = document.getElementById('modal-task-add');

btnOpenModalAdd.addEventListener("click", () => modalTaskAdd.showModal());
btnCloseModalAdd.addEventListener("click", () => modalTaskAdd.close());

