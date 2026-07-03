

const URL_ERRO = "https://jsonplaceholder.typicode.com/usuario";



export async function buscarUsuariosErro() {

    const mensagem = document.getElementById("mensagemErro");
    const tabela = document.getElementById("listaUsuarios");

    mensagem.textContent = "";
    tabela.innerHTML = "";

    try {

        const resposta = await fetch(URL_ERRO);

      

        if (!resposta.ok) {

            throw new Error(
                "Não foi possível localizar a API."
            );

        }

        const usuarios = await resposta.json();

        usuarios.forEach(usuario => {

            tabela.innerHTML += `
                <tr>
                    <td>${usuario.id}</td>
                    <td>${usuario.name}</td>
                    <td>${usuario.email}</td>
                    <td>${usuario.address.city}</td>
                </tr>
            `;

        });

    }

    catch (erro) {

        console.error(erro);

        mensagem.textContent =
            "Erro ao buscar os usuários.";

    }

}