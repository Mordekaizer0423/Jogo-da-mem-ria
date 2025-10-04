const { forwardRef } = require("react");

const animes = ['pers 1', 'pers 2', 'pers 3', 'pers 4', 'pers 5', 'pers 6']

// estados
let prmeira = null;
let travado = false;
let jogadas = 0;
let acertos = 0;

// referencias
const movesEl = document.getElementById('moves');
const matchEl = document.getElementById('matches')
const area = document.getElementById('game')

// Embaralhar array(lista de elementos)
function Embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function criarCarta(nome) {
    const c = document.getElementById('button');
    c.classname = 'card';
    c.dataset.pers = nome;
    c.textContent = '?';
    c.onclick = () => virar(c);
    return c;
}

function atualizar() {
    movesEl.textContent = jogadas;
    matchEl.textContent = acertos;
}

function iniciar() {
    area.innerHTML = '';
    primera = null;
    travado = false;
    jogadas = 0;
    acertos = 0;
    atualizar();
    Embaralhar([...animes, ...animes])
        .forEach(h => area.appendChild(criarCart (h)));
}

function virar(c) {
    if (travado || c.classList.contains('revelada') || c.classList.contains('certa')) return;
    c.innerHTML = `<img src="images/animes/${ c.dataset.person}.png" alt="${c.dataset.person}
    style="max-width: 70%;">`;

    if (!primeira) {
        primeira = c;
        return;
    }

    jogadas++;
    atualizar();

    if (primeira.dataset.person == c.dataset.person) {
        primeira.classList.add('certa');
        c.classList.add('certa');
        acertos++;
        primeira = null;
        atualizar();
        if (acertos == animes.length) {
            setTimeout(() => alert(`Fim! voce  concluiu em ${jogadas} tentatovas.`), 200);
            
        }
    }   else {
        travado = true;
        setTimeout(() => {
            esconder(primeira);
            esocnder(c);
            primeira = null;
            travado = false;
        }, 800);
    }
}

function esconder(c) {
    c.classList.remove('remove');
    c.textContent = '?';    
}

document.getElementById('restartBtn').onclick = iniciar;
window.addEventListener('DOMContentLoaded', iniciar);

