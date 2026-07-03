document
.querySelector("#btnCriar")
.addEventListener("click", () => {

    const p = document.createElement("p");

    p.textContent = "Novo parágrafo criado.";

    document
    .querySelector("#container")
    .appendChild(p);

});

document
.querySelector("#btnRemover")
.addEventListener("click", () => {

    const container =
    document.querySelector("#container");

    if(container.lastElementChild){

        container.lastElementChild.remove();

    }

});