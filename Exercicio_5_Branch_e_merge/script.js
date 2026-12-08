
const catalogo = document.getElementById("catalogo");
const busca = document.getElementById("busca");
const categoria = document.getElementById("categoria");
const ordem = document.getElementById("ordem");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const quantidadeProdutos = document.getElementById("quantidadeProdutos");

const abrirCarrinho = document.getElementById("abrirCarrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");
const abaCarrinho = document.getElementById("abaCarrinho");
const fundoCarrinho = document.getElementById("fundoCarrinho");
const itensCarrinho = document.getElementById("itensCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");

let carrinho = [];

const produtos = [
    {
        nome: "Fone Bluetooth",
        imagem: "img/fone.jpg",
        categoria: "Eletrônicos",
        preco: 149.90
    },
    {
        nome: "Mouse Gamer",
        imagem: "img/mouse.jpg",
        categoria: "Eletrônicos",
        preco: 89.90
    },
    {
        nome: "Teclado",
        imagem: "img/teclado.jpg",
        categoria: "Eletrônicos",
        preco: 120
    },
    {
        nome: "Mochila",
        imagem: "img/mochila.webp",
        categoria: "Acessórios",
        preco: 89.90
    },
    {
        nome: "Relógio",
        imagem: "img/relogio.jpg",
        categoria: "Acessórios",
        preco: 199.90
    },
    {
        nome: "Tênis Casual",
        imagem: "img/tenis.avif",
        categoria: "Calçados",
        preco: 199.90
    },
    {
        nome: "Sandália",
        imagem: "img/sandalia.avif",
        categoria: "Calçados",
        preco: 79.90
    },
    {
        nome: "Camiseta",
        imagem: "img/camisa.webp",
        categoria: "Roupas",
        preco: 59.90
    }
];

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarProdutos(lista) {

    catalogo.innerHTML = "";

    quantidadeProdutos.textContent =
        lista.length + " produtos encontrados";

    lista.forEach(produto => {

        const card = document.createElement("div");
        card.classList.add("card");

        const imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        imagem.classList.add("imagem-produto");

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const categoriaProduto = document.createElement("p");
        categoriaProduto.textContent = produto.categoria;

        const preco = document.createElement("p");
        preco.textContent = formatarPreco(produto.preco);

        const botao = document.createElement("button");
        botao.textContent = "Adicionar ao carrinho";

        botao.addEventListener("click", function () {
            adicionarAoCarrinho(produto);
        });

        card.appendChild(imagem);
        card.appendChild(nome);
        card.appendChild(categoriaProduto);
        card.appendChild(preco);
        card.appendChild(botao);

        catalogo.appendChild(card);

    });

}

function adicionarAoCarrinho(produto) {

    const produtoExistente = carrinho.find(
        item => item.nome === produto.nome
    );

    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();

}

function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    let quantidade = 0;
    let total = 0;

    carrinho.forEach((produto, indice) => {

        quantidade += produto.quantidade;

        total += produto.preco * produto.quantidade;

        const item = document.createElement("div");
        item.classList.add("item-carrinho");

        const imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        imagem.classList.add("imagem-carrinho");

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const preco = document.createElement("p");
        preco.textContent = "Preço: " + formatarPreco(produto.preco);

        const quantidadeProduto = document.createElement("p");
        quantidadeProduto.textContent =
            "Quantidade: " + produto.quantidade;

        const subtotal = document.createElement("p");
        subtotal.textContent =
            "Subtotal: " +
            formatarPreco(produto.preco * produto.quantidade);

        const remover = document.createElement("button");
        remover.textContent = "Remover 1 unidade";

        remover.addEventListener("click", function () {
            removerDoCarrinho(indice);
        });

        item.appendChild(imagem);
        item.appendChild(nome);
        item.appendChild(preco);
        item.appendChild(quantidadeProduto);
        item.appendChild(subtotal);
        item.appendChild(remover);

        itensCarrinho.appendChild(item);

    });

    if (carrinho.length === 0) {
        itensCarrinho.textContent = "Seu carrinho está vazio.";
    }

    contadorCarrinho.textContent = quantidade;

    totalCarrinho.textContent = formatarPreco(total);

}

function removerDoCarrinho(indice) {

    carrinho[indice].quantidade--;

    if (carrinho[indice].quantidade === 0) {
        carrinho.splice(indice, 1);
    }

    atualizarCarrinho();

}

function abrirAbaCarrinho() {

    abaCarrinho.classList.add("ativo");
    fundoCarrinho.classList.add("ativo");

}

function fecharAbaCarrinho() {

    abaCarrinho.classList.remove("ativo");
    fundoCarrinho.classList.remove("ativo");

}

abrirCarrinho.addEventListener("click", abrirAbaCarrinho);

fecharCarrinho.addEventListener("click", fecharAbaCarrinho);

fundoCarrinho.addEventListener("click", fecharAbaCarrinho);

const categorias = [...new Set(
    produtos.map(produto => produto.categoria)
)];

categorias.forEach(cat => {

    const opcao = document.createElement("option");

    opcao.value = cat;
    opcao.textContent = cat;

    categoria.appendChild(opcao);

});

function filtrarProdutos() {

    const texto = busca.value.toLowerCase();

    const categoriaSelecionada = categoria.value;

    let produtosFiltrados = produtos.filter(produto => {

        const nomeCorresponde =
            produto.nome.toLowerCase().includes(texto);

        const categoriaCorresponde =
            categoriaSelecionada === "Todas" ||
            produto.categoria === categoriaSelecionada;

        return nomeCorresponde && categoriaCorresponde;

    });

    if (ordem.value === "menor") {
        produtosFiltrados.sort((a, b) => a.preco - b.preco);
    }

    if (ordem.value === "maior") {
        produtosFiltrados.sort((a, b) => b.preco - a.preco);
    }

    mostrarProdutos(produtosFiltrados);

}

busca.addEventListener("input", filtrarProdutos);

categoria.addEventListener("change", filtrarProdutos);

ordem.addEventListener("change", filtrarProdutos);

mostrarProdutos(produtos);

atualizarCarrinho();