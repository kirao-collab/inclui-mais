const menuMobile = document.getElementById("menuMobile");
const navegacao = document.getElementById("navegacao");

menuMobile.addEventListener("click", function () {
    navegacao.classList.toggle("aberto");
    const menuAberto = navegacao.classList.contains("aberto");
    menuMobile.setAttribute("aria-expanded", menuAberto);
});

const mensagemEmBreve =
    document.getElementById("mensagemEmBreve");
const tituloMensagem =
    document.getElementById("tituloMensagem");
const textoMensagem =
    document.getElementById("textoMensagem");
const fecharMensagem =
    document.getElementById("fecharMensagem");
const mensagens = {
    mapa: {
        titulo: "Acessibilidade na Cidade",
        texto: "Disponível em breve! Estamos preparando um mapa para ajudar você a encontrar locais acessíveis na cidade."
    },
    tradutor: {
        titulo: "Tradutor de Libras",
        texto: "Disponível em breve! Estamos trabalhando para facilitar a comunicação por meio da Língua Brasileira de Sinais."
    },
    configuracoes: {
        titulo: "Configurações de Acessibilidade",
        texto: "Disponível em breve! Em breve você poderá personalizar sua experiência no Inclui+."
    }
};
function mostrarMensagem(funcao) {
    const mensagem = mensagens[funcao];
    if (!mensagem) {
        return;
    }
    tituloMensagem.innerText = mensagem.titulo;
    textoMensagem.innerText = mensagem.texto;
    mensagemEmBreve.hidden = false;
    mensagemEmBreve.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
document.querySelectorAll("[data-funcao]").forEach(function(elemento) {
    elemento.addEventListener("click", function(event) {
        event.preventDefault();
        const funcao = elemento.dataset.funcao;
        mostrarMensagem(funcao);
        navegacao.classList.remove("aberto");
        menuMobile.setAttribute("aria-expanded", "false");
    });
});
fecharMensagem.addEventListener("click", function() {
    mensagemEmBreve.hidden = true;
});