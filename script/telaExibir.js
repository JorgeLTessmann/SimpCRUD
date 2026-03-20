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

const [btnEditar, btnExcluir] = document.querySelectorAll(".buttons button");

btnEditar.addEventListener("click", () => {
    const campos = ["nome", "email", "Senha"];
    const chaves = ["nome", "email", "senha"];

    if (btnEditar.textContent === "Editar") {
        campos.forEach((id, i) => {
            const span = document.getElementById(id);
            const input = document.createElement("input");
            input.value = usuarioLogado[chaves[i]];
            input.id = id;
            span.replaceWith(input);
        });
        btnEditar.textContent = "Salvar";
    } else {
        campos.forEach((id, i) => {
            const input = document.getElementById(id);
            const novoValor = input.value.trim();
            if (!novoValor) return;

            usuarioLogado[chaves[i]] = novoValor;

            const span = document.createElement("span");
            span.id = id;
            span.textContent = novoValor;
            input.replaceWith(span);
        });

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const idx = usuarios.findIndex(u => u.email === usuarioLogado.email);
        if (idx !== -1) usuarios[idx] = usuarioLogado;

        localStorage.setItem("usuarioLogado", JSON.stringify(usuarioLogado));
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        btnEditar.textContent = "Editar";
    }
});

btnExcluir.addEventListener("click", () => {
    if (!confirm("Deseja excluir sua conta? Esta ação não pode ser desfeita.")) return;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const novosUsuarios = usuarios.filter(u => u.email !== usuarioLogado.email);

    localStorage.setItem("usuarios", JSON.stringify(novosUsuarios));
    localStorage.removeItem("usuarioLogado");
    window.location.href = "./login.html";
});