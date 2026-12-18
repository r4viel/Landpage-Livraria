# Projeto Livraria Entre Páginas

## 1. Informações do projeto

- **Nome:** Livraria Entre Páginas
- **Disciplina:** Design Web 1M
- **Tema:** Catálogo virtual de livros
- **Tecnologias:** HTML5, CSS3 e JavaScript puro.

### Integrantes
- Mariana Sophia
- João Felipe
- Rayane Mara
- Emanoelle Dafnee

## 2. Tema, objetivo e público-alvo

O projeto consiste no desenvolvimento de uma interface web interativa para uma livraria fictícia chamada **Entre Páginas**.

O objetivo é apresentar um catálogo de livros organizado por categorias, permitindo que os usuários encontrem obras de seu interesse por meio de pesquisas e filtros. A interface também oferece informações detalhadas sobre cada livro e um formulário de inscrição para um clube de leitura.

**Público-alvo:** leitores de diferentes faixas etárias e interessados em diversos gêneros literários.

## 3. Planejamento e organização da interface

### Seções planejadas
- Página inicial;
- Catálogo de livros organizado por gênero literário;
- Formulário do clube de leitura;
- Rodapé.

### Componentes simples
Botões, links, imagens, textos, parágrafos e campos de formulário.

### Componentes compostos
Barra de navegação (Navbar), seções de livros por gênero literário e cards de livros.

### Variantes visuais
Os cards de livros apresentam cores de destaque diferentes de acordo com o gênero literário, contribuindo para a identificação visual de cada categoria.

### Componentes reutilizados
Os cards de livros são reutilizados nas diferentes categorias, mantendo um padrão visual e estrutural na página.

### Wireframe — Página principal

┌─────────────────────────────────────┐
│ Navbar: logo | links | botão        │
├─────────────────────────────────────┤
│ Hero: título | texto | botão        │
├─────────────────────────────────────┤
│ Cards de livros em destaque         │
│ [Card] [Card] [Card]                │
├─────────────────────────────────────┤
│ Rodapé                              │
└─────────────────────────────────────┘


### Wireframe — Área de formulário

┌─────────────────────────────────────┐
│ Navbar: logo | links | botão        │
├─────────────────────────────────────┤
│ Hero: título | texto                │
├─────────────────────────────────────┤
│ Formulário do clube de leitura      │
│          Botão de enviar            │
├─────────────────────────────────────┤
│ Rodapé                              │
└─────────────────────────────────────┘

## 4. Funcionalidades implementadas

- **Catálogo dinâmico:** apresentação de 15 livros cadastrados em um array de objetos JavaScript.
- **Pesquisa por texto:** permite localizar livros pelo título, autor ou categoria.
- **Normalização de texto:** permite realizar pesquisas sem considerar diferenças entre letras maiúsculas, minúsculas e acentos.
- **Filtros por categoria:** possibilita selecionar livros de acordo com as categorias Terror, Romance, Mistério e Fantasia.
- **Limpeza de filtros:** permite apagar a pesquisa e restaurar a exibição de todos os livros.
- **Detalhes dos livros:** apresenta uma janela modal com capa, título, autor, categoria e descrição da obra.
- **Painel de pesquisa:** botão que abre e fecha o campo de pesquisa.
- **Clube de leitura:** formulário que simula a inscrição do usuário e apresenta uma mensagem de confirmação.
- **Responsividade:** adaptação da interface para diferentes tamanhos de tela.

## 5. Tecnologias e conceitos aplicados

1. **HTML5:** estruturação da página e utilização de elementos semânticos.
2. **CSS3:** estilização dos componentes, organização visual e responsividade.
3. **JavaScript:** implementação das funcionalidades interativas.
4. **Flexbox e Grid:** organização e alinhamento dos elementos da interface.
5. **Media Queries:** adaptação do layout para diferentes tamanhos de tela.
6. **Manipulação do DOM:** criação e atualização dinâmica dos cards de livros.
7. **Eventos JavaScript:** utilização de eventos para pesquisa, filtros, botões e formulários.
8. **Componentização:** organização de elementos reutilizáveis, mantendo consistência visual na interface.

## 6. Componentes e identidade visual

A interface utiliza componentes reutilizáveis, como os cards dos livros, além de botões, campos de formulário, links e elementos de navegação.

As categorias literárias possuem destaques visuais próprios, ajudando a diferenciar os gêneros e tornando a navegação mais intuitiva.

## 7. Registro do uso de inteligência artificial

Durante o desenvolvimento do projeto, foi utilizada a ferramenta ChatGPT como apoio para orientação, esclarecimento de dúvidas, organização e compreensão de algumas partes da implementação.

A IA auxiliou principalmente nos seguintes pontos:

**JavaScript — Pesquisa e filtragem:**

A ferramenta orientou a criação e a organização das variáveis de controle `termoPesquisa` e `categoriaSelecionada`, além de explicar como desenvolver as funções `normalizarTexto()` e `obterLivrosFiltrados()`. Também auxiliou na compreensão da utilização de `filter()`, `includes()` e da normalização de caracteres para realizar pesquisas sem considerar acentos.

**JavaScript — Painel de pesquisa:**

A ferramenta orientou a implementação do evento de clique responsável por abrir e fechar o painel de pesquisa, explicando a utilização da propriedade `hidden`, do método `setAttribute()` e do método `focus()`.

**JavaScript — Eventos de pesquisa e filtros:**

A IA auxiliou na compreensão e implementação dos eventos responsáveis pelo envio da pesquisa, atualização dos resultados durante a digitação, seleção das categorias e limpeza dos filtros.

**JavaScript — Janela modal:**

A ferramenta explicou como localizar os dados de um livro pelo seu ID, organizar suas informações e apresentá-las em uma janela modal utilizando `showModal()` e `close()`.

**HTML — Modal:**

A ferramenta também orientou a utilização do elemento semântico `<dialog>`, explicando sua estrutura, a organização do conteúdo dinâmico e a função do botão responsável pelo fechamento da janela.

A utilização da inteligência artificial teve caráter educativo e de apoio ao desenvolvimento. As orientações foram utilizadas para compreender a lógica, adaptar as implementações ao projeto e esclarecer dúvidas. O grupo permanece responsável pelo código desenvolvido, pelos testes e pela compreensão das funcionalidades apresentadas.

**link dos videos de apresentação**

Apresentação parte 1: https://www.youtube.com/watch?v=-8m0s5vPTDw 
Apresentação parte 2: https://www.youtube.com/watch?v=ZvNR2CLCigI
