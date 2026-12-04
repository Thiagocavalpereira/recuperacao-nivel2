const campo = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const aviso = document.getElementById("aviso");

function atualizarContador() {
    const quantidade = lista.children.length;

    contador.textContent =
        quantidade + (quantidade === 1 ? " tarefa" : " tarefas");
}

botao.addEventListener("click", function () {
    const texto = campo.value.trim();

    if (texto === "") {
        aviso.textContent = "Digite uma tarefa antes de adicionar!";
        return;
    }

    aviso.textContent = "";

    const novaTarefa = document.createElement("li");

    novaTarefa.textContent = texto;

    const remover = document.createElement("button");

    remover.textContent = "Remover";

    remover.addEventListener("click", function () {
        novaTarefa.remove();
        atualizarContador();
    });

    novaTarefa.appendChild(remover);

    lista.appendChild(novaTarefa);

    campo.value = "";
    campo.focus();

    atualizarContador();
});