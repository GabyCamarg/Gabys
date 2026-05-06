const input = document.getElementById('campoTexto');
const botao = document.getElementById('botao');
const botaoLimpar = document.getElementById('botaoLimpar');
const lista = document.getElementById('lista');

botao.onclick = function () {
    const texto = input.value.trim();
    if (texto === '') return;

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = texto;

    span.onclick = function (e) {
        e.stopPropagation();
        e.stopImmediatePropagation();

        if (span.style.textDecoration === 'line-through') {
            span.style.textDecoration = 'none';
        } else {
            span.style.textDecoration = 'line-through';
        }
    };

    const btn = document.createElement('button');
    btn.textContent = 'Remover';

    btn.onclick = function (e) {
        e.stopPropagation();
        e.stopImmediatePropagation();
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(btn);
    lista.appendChild(li);

    input.value = '';
};

botaoLimpar.onclick = function () {
    lista.innerHTML = '';
};