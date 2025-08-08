const produtos = [
    { id: 1, nome: "1kg de Urânio Enriquecido (U-235)", preco: 950000, imagem: "img/uranio_enriquecido.jpg" },
    { id: 2, nome: "1kg de Urânio Natural", preco: 320000, imagem: "img/uranio_natural.png" },
    { id: 3, nome: "500g de Plutônio Puro", preco: 1500000, imagem: "img/plut.jpg" },
    { id: 4, nome: "1kg de Tório Refinado", preco: 220000, imagem: "img/torio.jpg" },
    { id: 5, nome: "3kg de Pechblenda Bruta", preco: 180000, imagem: "img/qporra.jpg" },
    { id: 6, nome: "2kg de Carnotita Minerada", preco: 200000, imagem: "img/cansei.jpg" },
    { id: 7, nome: "1kg de Monazita Rica em Tório", preco: 170000, imagem: "img/matame.jpg" },
    { id: 8, nome: "5kg de Areia Radioativa de Local Secreto", preco: 110000, imagem: "img/areia.jpg" },
    { id: 9, nome: "1kg de Resíduo Nuclear Compactado", preco: 700000, imagem: "img/jesusemticonfiodiabonaopresta.jpg" },
    { id: 10, nome: "500g de Urânio Depletado", preco: 60000, imagem: "img/deu.png" },
    { id: 11, nome: "2kg de Uraninita de Alta Pureza", preco: 240000, imagem: "img/HAAAAAAA.jpg" },
    { id: 12, nome: "1kg de Tório em Pó", preco: 190000, imagem: "img/po.jpg" }
];

function renderizarProdutos() {
    const container = document.getElementById("lista-produtos");
    produtos.forEach(produto => {
        const col = document.createElement("div");
        col.className = "col-md-4";
        col.innerHTML = `
            <div class="card mb-4">
                <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>
                        <p class="card-text">R$ ${produto.preco}</p>
                        <button class="btn btn-primary" onclick="adicionarCarrinho(${produto.id})">Adicionar ao Carrinho</button>
                    </div>
            </div>
            `;
        container.appendChild(col);
    });
}
function adicionarCarrinho(id) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    carrinho.push(produtos.find(p => p.id === id));
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Adicionado ao carrinho!");
}
renderizarProdutos()