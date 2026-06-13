
const grid = document.getElementById("movie-grid");


let filmes = obterFilmes();


function renderizarCatalogo() {
  // Limpa o conteúdo atual da grade antes de redesenhar
  grid.innerHTML = "";

  // Se não houver filmes cadastrados, mostra uma mensagem amigável
  if (filmes.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Sua videoteca está vazia</h3>
        <p>Cadastre seu primeiro filme na página "Cadastrar".</p>
      </div>`;
    return; // encerra a função aqui, não há nada mais para desenhar
  }

  filmes.forEach((filme, indice) => {
    // Cria o elemento <article class="card"> dinamicamente
    const card = document.createElement("article");
    card.classList.add("card");


    card.innerHTML = `
      <div class="card-poster-wrap">
        <img src="${filme.capa}" alt="Capa do filme ${filme.titulo}" loading="lazy" />
        <span class="card-genre-tag">${filme.genero}</span>
      </div>
      <div class="card-perforation" aria-hidden="true"></div>
      <div class="card-body">
        <h3 class="card-title" title="${filme.titulo}">${filme.titulo}</h3>
        <div class="card-meta">
          <span>📅 ${filme.ano}</span>
          <span>⏱ ${filme.duracao} min</span>
          <span>⭐ ${filme.nota}</span>
        </div>
        <p>${filme.sinopse}</p>
        <div class="card-trailer">
          <iframe
            src="https://www.youtube.com/embed/${filme.trailer}"
            title="Trailer de ${filme.titulo}"
            allowfullscreen
            loading="lazy"></iframe>
        </div>
        <div class="card-actions">
          <button class="btn-remove" data-indice="${indice}">Remover</button>
        </div>
      </div>
    `;

    // Adiciona o card recém-criado dentro da grade
    grid.appendChild(card);
  });
}


grid.addEventListener("click", (evento) => {
  // Verifica se o elemento clicado tem a classe "btn-remove"
  if (evento.target.classList.contains("btn-remove")) {
    // Recupera o índice do filme guardado no atributo data-indice
    const indice = Number(evento.target.dataset.indice);

    // Remove 1 item do array na posição "indice"
    filmes.splice(indice, 1);

    // Salva o array atualizado no localStorage
    salvarFilmes(filmes);

    // Redesenha a grade e atualiza as estatísticas
    renderizarCatalogo();
    atualizarEstatisticas();
  }
});


function atualizarEstatisticas() {
  const total = filmes.length;

  // reduce: percorre todos os filmes somando a duração de cada um.
  // "acumulado" começa em 0 e vai recebendo a soma parcial.
  const minutosTotais = filmes.reduce((acumulado, filme) => acumulado + filme.duracao, 0);

  // filter: cria um novo array apenas com os filmes que tiverem
  // nota maior ou igual a 8 (exemplo de uso do filter no projeto).
  const filmesBemAvaliados = filmes.filter((filme) => filme.nota >= 8);

  // Converte minutos totais em horas, com 1 casa decimal
  const horas = (minutosTotais / 60).toFixed(1);


  const notaMedia = total > 0
    ? (filmes.reduce((soma, filme) => soma + filme.nota, 0) / total).toFixed(1)
    : 0;

  // Atualiza os elementos do painel de estatísticas no HTML
  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-minutos").innerHTML = `${minutosTotais} <small>min</small>`;
  document.getElementById("stat-horas").innerHTML = `${horas} <small>h</small>`;
  document.getElementById("stat-media").textContent = notaMedia;


  console.log("Filmes com nota >= 8:", filmesBemAvaliados.length);
}

renderizarCatalogo();
atualizarEstatisticas();
