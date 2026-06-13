
const CHAVE_STORAGE = "cinematch_filmes";


class Filme {
  constructor(titulo, genero, ano, duracao, nota, capa, trailer, sinopse) {
    // id único baseado no horário de criação (evita repetição)
    this.id = Date.now();

    this.titulo = titulo;
    this.genero = genero;

    this.ano = Number(ano);
    this.duracao = Number(duracao); // duração em minutos
    this.nota = Number(nota);       // nota de 0 a 10

    this.capa = capa;       
    this.trailer = trailer; 
    this.sinopse = sinopse; 
  }
}


function obterFilmes() {
  const dados = localStorage.getItem(CHAVE_STORAGE);

  return dados ? JSON.parse(dados) : [];
}


function salvarFilmes(filmes) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(filmes));
}


const formCadastro = document.getElementById("form-cadastro");

if (formCadastro) {
  // "submit" é disparado quando o usuário clica no botão de enviar
  formCadastro.addEventListener("submit", (evento) => {
    // Impede o comportamento padrão do navegador (recarregar a página)
    evento.preventDefault();

    // 1) Captura os valores digitados/selecionados pelo usuário,
    //    usando o "id" de cada campo do formulário.
    const titulo = document.getElementById("titulo").value.trim();
    const genero = document.getElementById("genero").value;
    const ano = document.getElementById("ano").value;
    const duracao = document.getElementById("duracao").value;
    const nota = document.getElementById("nota").value;
    const capa = document.getElementById("capa").value.trim();
    const trailer = document.getElementById("trailer").value.trim();
    const sinopse = document.getElementById("sinopse").value.trim();

    // Elemento onde mostramos mensagens de sucesso/erro ao usuário
    const statusEl = document.getElementById("form-status");

    if (!titulo || !genero || !ano || !duracao || !nota || !capa || !trailer || !sinopse) {
      statusEl.textContent = "Preencha todos os campos antes de salvar.";
      return; // interrompe a função, não salva nada
    }

    // 3) Cria uma nova instância de Filme com os dados do formulário
    const novoFilme = new Filme(titulo, genero, ano, duracao, nota, capa, trailer, sinopse);

    const filmes = obterFilmes();
    filmes.push(novoFilme);
    salvarFilmes(filmes);

    // 5) Feedback visual para o usuário e limpeza do formulário
    statusEl.textContent = `"${novoFilme.titulo}" foi salvo na sua videoteca!`;
    formCadastro.reset();


  });
}
