const texto = document.querySelector("#texto");
const titulo = document.querySelector("#titulo");

document
.querySelector("#btnTexto")
.addEventListener("click", () => {

    texto.textContent = "Texto alterado usando textContent.";

    titulo.innerHTML = "<em>Título alterado com innerHTML</em>";

});