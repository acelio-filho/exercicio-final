document
.querySelector("#formulario")
.addEventListener("submit", (event) => {

    event.preventDefault();

    alert("Formulário enviado sem recarregar a página.");

});