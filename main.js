function adicionar() {

    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;

    if (nome === "" || telefone === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let tabela = document.getElementById("tabela");

    // pegar todas as linhas da tabela
    let linhas = tabela.getElementsByTagName("tr");

    // percorrer as linhas
    for (let i = 0; i < linhas.length; i++) {

        let telExistente = linhas[i].getElementsByTagName("td")[1].innerText;

        if (telefone === telExistente) {
            alert("Esse telefone já foi cadastrado!");
            return;
        }
    }

    // se não existir, adiciona
    let linha = "<tr><td>" + nome + "</td><td>" + telefone + "</td></tr>";

    tabela.innerHTML += linha;

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
}