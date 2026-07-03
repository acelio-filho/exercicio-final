

const URL = "https://jsonplaceholder.typicode.com/users";




export function buscarUsuariosFetch() {

    fetch(URL)

    
        .then(function (resposta) {

        
            return resposta.json();

        })

        .then(function (usuarios) {

            console.log("Usuários recebidos:");

            console.table(usuarios);

            mostrarUsuarios(usuarios);

        })

        
        .catch(function (erro) {

            console.error("Erro ao buscar usuários.");

            console.error(erro);

        });

}




function mostrarUsuarios(usuarios) {

    const tabela = document.getElementById("listaUsuarios");

    tabela.innerHTML = "";

    usuarios.forEach(function (usuario) {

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