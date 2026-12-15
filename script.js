// elementos do html

const listaLivros = document.getElementById("catalogo-cards");
const campoPesquisa = document.getElementById("campo-pesquisa");
const formPesquisa = document.getElementById("form-pesquisa");
const limparFiltros = document.getElementById("limpar-filtros");
const mensagemResultados = document.getElementById("mensagem-resultados");

const botaoAbrirPesquisa = document.getElementById("abrir-pesquisa");
const painelPesquisa = document.getElementById("painel-pesquisa");

const botaoAbrirFavoritos = document.getElementById("abrir-favoritos");
const painelFavoritos = document.getElementById("painel-favoritos");
const listaFavoritos = document.getElementById("lista-favoritos");
const contadorFavoritos = document.getElementById("contador-favoritos");
const limparFavoritos = document.getElementById("limpar-favoritos");

const botoesCategoria = document.querySelectorAll(".nav__categoria");

const modalLivro = document.getElementById("modal-livro");
const conteudoModal = document.getElementById("conteudo-modal");
const fecharModal = document.getElementById("fechar-modal");

const formularioClube = document.getElementById("formulario-clube");
const mensagemInscricao = document.getElementById("mensagem-inscricao");


// imagem padrao quando o livro da api nao tiver capa

const imagemPadrao =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="280" viewBox="0 0 200 280">' +
        '<rect width="200" height="280" fill="#f5f0fa"/>' +
        '<rect x="16" y="16" width="168" height="248" rx="8" fill="#e2d9f3"/>' +
        '<text x="100" y="145" font-family="Segoe UI, sans-serif" font-size="16" font-weight="bold" fill="#5a189a" text-anchor="middle">Sem capa</text>' +
        '</svg>'
    );


// categorias da api open library

const categoriasAPI = [
    { nome: "Fantasia", assunto: "fantasy" },
    { nome: "Terror", assunto: "horror" },
    { nome: "Romance", assunto: "romance" },
    { nome: "Mistério", assunto: "mystery" }
];


// variaveis de contole

let livros = [];
let livrosCatalogo = [];
let termoPesquisa = "";
let categoriaSelecionada = "Todas";
let favoritos = carregarFavoritos();


// carregar catalogo pela api open library

async function carregarCatalogoAPI() {

    listaLivros.innerHTML = "";
    mensagemResultados.textContent = "Carregando livros da biblioteca...";

    try {

        const requisicoes = categoriasAPI.map(function(categoria) {

            const url = "https://openlibrary.org/subjects/" + categoria.assunto + ".json?limit=4";

            return fetch(url)
                .then(function(resposta) {
                    if (!resposta.ok) {
                        throw new Error("Erro ao buscar categoria " + categoria.nome);
                    }
                    return resposta.json();
                })
                .then(function(dados) {

                    const obras = dados.works || [];

                    return obras.map(function(obra, indice) {

                        const autor = obra.authors && obra.authors.length > 0
                            ? obra.authors[0].name
                            : "Autor desconhecido";

                        const imagem = obra.cover_id
                            ? "https://covers.openlibrary.org/b/id/" + obra.cover_id + "-M.jpg"
                            : imagemPadrao;

                        const ano = obra.first_publish_year
                            ? obra.first_publish_year
                            : "Não informado";

                        return {
                            id: obra.key,
                            titulo: obra.title,
                            autor: autor,
                            categoria: categoria.nome,
                            imagem: imagem,
                            ano: ano,
                            descricao: "",
                            destaque: indice === 0
                        };

                    });

                });

        });

        const resultados = await Promise.all(requisicoes);
        const listaCombinada = [];
        const idsAdicionados = [];

        resultados.forEach(function(grupo) {
            grupo.forEach(function(livro) {
                if (!idsAdicionados.includes(livro.id)) {
                    idsAdicionados.push(livro.id);
                    listaCombinada.push(livro);
                }
            });
        });

        livrosCatalogo = listaCombinada;
        livros = livrosCatalogo.slice();

        atualizarCatalogo();

    } catch (erro) {

        mensagemResultados.textContent =
            "Não foi possível carregar os livros da API. Tente novamente mais tarde.";

    }

}


// buscar livros na api pela pesquisa

async function buscarLivrosAPI(termo) {

    listaLivros.innerHTML = "";
    mensagemResultados.textContent = "Pesquisando livros na API...";

    try {

        const url =
            "https://openlibrary.org/search.json?q=" +
            encodeURIComponent(termo) +
            "&limit=12&fields=key,title,author_name,cover_i,first_publish_year";

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro na pesquisa da API");
        }

        const dados = await resposta.json();
        const docs = dados.docs || [];

        livros = docs.map(function(doc) {

            const autor = doc.author_name && doc.author_name.length > 0
                ? doc.author_name[0]
                : "Autor desconhecido";

            const imagem = doc.cover_i
                ? "https://covers.openlibrary.org/b/id/" + doc.cover_i + "-M.jpg"
                : imagemPadrao;

            const ano = doc.first_publish_year
                ? doc.first_publish_year
                : "Não informado";

            return {
                id: doc.key,
                titulo: doc.title,
                autor: autor,
                categoria: "Pesquisa",
                imagem: imagem,
                ano: ano,
                descricao: "",
                destaque: false
            };

        });

        renderizarLivros(livros);

    } catch (erro) {

        livros = livrosCatalogo.slice();
        atualizarCatalogo();

    }

}


// buscar descricao completa do livro na api

async function buscarDescricaoAPI(livro) {

    if (livro.descricao) {
        return livro.descricao;
    }

    try {

        const resposta = await fetch("https://openlibrary.org" + livro.id + ".json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar descrição");
        }

        const dados = await resposta.json();

        let textoDescricao = "";

        if (typeof dados.description === "string") {
            textoDescricao = dados.description;
        } else if (dados.description && dados.description.value) {
            textoDescricao = dados.description.value;
        }

        if (!textoDescricao) {
            textoDescricao =
                "Obra publicada em " + (livro.ano || "ano não informado") +
                ". Categoria: " + livro.categoria + ".";
        }

        livro.descricao = textoDescricao;

        return textoDescricao;

    } catch (erro) {

        return "Obra publicada em " + (livro.ano || "ano não informado") + ".";

    }

}


// carregar e salvar favoritos

function carregarFavoritos() {

    const dados = localStorage.getItem("livrosFavoritos");

    if (!dados) {
        return [];
    }

    try {
        const listaSalva = JSON.parse(dados);

        if (!Array.isArray(listaSalva)) {
            return [];
        }

        return listaSalva.filter(function(item) {
            return item && typeof item === "object" && item.id;
        });

    } catch (erro) {
        return [];
    }

}

function salvarFavoritos() {

    localStorage.setItem("livrosFavoritos", JSON.stringify(favoritos));

}

function buscarLivroPorId(id) {

    const idTexto = String(id);

    const livroNoCatalogo = livros.find(function(item) {
        return String(item.id) === idTexto;
    });

    if (livroNoCatalogo) {
        return livroNoCatalogo;
    }

    return favoritos.find(function(item) {
        return String(item.id) === idTexto;
    });

}

function ehFavorito(id) {

    const idTexto = String(id);

    return favoritos.some(function(item) {
        return String(item.id) === idTexto;
    });

}

function alternarFavorito(id) {

    const idTexto = String(id);

    if (ehFavorito(idTexto)) {

        favoritos = favoritos.filter(function(item) {
            return String(item.id) !== idTexto;
        });

    } else {

        const livro = buscarLivroPorId(idTexto);

        if (livro) {
            favoritos.push(livro);
        }

    }

    salvarFavoritos();
    atualizarCatalogo();
    renderizarFavoritos();

}


//normaliza os textos

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


// filtra livros

function obterLivrosFiltrados() {

    return livros.filter(function(livro) {

        const titulo = normalizarTexto(livro.titulo);
        const autor = normalizarTexto(livro.autor);
        const categoria = normalizarTexto(livro.categoria);
        const pesquisa = normalizarTexto(termoPesquisa);

        const correspondePesquisa =
            titulo.includes(pesquisa) ||
            autor.includes(pesquisa) ||
            categoria.includes(pesquisa);

        const correspondeCategoria =
            categoriaSelecionada === "Todas" ||
            livro.categoria === categoriaSelecionada;

        return correspondePesquisa && correspondeCategoria;

    });
}


//criar cartão de livros

function criarCartaoLivro(livro) {

    const cartao = document.createElement("article");
    cartao.classList.add("livro-card");

    const imagem = document.createElement("img");
    imagem.classList.add("livro-card__imagem");
    imagem.src = livro.imagem;
    imagem.alt = "Capa do livro " + livro.titulo;
    imagem.loading = "lazy";

    imagem.onerror = function() {
        imagem.alt = "Imagem da capa não encontrada: " + livro.titulo;
    };

    const conteudo = document.createElement("div");
    conteudo.classList.add("livro-card__conteudo");

    const titulo = document.createElement("h3");
    titulo.classList.add("livro-card__titulo");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.classList.add("livro-card__autor");
    autor.textContent = "Autor: " + livro.autor;

    const categoria = document.createElement("span");
    categoria.classList.add("livro-card__categoria");
    categoria.textContent = livro.categoria;

    const acoes = document.createElement("div");
    acoes.classList.add("livro-card__acoes");

    const botaoDetalhes = document.createElement("button");
    botaoDetalhes.type = "button";
    botaoDetalhes.classList.add("livro-card__botao");
    botaoDetalhes.textContent = "Ver detalhes";

    botaoDetalhes.dataset.acao = "detalhes";
    botaoDetalhes.dataset.id = livro.id;

    const botaoFavorito = document.createElement("button");
    botaoFavorito.type = "button";
    botaoFavorito.classList.add("livro-card__favorito");

    const estaFavoritado = ehFavorito(livro.id);

    if (estaFavoritado) {
        botaoFavorito.classList.add("favoritado");
        botaoFavorito.textContent = "♥ Favoritado";
    } else {
        botaoFavorito.textContent = "♡ Favoritar";
    }

    botaoFavorito.setAttribute("aria-pressed", String(estaFavoritado));
    botaoFavorito.dataset.acao = "favoritar";
    botaoFavorito.dataset.id = livro.id;

    acoes.appendChild(botaoDetalhes);
    acoes.appendChild(botaoFavorito);

    if (livro.destaque) {
        const destaque = document.createElement("span");
        destaque.classList.add("livro-card__destaque");
        destaque.textContent = "Destaque";
        conteudo.appendChild(destaque);
    }

    conteudo.appendChild(titulo);
    conteudo.appendChild(autor);
    conteudo.appendChild(categoria);
    conteudo.appendChild(acoes);

    cartao.appendChild(imagem);
    cartao.appendChild(conteudo);

    return cartao;
}


// exibir livros

function renderizarLivros(lista) {

    listaLivros.innerHTML = "";

    if (lista.length === 0) {

        mensagemResultados.textContent =
            "Nenhum livro encontrado. Tente pesquisar outro título ou autor.";

        return;
    }

    lista.forEach(function(livro) {

        const cartao = criarCartaoLivro(livro);

        listaLivros.appendChild(cartao);

    });

    mensagemResultados.textContent =
        lista.length + (lista.length === 1
            ? " livro encontrado."
            : " livros encontrados.");
}

// atualizar catalogo

function atualizarCatalogo() {

    const livrosFiltrados = obterLivrosFiltrados();

    renderizarLivros(livrosFiltrados);

}

// exibir lista de favoritos

function renderizarFavoritos() {

    listaFavoritos.innerHTML = "";

    contadorFavoritos.textContent = favoritos.length;

    if (favoritos.length === 0) {

        const mensagemVazia = document.createElement("p");
        mensagemVazia.classList.add("favoritos-vazio");
        mensagemVazia.textContent = "Você ainda não adicionou nenhum livro aos favoritos.";

        listaFavoritos.appendChild(mensagemVazia);

        limparFavoritos.hidden = true;

        return;
    }

    limparFavoritos.hidden = false;

    favoritos.forEach(function(livro) {

        const item = document.createElement("div");
        item.classList.add("favorito-item");

        const imagem = document.createElement("img");
        imagem.classList.add("favorito-item__imagem");
        imagem.src = livro.imagem;
        imagem.alt = "Capa do livro " + livro.titulo;

        const info = document.createElement("div");
        info.classList.add("favorito-item__info");

        const titulo = document.createElement("p");
        titulo.classList.add("favorito-item__titulo");
        titulo.textContent = livro.titulo;

        const autor = document.createElement("p");
        autor.classList.add("favorito-item__autor");
        autor.textContent = livro.autor;

        info.appendChild(titulo);
        info.appendChild(autor);

        const acoes = document.createElement("div");
        acoes.classList.add("favorito-item__acoes");

        const botaoVer = document.createElement("button");
        botaoVer.type = "button";
        botaoVer.classList.add("favorito-item__botao");
        botaoVer.textContent = "Ver";
        botaoVer.dataset.acao = "detalhes";
        botaoVer.dataset.id = livro.id;

        const botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.classList.add("favorito-item__remover");
        botaoRemover.textContent = "Remover";
        botaoRemover.dataset.acao = "remover-favorito";
        botaoRemover.dataset.id = livro.id;

        acoes.appendChild(botaoVer);
        acoes.appendChild(botaoRemover);

        item.appendChild(imagem);
        item.appendChild(info);
        item.appendChild(acoes);

        listaFavoritos.appendChild(item);

    });

}

// abrir e fechat o painel de pesquisa

botaoAbrirPesquisa.addEventListener("click", function() {

    const painelFechado = painelPesquisa.hidden;

    painelPesquisa.hidden = !painelFechado;

    botaoAbrirPesquisa.setAttribute(
        "aria-expanded",
        String(painelFechado)
    );

    if (painelFechado) {
        painelFavoritos.hidden = true;
        botaoAbrirFavoritos.setAttribute("aria-expanded", "false");
        campoPesquisa.focus();
    }

});


// abrir e fechar o painel de favoritos

botaoAbrirFavoritos.addEventListener("click", function() {

    const painelFechado = painelFavoritos.hidden;

    painelFavoritos.hidden = !painelFechado;

    botaoAbrirFavoritos.setAttribute(
        "aria-expanded",
        String(painelFechado)
    );

    if (painelFechado) {
        painelPesquisa.hidden = true;
        botaoAbrirPesquisa.setAttribute("aria-expanded", "false");
    }

});


// limpar lista de favoritos

limparFavoritos.addEventListener("click", function() {

    favoritos = [];

    salvarFavoritos();
    atualizarCatalogo();
    renderizarFavoritos();

});


// pesquisar livros

formPesquisa.addEventListener("submit", function(event) {

    event.preventDefault();

    termoPesquisa = campoPesquisa.value.trim();

    if (termoPesquisa === "") {

        mensagemResultados.textContent =
            "Digite o nome de um livro ou autor para realizar a pesquisa.";

        campoPesquisa.focus();

        return;
    }

    buscarLivrosAPI(termoPesquisa);

});


campoPesquisa.addEventListener("input", function() {

    termoPesquisa = campoPesquisa.value.trim();

    if (termoPesquisa === "") {
        livros = livrosCatalogo.slice();
    }

    atualizarCatalogo();

});


// filtrar por categoria

botoesCategoria.forEach(function(botao) {

    botao.addEventListener("click", function() {

        categoriaSelecionada = botao.dataset.category;
        livros = livrosCatalogo.slice();

        botoesCategoria.forEach(function(item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        atualizarCatalogo();

    });

});


// limpar pesquisas e filtros

limparFiltros.addEventListener("click", function() {

    campoPesquisa.value = "";

    termoPesquisa = "";

    categoriaSelecionada = "Todas";

    livros = livrosCatalogo.slice();

    botoesCategoria.forEach(function(botao) {

        botao.classList.remove("ativo");

        if (botao.dataset.category === "Todas") {
            botao.classList.add("ativo");
        }

    });

    atualizarCatalogo();

});

//abrir detalhes do livro

async function abrirDetalhes(id) {

    const livro = buscarLivroPorId(id);

    if (!livro) {
        return;
    }

    conteudoModal.innerHTML = "";

    const imagem = document.createElement("img");
    imagem.src = livro.imagem;
    imagem.alt = "Capa do livro " + livro.titulo;
    imagem.classList.add("modal-livro__imagem");

    const titulo = document.createElement("h2");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + livro.autor;

    const categoria = document.createElement("p");
    categoria.textContent = "Categoria: " + livro.categoria;

    const descricao = document.createElement("p");
    descricao.textContent = livro.descricao || "Carregando descrição...";

    const botaoFavorito = document.createElement("button");
    botaoFavorito.type = "button";
    botaoFavorito.classList.add("livro-card__favorito", "modal-livro__favorito");

    const estaFavoritado = ehFavorito(livro.id);

    if (estaFavoritado) {
        botaoFavorito.classList.add("favoritado");
        botaoFavorito.textContent = "♥ Remover dos favoritos";
    } else {
        botaoFavorito.textContent = "♡ Adicionar aos favoritos";
    }

    botaoFavorito.addEventListener("click", function() {

        alternarFavorito(livro.id);

        const agoraFavoritado = ehFavorito(livro.id);

        if (agoraFavoritado) {
            botaoFavorito.classList.add("favoritado");
            botaoFavorito.textContent = "♥ Remover dos favoritos";
        } else {
            botaoFavorito.classList.remove("favoritado");
            botaoFavorito.textContent = "♡ Adicionar aos favoritos";
        }

    });

    conteudoModal.appendChild(imagem);
    conteudoModal.appendChild(titulo);
    conteudoModal.appendChild(autor);
    conteudoModal.appendChild(categoria);
    conteudoModal.appendChild(descricao);
    conteudoModal.appendChild(botaoFavorito);

    modalLivro.showModal();

    if (!livro.descricao) {
        const textoDescricao = await buscarDescricaoAPI(livro);
        descricao.textContent = textoDescricao;
    }

}


// eventos dos botões

listaLivros.addEventListener("click", function(event) {

    const botaoDetalhes = event.target.closest('[data-acao="detalhes"]');

    if (botaoDetalhes) {
        const id = botaoDetalhes.dataset.id;
        abrirDetalhes(id);
        return;
    }

    const botaoFavorito = event.target.closest('[data-acao="favoritar"]');

    if (botaoFavorito) {
        const id = botaoFavorito.dataset.id;
        alternarFavorito(id);
    }

});


// eventos do painel de favoritos

listaFavoritos.addEventListener("click", function(event) {

    const botaoDetalhes = event.target.closest('[data-acao="detalhes"]');

    if (botaoDetalhes) {
        const id = botaoDetalhes.dataset.id;
        painelFavoritos.hidden = true;
        botaoAbrirFavoritos.setAttribute("aria-expanded", "false");
        abrirDetalhes(id);
        return;
    }

    const botaoRemover = event.target.closest('[data-acao="remover-favorito"]');

    if (botaoRemover) {
        const id = botaoRemover.dataset.id;
        alternarFavorito(id);
    }

});


// fechar modal

fecharModal.addEventListener("click", function() {

    modalLivro.close();

});


modalLivro.addEventListener("click", function(event) {

    if (event.target === modalLivro) {
        modalLivro.close();
    }

});

//sorteador clube de leitura
function sortearNumeros(quantidade, min, max) {
    const resultado = [];
    while (resultado.length < quantidade) {
        const n = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!resultado.includes(n)) resultado.push(n);
    }
    return resultado.sort(function(a, b) {
        return a - b;
    });
}

//função chamar nome
function chamarNome(posicaoSorteada) {
    const livro = livros[posicaoSorteada - 1];

    return livro ? livro.titulo : "";
}

//form clube de leitura

formularioClube.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const posicaoSorteada = livros.length > 0
        ? sortearNumeros(1, 1, livros.length)[0]
        : 0;
    const livroEscolhido = chamarNome(posicaoSorteada);

    mensagemInscricao.innerHTML = "<div><h1>Clube do livro</h1><p>Seja bem-vindo " + nome + " ao nosso clube, o livro desse mês é " + livroEscolhido + "</p></div>";

    formularioClube.reset();

});
//inicializa o catalogo pela api e favoritos

carregarCatalogoAPI();
renderizarFavoritos();
