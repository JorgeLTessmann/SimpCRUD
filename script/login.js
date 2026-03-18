const campos = document.querySelectorAll("input[required]");
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById("senha");
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
const botao = document.querySelector("button");

botao.disabled = true;

campos.forEach(campo => {
    campo.addEventListener("input", () => {
        const todosPreenchidos = Array.from(campos).every(c => c.value.trim() !== "");
        botao.disabled = !todosPreenchidos;
    });
});

function verificarLogin() {
    const usuarioEncontrado = usuarios.find(u => u.email === emailInput.value);

    if (!usuarioEncontrado) {
        return false;
    }

    if (usuarioEncontrado.senha === senhaInput.value.trim()) {
        return true;
    }

    return false;
}

botao.addEventListener("click", function () {

    if (verificarLogin()) {
        const usuarioEncontrado = usuarios.find(u => u.email === emailInput.value.trim());

        localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));

        alert("login realizado com sucesso.");
        window.location.href = "./telaExibir.html";
    } else {
        alert("Email ou senha inválidos.");
    }

});
