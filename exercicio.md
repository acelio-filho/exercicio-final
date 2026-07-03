1. Crie um objeto JavaScript com:  
o id  
o nome  
o email  
Converta esse objeto para JSON usando JSON.stringify().  
Exiba o resultado no <pre id="jsonExemplo">.  
Converta o JSON novamente para objeto usando JSON.parse() e mostre no 
console.  
2. Pegue o objeto criado e exiba no console apenas:  
o nome  
o email  
Crie um array de objetos 3 usuários e exiba no console usando 
console.table().  
3. Use fetch() para buscar os usuários da API. Converta a resposta para JSON 
usando. then(). Mostre os dados no console usando console.log ().  
4. Ao clicar no botão Buscar Usuários Fetch, exiba:  
• id  
• nome  
• email  
• cidade  
na tabela <tbody id="listaUsuarios">. 
5. Refaça o exercício anterior utilizando async/await. Ao clicar no botão Buscar 
Usuários Async/Await”, carregue os dados na tabela.  
6. Crie dois botões diferentes: Um usando Fetch com .then() Outro usando 
Async/Await. Ambos devem retornar o mesmo resultado na tela.  
7. Altere a URL da API para uma inválida e observe o erro. Use try/catch para 
capturar o erro e exibir no HTML: “Erro ao buscar usuários” Mostre também o erro 
no console.  
8. Ao clicar em qualquer botão de busca: Limpe a tabela antes de carregar novos 
dados. Limpe mensagens de erro anteriores  