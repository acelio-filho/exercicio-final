

const URL = "https://jsonplaceholder.typicode.com/users";




export async function buscarUsuariosAsync() {

   

    const resposta = await fetch(URL);



    const usuarios = await resposta.json();

    console.log("Usuários recebidos:");

    console.table(usuarios);

    mostrarUsuarios(usuarios);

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