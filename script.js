let clientes = JSON.parse(localStorage.getItem("clientes")) || [];


function cadastrarPet() {

    const cliente = document.getElementById("cliente").value;
    const pet = document.getElementById("pet").value;
    const especie = document.getElementById("especie").value;
    const raca = document.getElementById("raca").value;
    const idade = document.getElementById("idade").value;
    const telefone = document.getElementById("telefone").value;


    if (
        cliente === "" ||
        pet === "" ||
        especie === "" ||
        raca === "" ||
        idade === "" ||
        telefone === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }


    const novoCliente = {
        id: Date.now(),
        cliente,
        pet,
        especie,
        raca,
        idade,
        telefone
    };


    clientes.push(novoCliente);


    salvarDados();

    mostrarClientes();


    limparFormulario();

}



function mostrarClientes() {

    const tabela = document.getElementById("listaClientes");

    tabela.innerHTML = "";


    clientes.forEach((cliente) => {


        const linha = document.createElement("tr");


        linha.innerHTML = `

            <td>${cliente.cliente}</td>

            <td>${cliente.pet}</td>

            <td>${cliente.especie}</td>

            <td>${cliente.raca}</td>

            <td>${cliente.idade} anos</td>

            <td>${cliente.telefone}</td>

            <td>
                <button class="excluir" onclick="excluirCliente(${cliente.id})">
                    Excluir
                </button>
            </td>

        `;


        tabela.appendChild(linha);


    });

}




function excluirCliente(id) {


    clientes = clientes.filter(cliente => cliente.id !== id);


    salvarDados();

    mostrarClientes();


}




function salvarDados() {

    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );

}




function limparFormulario() {

    document.getElementById("cliente").value = "";
    document.getElementById("pet").value = "";
    document.getElementById("especie").value = "";
    document.getElementById("raca").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("telefone").value = "";

}



mostrarClientes();
