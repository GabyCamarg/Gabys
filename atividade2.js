const paragrafo = document.querySelector('p');
const botao = document.getElementById('botao');
const botao2 = document.getElementById('botao2');

    botao.addEventListener('click', function() {
        paragrafo.style.color = 'red';
    });

    botao2.addEventListener('click', function() {
        document.body.style.backgroundColor = 'pink'
    });