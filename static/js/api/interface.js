

import { buscarUsuariosFetch } from "./fetch.js";
import { buscarUsuariosAsync } from "./asyncAwait.js";
import { buscarUsuariosErro } from "./tryCatch.js";



const btnFetch = document.getElementById("btnFetch");
const btnAsync = document.getElementById("btnAsync");
const btnErro = document.getElementById("btnErro");



if (btnFetch) {

    btnFetch.addEventListener("click", function () {

        limparTela();

        buscarUsuariosFetch();

    });

}

if (btnAsync) {

    btnAsync.addEventListener("click", function () {

        limparTela();

        buscarUsuariosAsync();

    });

}

if (btnErro) {

    btnErro.addEventListener("click", function () {

        limparTela();

        buscarUsuariosErro();

    });

}



function limparTela() {

    const tabela = document.getElementById("listaUsuarios");
    const mensagemErro = document.getElementById("mensagemErro");

    if (tabela) {

        tabela.innerHTML = "";

    }

    if (mensagemErro) {

        mensagemErro.textContent = "";

    }

}