const campoTamanho = document.getElementById('tamanho');
const botaoMenos = document.getElementById('menos');
const botaoMais = document.getElementById('mais');
const botaoGerar = document.getElementById('gerar');
const botaoCopiar = document.getElementById('copiar');
const campoSenha = document.getElementById('senha');
const aviso = document.getElementById('aviso');
const textoSeguranca = document.getElementById('textoSeguranca');
const barraSeguranca = document.getElementById('barraSeguranca');

const checkMaiusculas = document.getElementById('maiusculas');
const checkMinusculas = document.getElementById('minusculas');
const checkNumeros = document.getElementById('numeros');
const checkSimbolos = document.getElementById('simbolos');

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
const numeros = '0123456789';
const simbolos = '!@#$%&*?';

function pegarTamanho() {
    let tamanho = Number(campoTamanho.value);

    if (tamanho < 4) tamanho = 4;
    if (tamanho > 32) tamanho = 32;

    campoTamanho.value = tamanho;
    return tamanho;
}

function montarCaracteres() {
    let caracteres = '';

    if (checkMaiusculas.checked) caracteres += letrasMaiusculas;
    if (checkMinusculas.checked) caracteres += letrasMinusculas;
    if (checkNumeros.checked) caracteres += numeros;
    if (checkSimbolos.checked) caracteres += simbolos;

    return caracteres;
}

function gerarSenha() {
    const tamanho = pegarTamanho();
    const caracteres = montarCaracteres();
    let senha = '';

    aviso.textContent = '';

    if (caracteres.length === 0) {
        campoSenha.value = '';
        aviso.textContent = 'Escolha pelo menos uma opção.';
        atualizarSeguranca(0, 0);
        return;
    }

    for (let i = 0; i < tamanho; i++) {
        const posicao = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[posicao];
    }

    campoSenha.value = senha;
    atualizarSeguranca(tamanho, caracteres.length);
}

function atualizarSeguranca(tamanho, quantidadeCaracteres) {
    const pontos = tamanho + quantidadeCaracteres / 10;

    if (pontos === 0) {
        textoSeguranca.textContent = 'Nenhuma';
        barraSeguranca.style.width = '0%';
        barraSeguranca.style.background = '#b0b7c3';
    } else if (pontos < 12) {
        textoSeguranca.textContent = 'Fraca';
        barraSeguranca.style.width = '30%';
        barraSeguranca.style.background = '#e15f5f';
    } else if (pontos < 18) {
        textoSeguranca.textContent = 'Boa';
        barraSeguranca.style.width = '65%';
        barraSeguranca.style.background = '#4f7df3';
    } else {
        textoSeguranca.textContent = 'Forte';
        barraSeguranca.style.width = '100%';
        barraSeguranca.style.background = '#2e9f6e';
    }
}

botaoMenos.addEventListener('click', () => {
    campoTamanho.value = pegarTamanho() - 1;
    gerarSenha();
});

botaoMais.addEventListener('click', () => {
    campoTamanho.value = pegarTamanho() + 1;
    gerarSenha();
});

botaoGerar.addEventListener('click', gerarSenha);
campoTamanho.addEventListener('change', gerarSenha);

[checkMaiusculas, checkMinusculas, checkNumeros, checkSimbolos].forEach((checkbox) => {
    checkbox.addEventListener('change', gerarSenha);
});

botaoCopiar.addEventListener('click', async () => {
    if (!campoSenha.value) {
        aviso.textContent = 'Gere uma senha primeiro.';
        return;
    }

    try {
        await navigator.clipboard.writeText(campoSenha.value);
        aviso.textContent = 'Senha copiada!';
    } catch (erro) {
        campoSenha.select();
        document.execCommand('copy');
        aviso.textContent = 'Senha copiada!';
    }
});

gerarSenha();
