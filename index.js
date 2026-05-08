// Criei 13 frases lindas! Mude o texto para coisas que vocês viveram juntos.
const listaFrases = [
    "Aniversário com a mamãe ❤️",
    "Seu sorriso ilumina os meus dias!",
    "Nossas viagens inesquecíveis ✈️",
    "Obrigado por sempre cuidar de mim.",
    "Você é a minha maior inspiração ✨",
    "Momentos que guardo no coração...",
    "A mulher mais guerreira que eu conheço!",
    "Companheira para todas as horas.",
    "Amor incondicional e verdadeiro.",
    "Nossas aventuras e risadas soltas!",
    "Você me ensinou o que é o amor.",
    "Sempre me protegendo de tudo.",
    "Feliz Dia das Mães! Eu te amo muito! 🥰"
];

// As 13 fotos configuradas na sequência correta
const listaImagens = [
    "foto/f1.jpg",
    "foto/f2.jpg",
    "foto/f3.jpg",
    "foto/f4.jpg",
    "foto/f5.jpg",
    "foto/f6.jpg",
    "foto/f7.jpg",
    "foto/f8.jpg",
    "foto/f9.jpg",
    "foto/f10.jpg",
    "foto/f11.jpg",
    "foto/f12.jpg",
    "foto/f13.jpg"
];

const frase = document.getElementById('frase');
const imagem = document.getElementById('imagem');
const musica = document.getElementById('musicaFundo');

let indiceAtual = 0;
let ultimoIndice = listaFrases.length - 1;
let musicaJaTocou = false;

// Carrega a primeira foto e a primeira frase assim que o site abre
frase.textContent = listaFrases[0];
imagem.src = listaImagens[0];

function proximaFoto() {
    
    // MÁGICA DA MÚSICA: Dá o play na música no primeiro clique dela!
    if (musicaJaTocou === false) {
        musica.play();
        musicaJaTocou = true; // Avisa o sistema que a música já começou
    }

    // Lógica para avançar as fotos
    if (indiceAtual < ultimoIndice) {
        indiceAtual++; // Avança para a próxima foto
    } else {
        indiceAtual = 0; // Se chegou na última (f13), volta pra primeira (f1)!
    }

    // Atualiza a tela com a foto e frase corretas de acordo com o índice
    frase.textContent = listaFrases[indiceAtual];
    imagem.src = listaImagens[indiceAtual];
}


// --- CÓDIGO NOVO PARA A CARTA SURPRESA ---

// Pega os elementos da carta
const modal = document.getElementById("modalCarta");

// Função para abrir a carta
function abrirCarta() {
    modal.style.display = "block";
    
    // Garante que a música toque se ela abrir a carta antes de clicar na foto
    if (musicaJaTocou === false) {
        musica.play();
        musicaJaTocou = true;
    }
}

// Função para fechar a carta no 'X'
function fecharCarta() {
    modal.style.display = "none";
}

// Se ela clicar fora da carta, fecha também
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

(function injetarCoracoesMoldura() {
  const container = document.querySelector('.imagem-container');
  if (!container) return;
 
  const total = 12;
  const emojis = ['❤', '🩷', '❤', '💛', '❤', '🩷', '❤', '💛', '❤', '🩷', '❤', '💛'];
 
  for (let i = 0; i < total; i++) {
    const span = document.createElement('span');
    span.classList.add('coracao-moldura');
    span.textContent = emojis[i];
    container.appendChild(span);
  }
})();