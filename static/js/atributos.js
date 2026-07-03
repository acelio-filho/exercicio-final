const imagem = document.querySelector("#imagem");

document
.querySelector("#btnImagem")
.addEventListener("click", () => {

    imagem.src = "https://picsum.photos/200";
    imagem.alt = "Nova imagem";

});

document
.querySelector("#btnLink")
.addEventListener("click", () => {

    const link = document.querySelector("#link");

    link.href = "https://youtube.com";

    link.textContent = "YouTube";

});