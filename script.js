const botoes = document.querySelectorAll('.btn-proximo');

botoes.forEach(botao => {
    botao.addEventListener('click', function() {
        const atual = document.querySelector('.passo.ativo');
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');
        const proximoPasso = document.getElementById(proximoPassoId);

        if (atual) {
            atual.classList.remove('ativo');
        }
        
        if (proximoPasso) {
            proximoPasso.classList.add('ativo');
        }
    });
});
