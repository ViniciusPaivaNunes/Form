//array pra ficar bonito e facilitar
const banners = [
  {
    titulo: "Matrículas abertas para o próximo ano letivo!",
    descricao: "Garanta sua vaga em Hogwarts e aprenda feitiços, poções e defesa contra as artes das trevas."
  },
  {
    titulo: "Quadribol: torneio entre as casas",
    descricao: "Participe da torcida da sua casa e ajude a conquistar a Taça de Quadribol!"
  },
  {
    titulo: "Clube de Poções",
    descricao: "Encontros semanais para alunos interessados em misturas avançadas e experimentos mágicos."
  }
];

let indiceAtual = 0;

const tituloEl = document.getElementById("banner-titulo");
const descricaoEl = document.getElementById("banner-descricao");
const btnAnterior = document.getElementById("banner-anterior");
const btnProximo = document.getElementById("banner-proximo");

function mostrarBanner(indice) {
  const banner = banners[indice];
  tituloEl.textContent = banner.titulo;
  descricaoEl.textContent = banner.descricao;
}

function proximoBanner() {
  indiceAtual = (indiceAtual + 1) % banners.length;
  mostrarBanner(indiceAtual);
}

function anteriorBanner() {
  indiceAtual = (indiceAtual - 1 + banners.length) % banners.length;
  mostrarBanner(indiceAtual);
}

btnProximo.addEventListener("click", proximoBanner);
btnAnterior.addEventListener("click", anteriorBanner);

// Trocador auto
setInterval(proximoBanner, 6000);

mostrarBanner(indiceAtual);



const formContato = document.getElementById("form-contato");

formContato.addEventListener("submit", function (evento) {
  //recarregador
  evento.preventDefault();

  alert("Mensagem enviada com sucesso!");

//limpador
  formContato.reset();
});
