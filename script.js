// array dos livros

const livros = [
    {
        id: 1,
        titulo: "O Senhor dos Anéis",
        autor: "J. R. R. Tolkien",
        categoria: "Fantasia",
        imagem: "img/senhor-dos-aneis.jpg",
        descricao: "Uma aventura épica que acompanha Frodo em uma jornada para destruir um poderoso anel.",
        destaque: true
    },
    {
        id: 2,
        titulo: "1984",
        autor: "George Orwell",
        categoria: "Mistério",
        imagem: "img/1984.jpg",
        descricao: "Uma história sobre uma sociedade controlada por um governo totalitário, onde a liberdade é limitada.",
        destaque: true
    },
    {
        id: 3,
        titulo: "O Pequeno Príncipe",
        autor: "Antoine de Saint-Exupéry",
        categoria: "Fantasia",
        imagem: "img/o-pequeno-principe.jpg",
        descricao: "Um pequeno príncipe viaja por diferentes planetas e aprende importantes lições sobre amizade e amor.",
        destaque: true
    },
    {
        id: 4,
        titulo: "O Iluminado",
        autor: "Stephen King",
        categoria: "Terror",
        imagem: "img/o-iluminado.jpg",
        descricao: "Uma família passa uma temporada em um hotel isolado, onde acontecimentos misteriosos começam a surgir.",
        destaque: false
    },
    {
        id: 5,
        titulo: "Drácula",
        autor: "Bram Stoker",
        categoria: "Terror",
        imagem: "img/dracula.jpg",
        descricao: "Um clássico da literatura que apresenta a história do misterioso Conde Drácula.",
        destaque: false
    },
    {
        id: 6,
        titulo: "O Exorcista",
        autor: "William Peter Blatty",
        categoria: "Terror",
        imagem: "img/o-exorcista.jpg",
        descricao: "Uma história de suspense sobrenatural envolvendo uma família em busca de ajuda.",
        destaque: false
    },
    {
        id: 7,
        titulo: "Orgulho e Preconceito",
        autor: "Jane Austen",
        categoria: "Romance",
        imagem: "img/orgulho-e-preconceito.jpg",
        descricao: "Elizabeth Bennet e o Sr. Darcy enfrentam diferenças sociais, julgamentos e sentimentos.",
        destaque: false
    },
    {
        id: 8,
        titulo: "É Assim que Termina",
        autor: "Colleen Hoover",
        categoria: "Romance",
        imagem: "img/e-assim-que-termina.jpg",
        descricao: "Lily precisa enfrentar escolhas difíceis enquanto busca construir um futuro diferente.",
        destaque: false
    },
    {
        id: 9,
        titulo: "A Culpa é das Estrelas",
        autor: "John Green",
        categoria: "Romance",
        imagem: "img/a-culpa-e-das-estrelas.jpg",
        descricao: "Hazel e Augustus se conhecem em um grupo de apoio e desenvolvem uma amizade especial.",
        destaque: false
    },
    {
        id: 10,
        titulo: "E Não Sobrou Nenhum",
        autor: "Agatha Christie",
        categoria: "Mistério",
        imagem: "img/e-nao-sobrou-nenhum.jpg",
        descricao: "Dez pessoas são convidadas para uma ilha e passam a descobrir segredos surpreendentes.",
        destaque: false
    },
    {
        id: 11,
        titulo: "O Código Da Vinci",
        autor: "Dan Brown",
        categoria: "Mistério",
        imagem: "img/o-codigo-da-vinci.jpg",
        descricao: "Robert Langdon investiga uma sequência de enigmas ligados a obras de arte e acontecimentos históricos.",
        destaque: false
    },
    {
        id: 12,
        titulo: "A Garota no Trem",
        autor: "Paula Hawkins",
        categoria: "Mistério",
        imagem: "img/a-garota-no-trem.jpg",
        descricao: "Uma mulher se envolve em um mistério após observar acontecimentos durante suas viagens de trem.",
        destaque: false
    },
    {
        id: 13,
        titulo: "O Nome do Vento",
        autor: "Patrick Rothfuss",
        categoria: "Fantasia",
        imagem: "img/o-nome-do-vento.jfif",
        descricao: "Kvothe conta sua trajetória, desde a infância até se tornar conhecido por suas habilidades extraordinárias.",
        destaque: false
    },
    {
        id: 14,
        titulo: "Harry Potter e a Pedra Filosofal",
        autor: "J. K. Rowling",
        categoria: "Fantasia",
        imagem: "img/harry-potter.jpg",
        descricao: "Harry descobre que é um bruxo e começa uma nova vida na Escola de Magia e Bruxaria de Hogwarts.",
        destaque: false
    },
    {
        id: 15,
        titulo: "A Guerra dos Tronos",
        autor: "George R. R. Martin",
        categoria: "Fantasia",
        imagem: "img/a-guerra-dos-tronos.jpg",
        descricao: "Famílias poderosas disputam o controle de um reino marcado por conflitos e alianças.",
        destaque: false
    }
];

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


// variaveis de contole

let termoPesquisa = "";
let categoriaSelecionada = "Todas";
let favoritos = carregarFavoritos();


// carregar e salvar favoritos

function carregarFavoritos() {

    const dados = localStorage.getItem("livrosFavoritos");

    if (!dados) {
        return [];
    }

    try {
        return JSON.parse(dados);
    } catch (erro) {
        return [];
    }

}

function salvarFavoritos() {

    localStorage.setItem("livrosFavoritos", JSON.stringify(favoritos));

}

function ehFavorito(id) {

    return favoritos.includes(Number(id));

}

function alternarFavorito(id) {

    const idNumero = Number(id);

    if (ehFavorito(idNumero)) {

        favoritos = favoritos.filter(function(item) {
            return item !== idNumero;
        });

    } else {

        favoritos.push(idNumero);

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

    const livrosFavoritos = livros.filter(function(livro) {
        return ehFavorito(livro.id);
    });

    contadorFavoritos.textContent = livrosFavoritos.length;

    if (livrosFavoritos.length === 0) {

        const mensagemVazia = document.createElement("p");
        mensagemVazia.classList.add("favoritos-vazio");
        mensagemVazia.textContent = "Você ainda não adicionou nenhum livro aos favoritos.";

        listaFavoritos.appendChild(mensagemVazia);

        limparFavoritos.hidden = true;

        return;
    }

    limparFavoritos.hidden = false;

    livrosFavoritos.forEach(function(livro) {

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

    atualizarCatalogo();

});


campoPesquisa.addEventListener("input", function() {

    termoPesquisa = campoPesquisa.value.trim();

    atualizarCatalogo();

});


// filtrar por categoria

botoesCategoria.forEach(function(botao) {

    botao.addEventListener("click", function() {

        categoriaSelecionada = botao.dataset.category;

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

    botoesCategoria.forEach(function(botao) {

        botao.classList.remove("ativo");

        if (botao.dataset.category === "Todas") {
            botao.classList.add("ativo");
        }

    });

    atualizarCatalogo();

});

//abrir detalhes do livro

function abrirDetalhes(id) {

    const livro = livros.find(function(item) {
        return item.id === Number(id);
    });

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
    descricao.textContent = livro.descricao;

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

//form clube de leitura

formularioClube.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    mensagemInscricao.innerHTML = "<div><h1>Clube do livro</h1><p>Seja bem-vindo " + nome + " ao nosso clube, o livro desse mês é O Código Da Vinci</p> </div>"

    formularioClube.reset();

});
//inicializa o catalogo e favoritos

atualizarCatalogo();
renderizarFavoritos();
