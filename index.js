const btn = document.getElementById('botao-clique');
const num = document.getElementById('numero-contador');
let c = 0;

btn.addEventListener('click', () => num.textContent = ++c);