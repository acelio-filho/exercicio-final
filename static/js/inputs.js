document
.querySelector("#btnNome")
.addEventListener("click", () => {

    const nome = document.querySelector("#nome").value;

    document.querySelector("#resultado").textContent =
    `Olá ${nome}`;

});

document
.querySelector("#email")
.addEventListener("input", function(){

    if(this.value.includes("@")){

        this.classList.remove("erro");
        this.classList.add("sucesso");

        document.querySelector("#mensagemEmail").textContent =
        "E-mail válido";

    }else{

        this.classList.remove("sucesso");
        this.classList.add("erro");

        document.querySelector("#mensagemEmail").textContent =
        "E-mail inválido";

    }

});