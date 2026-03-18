const nomeSpan = document.getElementById("nome");
const emailSpan = document.getElementById("email");
const senhaSpan = document.getElementById("Senha");

const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuarioLogado) {
    alert("Nenhum usuário está logado.");
    window.location.href = "./login.html";
} else {
    nomeSpan.textContent = usuarioLogado.nome;
    emailSpan.textContent = usuarioLogado.email;
    senhaSpan.textContent = usuarioLogado.senha;
}   