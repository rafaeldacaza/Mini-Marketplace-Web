
// ======================================
// 1. CADASTRO DOS PRODUTOS
// ======================================

    const produtos = [
    {
        id: 1,
        nome: "Fone Bluetooth",
        preco: 129.90,
        imagem: "./imagens/fone1.webp"
    },
    {
        id: 2,
        nome: "Smartwatch Digital",
        preco: 199.90,
        imagem: "./imagens/smartwatch.jpg"
    },
    {
        id: 3,
        nome: "Teclado Mecânico",
        preco: 249.90,
        imagem: "./imagens/teclado.jpg"
    },
    {
        id: 4,
        nome: "Mouse Gamer",
        preco: 89.90,
        imagem: "./imagens/mouse.jpg"
    },
    {
        id: 5,
        nome: "Caixa de Som JBL",
        preco: 159.90,
        imagem: "./imagens/jbl.jpeg"
    },
    {
        id: 6,
        nome: "Headset Gamer",
        preco: 219.90,
        imagem: "./imagens/headset.jpg"
    }
];


// ======================================
// 2. CAPTURA DOS ELEMENTOS DO DOM
// ======================================

const vitrine = document.querySelector("#vitrine");
const listaCarrinho = document.querySelector("#lista-carrinho");
const valorTotal = document.querySelector("#valor-total");

const btnFinalizar = document.querySelector("#btn-finalizar");

const checkout = document.querySelector("#checkout");
const formCheckout = document.querySelector("#form-checkout");

const inputCep = document.querySelector("#input-cep");
const btnCep = document.querySelector("#btn-cep");
const mensagemCep = document.querySelector("#mensagem-cep");

const logradouro = document.querySelector("#logradouro");
const bairro = document.querySelector("#bairro");
const cidade = document.querySelector("#cidade");
const numero = document.querySelector("#numero");

const totalCheckout = document.querySelector("#total-checkout");

const confirmacao = document.querySelector("#confirmacao");
const mensagemConfirmacao =
    document.querySelector("#mensagem-confirmacao");

const btnVoltar = document.querySelector("#btn-voltar");


// ======================================
// 3. RECUPERAR CARRINHO DO LOCALSTORAGE
// ======================================

let carrinho = [];

try {
    carrinho = JSON.parse(
        localStorage.getItem("carrinho")
    ) || [];
} catch (erro) {
    carrinho = [];
    localStorage.removeItem("carrinho");
}


// ======================================
// 4. FORMATAÇÃO DE VALORES
// ======================================

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// ======================================
// 5. RENDERIZAR PRODUTOS
// ======================================

function renderizarProdutos() {

    vitrine.innerHTML = "";

    produtos.forEach((produto) => {

        const card = document.createElement("article");

        card.classList.add("produto");

        card.innerHTML = `
            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
            >

            <div class="produto-info">

                <h3>${produto.nome}</h3>

                <p class="preco">
                    ${formatarMoeda(produto.preco)}
                </p>

                <button
                    class="btn-adicionar"
                    data-id="${produto.id}"
                >
                    Adicionar ao Carrinho
                </button>

            </div>
        `;

        vitrine.appendChild(card);

    });

}


// ======================================
// 6. SALVAR CARRINHO
// ======================================

function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

}


// ======================================
// 7. ADICIONAR PRODUTO AO CARRINHO
// ======================================

function adicionarCarrinho(id) {

    const produto = produtos.find(
        (item) => item.id === id
    );

    if (!produto) return;

    const itemExistente = carrinho.find(
        (item) => item.id === id
    );

    if (itemExistente) {

        itemExistente.quantidade++;

    } else {

        carrinho.push({
            id: produto.id,
            quantidade: 1
        });

    }

    salvarCarrinho();

    renderizarCarrinho();

}


// Evento dos botões da vitrine

vitrine.addEventListener("click", (evento) => {

    const botao = evento.target.closest(".btn-adicionar");

    if (!botao) return;

    const id = Number(botao.dataset.id);

    adicionarCarrinho(id);

});


// ======================================
// 8. REMOVER PRODUTO DO CARRINHO
// ======================================

function removerCarrinho(id) {

    carrinho = carrinho.filter(
        (item) => item.id !== id
    );

    salvarCarrinho();

    renderizarCarrinho();

}


// ======================================
// 9. CALCULAR TOTAL
// ======================================

function calcularTotal() {

    return carrinho.reduce((total, item) => {

        const produto = produtos.find(
            (p) => p.id === item.id
        );

        if (!produto) return total;

        return total + (
            produto.preco * item.quantidade
        );

    }, 0);

}


// ======================================
// 10. RENDERIZAR CARRINHO
// ======================================

function renderizarCarrinho() {

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `
            <p>Seu carrinho está vazio.</p>
        `;

    }

    carrinho.forEach((item) => {

        const produto = produtos.find(
            (p) => p.id === item.id
        );

        if (!produto) return;

        const subtotal = produto.preco * item.quantidade;

        const elemento = document.createElement("article");

        elemento.classList.add("item-carrinho");

        elemento.innerHTML = `
            <div>
                <h3>${produto.nome}</h3>

                <p>
                    ${item.quantidade} x
                    ${formatarMoeda(produto.preco)}
                </p>

                <strong>${formatarMoeda(subtotal)}</strong>
            </div>

            <button
                class="btn-remover"
                data-id="${produto.id}"
            >
                Remover
            </button>
        `;

        listaCarrinho.appendChild(elemento);

    });

    valorTotal.textContent = formatarMoeda(calcularTotal());

    btnFinalizar.disabled = carrinho.length === 0;

}


// Evento para remover produtos

listaCarrinho.addEventListener("click", (evento) => {

    const botao = evento.target.closest(".btn-remover");

    if (!botao) return;

    removerCarrinho(Number(botao.dataset.id));

});


// ======================================
// 11. ABRIR CHECKOUT
// ======================================

btnFinalizar.addEventListener("click", () => {

    if (carrinho.length === 0) return;

    totalCheckout.textContent = formatarMoeda(calcularTotal());

    checkout.classList.remove("oculto");

    confirmacao.classList.add("oculto");

    checkout.scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// 12. BUSCAR ENDEREÇO PELO CEP
// ======================================

async function buscarEndereco(cep) {

    mensagemCep.textContent = "Buscando endereço...";

    mensagemCep.className = "info";

    btnCep.disabled = true;

    try {

        const resposta = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`
        );

        if (!resposta.ok) {

            throw new Error("Erro ao consultar o CEP.");

        }

        const dados = await resposta.json();

        if (dados.erro) {

            throw new Error("CEP não encontrado.");

        }

        // Preencher os campos automaticamente

        logradouro.value = dados.logradouro || "";

        bairro.value = dados.bairro || "";

        cidade.value =
            `${dados.localidade} - ${dados.uf}`;

        mensagemCep.textContent =
            "Endereço encontrado com sucesso!";

        mensagemCep.className = "sucesso";

    } catch (erro) {

        mensagemCep.textContent = erro.message;

        mensagemCep.className = "erro";

    } finally {

        btnCep.disabled = false;

    }

}


// ======================================
// 13. EVENTO DO BOTÃO BUSCAR CEP
// ======================================

btnCep.addEventListener("click", () => {

    const cepLimpo = inputCep.value.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {

        mensagemCep.textContent =
            "Digite um CEP válido com 8 números.";

        mensagemCep.className = "erro";

        return;

    }

    buscarEndereco(cepLimpo);

});


// ======================================
// 14. CONFIRMAR PEDIDO
// ======================================

formCheckout.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (carrinho.length === 0) return;

    const total = calcularTotal();

    const endereco = logradouro.value.trim();

    const bairroEntrega = bairro.value.trim();

    const cidadeEntrega = cidade.value.trim();

    const numeroEntrega = numero.value.trim();

    const cepLimpo = inputCep.value.replace(/\D/g, "");

    if (
        cepLimpo.length !== 8 ||
        !endereco ||
        !bairroEntrega ||
        !cidadeEntrega ||
        !numeroEntrega
    ) {

        alert("Preencha corretamente todos os dados de entrega.");

        return;

    }

    // Mensagem de confirmação

    mensagemConfirmacao.textContent =
        `Compra realizada com sucesso! Seu pedido no valor de ${
            formatarMoeda(total)
        } será enviado para ${
            endereco
        }, ${numeroEntrega} - ${
            bairroEntrega
        }, ${cidadeEntrega}.`;

    // Esvaziar carrinho

    carrinho = [];

    localStorage.removeItem("carrinho");

    renderizarCarrinho();

    // Limpar formulário

    formCheckout.reset();

    mensagemCep.textContent = "";

    mensagemCep.className = "";

    // Atualizar a tela

    checkout.classList.add("oculto");

    confirmacao.classList.remove("oculto");

    confirmacao.scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// 15. VOLTAR À LOJA
// ======================================

btnVoltar.addEventListener("click", () => {

    confirmacao.classList.add("oculto");

    document.querySelector("#inicio").scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// 16. INICIALIZAÇÃO DA APLICAÇÃO
// ======================================

renderizarProdutos();

renderizarCarrinho();
