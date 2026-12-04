const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const idade = document.getElementById("idade");
const senha = document.getElementById("senha");

function limitarIdade(campo) {

    if (campo.value.length > 3) {
        campo.value = campo.value.slice(0, 3);
    }

}

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    document.getElementById("erroNome").textContent = "";
    document.getElementById("erroEmail").textContent = "";
    document.getElementById("erroIdade").textContent = "";
    document.getElementById("erroSenha").textContent = "";
    document.getElementById("sucesso").textContent = "";

    let valido = true;

    if (nome.value.trim().length < 3) {
        document.getElementById("erroNome").textContent =
            "O nome precisa ter pelo menos 3 letras.";

        valido = false;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        document.getElementById("erroEmail").textContent =
            "Digite um e-mail válido com @ e .";

        valido = false;
    }

    if (
        idade.value === "" ||
        Number(idade.value) < 16 ||
        Number(idade.value) > 999
    ) {

        document.getElementById("erroIdade").textContent =
            "Digite uma idade entre 16 e 999 anos.";

        valido = false;
    }


    if (senha.value.length < 6) {
        document.getElementById("erroSenha").textContent =
            "A senha precisa ter pelo menos 6 caracteres.";

        valido = false;
    }

    if (valido) {

        document.getElementById("sucesso").textContent =
            "Cadastro realizado, " + nome.value.trim() + "!";

        formulario.reset();
    }

});