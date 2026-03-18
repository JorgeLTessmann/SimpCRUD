const campos = document.querySelectorAll("input[required]");
const botao = document.querySelector('button');
const emailInput = document.getElementById('email');
const nomeInput = document.getElementById("nome");
const senhaInput = document.getElementById("senha");

botao.disabled = true;

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function obterUsuario() {
    const usuariosSalvos = localStorage.getItem("usuarios");

    if (usuariosSalvos) {
        return JSON.parse(usuariosSalvos);
    }

    return []
};

function salvaUsuario(usuarios) {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function ValidarCampos() {
    const todosPreenchidos = Array.from(campos).every(campo => campo.value.trim() !== "");
    const emailValido = validarEmail(emailInput.value);

    botao.disabled = !(todosPreenchidos && emailValido);
}

campos.forEach(campo => {
    campo.addEventListener("input", ValidarCampos);
});

botao.addEventListener("click", function () {
    const usuarios = obterUsuario();
    const emailDigitado = emailInput.value.trim().toLowerCase();

    const emailJaExiste = usuarios.some(usuario =>
        usuario.email.trim().toLowerCase() === emailDigitado
    );

    if (emailJaExiste) {
        alert("Esse email já está cadastrado.");
        return;
    }

    const novoUsuario = {
        id: usuarios.length + 1,
        nome: nomeInput.value.trim(),
        email: emailDigitado,
        senha: senhaInput.value.trim()
    };

    usuarios.push(novoUsuario);
    salvaUsuario(usuarios);

    alert("Cadastro realizado com sucesso.");
    window.location.href = "./login.html";
});