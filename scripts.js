/*
1) Variáveis - São um pedacinho de memória que guarda uma valor
2) Funções - É um pedacinho de código que executa quando eu ordeno ou chamo 
            e que faz uma ação
3) Laços
4) Objetos - É uma estrutura para guardar vários dados de uma vez só
5) Arrays (Vetores)
6) Estrutura de Dados
7) Manipulação de DOM
8) Manipulação de eventos
9) Algoritmos
10) lógica de programação
11) Seletores
12) Template strings
13) Console.log - É uma função que imprime algo no console do navegador
                    ou uma forma de vermos os dados na tela

O que vamos fazer
1) Colocar os produtos na tela
    [x] Saber quem são os produtos
    [x] Onde colocar os produtos
    [x] Colocar os proodutos na tela
    [x] Estilizar os produtos
2) Filtrar por categoria
    [x] Quem são os botões para selecionar a categoria
    [x] Quando um dos botões ali foram clicados
    [x] Qual botão foi clicado
    [x] Filtar os produtos daquela categoria 
    [x] Mostrar na tela, SOMENTE os produtos filtrados
3) Filtrar por nome
    [x] Quem é o input
    [x] Quando digitou algo no input
    [x] O que foi digitado
    [x] Filtrar os produtos de acordo com o que foi digitado
    [x] Deixar só os produtos filtrados na tela

Apelidos
html -> document
css -> style
js -> script
querySelector -> Seletor -> Selecionar algo
*/

// Array

let produtos = [
    {
        id: 1,
        nome: "iPhone 15 Pro",
        categoria: "smartphones",
        preco: 7999,
        precoOriginal: 8999,
        desconto: 11,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
        descricao: "Smartphone Apple com câmera avançada"
    },
    {
        id: 2,
        nome: "MacBook Air M2",
        categoria: "laptops",
        preco: 8999,
        precoOriginal: 10999,
        desconto: 18,
        imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        descricao: "Notebook Apple ultrafino e potente"
    },
    {
        id: 3,
        nome: "AirPods Pro",
        categoria: "headphones",
        preco: 1899,
        precoOriginal: 2299,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        descricao: "Fones sem fio com cancelamento de ruído"
    },
    {
        id: 4,
        nome: "Samsung Galaxy S24",
        categoria: "smartphones",
        preco: 5499,
        precoOriginal: 6299,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
        descricao: "Smartphone Samsung com tela AMOLED"
    },
    {
        id: 5,
        nome: "Apple Watch Series 9",
        categoria: "smartwatch",
        preco: 3299,
        precoOriginal: 3799,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400",
        descricao: "Relógio inteligente com monitoramento"
    },
    {
        id: 6,
        nome: "Teclado Mecânico",
        categoria: "accessories",
        preco: 499,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
        descricao: "Teclado mecânico RGB para gamers"
    },
    {
        id: 7,
        nome: "Sony WH-1000XM5",
        categoria: "headphones",
        preco: 2499,
        precoOriginal: 2999,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        descricao: "Fone com cancelamento de ruído"
    },
    {
        id: 8,
        nome: "Dell XPS 13",
        categoria: "laptops",
        preco: 7999,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
        descricao: "Notebook Windows premium"
    }
];

let containerProdutos = document.querySelector(".produtos-container");
let inputPesquisa = document.querySelector(".input-pesquisa");
let textoInput = ""
let todosBotoes = document.querySelectorAll(".botao-categorias")
let categoria = "todos"

// aspas duplas = aspas simples
// `` = template strings - consigo pular linhas e adicionar valores
function mostrarProdutos() {
    let htmlProdutos =""

    produtos.forEach(prd => {

        // if (se) -> Tomar decisões
        // includes -> Verifica se dois textos "batem"
        // prd.nome -> MacBook Air -> Includes(input) -> Mac
        // toLocaleLowerCase() -> Tudo em minúsculo

        if(prd.nome.toLocaleLowerCase().includes(textoInput.toLocaleLowerCase())){
        // = -> Coloca um valor dentro da variável
        // == ou === -> Comparando dois valores
        // || -> OU
            if(prd.categoria === categoria || categoria === "todos"){
        
        // Colocar o produto na tela
        htmlProdutos = htmlProdutos + `
            <div class="cartao-produto">
                <img src="${prd.imagem}" class="imagem-produto">
                <div class="info-produto">
                    <h3 class="nome-produto">${prd.nome}</h3>
                    <p class="descricao-produto">${prd.descricao}</p>
                    <p class="preco-produto">R$ ${prd.preco}</p>
                    <button class="botao-produto">Ver detalhes</button>
                </div>
            </div>
            `
            }
             }

    })

    containerProdutos.innerHTML = htmlProdutos
// innerHTML = coloca o que eu quiser no HTML

    /*Pegar item por item do meu array de forma automática, 
    assim eu posso decidir o que fazer com cada um*/
}

mostrarProdutos()

function pesquisar(){
    textoInput = inputPesquisa.value

    mostrarProdutos()
}

inputPesquisa.addEventListener("input", pesquisar)
// [botao1, botao2, botao3...]
todosBotoes.forEach(botao => {
// getAttribute -> permite que eu pegue o VALOR DO data-category
    botao.addEventListener("click", function(){
        categoria = botao.getAttribute("data-categoria")
    // RETIRAR DE TODOS A CLASE ATIVO
    // COLOCA SOMENTE EM QUEM EU CLICO NO BOTAO
        todosBotoes.forEach(b => b.classList.remove("ativo"))

        botao.classList.add("ativo")

        mostrarProdutos()
    })
})

// Criei uma variável para guardar o input
// Fiquei de olho no input para saber quando ele foi usado
// Chamei uma função quando ele foi usado
// Eu guardei o que foi digitado na variável

