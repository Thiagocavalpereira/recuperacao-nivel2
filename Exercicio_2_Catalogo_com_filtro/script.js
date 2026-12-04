const produtos = [
    {
        nome: "Notebook",
        categoria: "Eletrônicos",
        preco: 2500
    },
    {
        nome: "Celular",
        categoria: "Eletrônicos",
        preco: 1800
    },
    {
        nome: "Fone de Ouvido",
        categoria: "Eletrônicos",
        preco: 150
    },
    {
        nome: "Camiseta",
        categoria: "Roupas",
        preco: 49.90
    },
    {
        nome: "Calça Jeans",
        categoria: "Roupas",
        preco: 120
    },
    {
        nome: "Tênis",
        categoria: "Calçados",
        preco: 200
    },
    {
        nome: "Sandália",
        categoria: "Calçados",
        preco: 89.90
    }
];

const catalogo = document.getElementById("catalogo");
const selectCategoria = document.getElementById("categoria");
const campoBusca = document.getElementById("busca");

const categorias = [...new Set(
    produtos.map(produto => produto.categoria)
)];

categorias.forEach(categoria => {
    const opcao = document.createElement("option");

    opcao.value = categoria;
    opcao.textContent = categoria;

    selectCategoria.appendChild(opcao);
});

function mostrarProdutos(lista) {
    catalogo.innerHTML = "";

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.classList.add("card");

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const categoria = document.createElement("p");
        categoria.textContent = "Categoria: " + produto.categoria;

        const preco = document.createElement("p");
        preco.classList.add("preco");

        preco.textContent = produto.preco.toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        );

        card.appendChild(nome);
        card.appendChild(categoria);
        card.appendChild(preco);

        catalogo.appendChild(card);
    });

    if (lista.length === 0) {
        catalogo.textContent = "Nenhum produto encontrado.";
    }
}

function filtrarProdutos() {
    const categoriaSelecionada = selectCategoria.value;
    const textoBusca = campoBusca.value.toLowerCase();

    const produtosFiltrados = produtos.filter(produto => {

        const correspondeCategoria =
            categoriaSelecionada === "Todas" ||
            produto.categoria === categoriaSelecionada;

        const correspondeBusca =
            produto.nome.toLowerCase().includes(textoBusca);

        return correspondeCategoria && correspondeBusca;
    });

    mostrarProdutos(produtosFiltrados);
}

selectCategoria.addEventListener("change", filtrarProdutos);

campoBusca.addEventListener("input", filtrarProdutos);

mostrarProdutos(produtos);