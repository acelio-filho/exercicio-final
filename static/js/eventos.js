document
.querySelector("#nome")
.addEventListener("focus", () => {

    console.log("Entrou no campo.");

});

document
.querySelector("#nome")
.addEventListener("blur", () => {

    console.log("Saiu do campo.");

});

document
.querySelector("#nome")
.addEventListener("change", () => {

    console.log("Valor alterado.");

});

document
.querySelector("#teclado")
.addEventListener("keydown", (event) => {

    console.log("Tecla:", event.key);

});