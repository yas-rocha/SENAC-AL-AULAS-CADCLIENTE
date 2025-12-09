const formLogin = document.getElementById("formLogin");
const msg = document.getElementById("msgLogin");
const btnExemplo = document.getElementById("btnExemplo");

// credenciais simples (poderia vir de banco)
const usuarioPadrao = {
  email: "yrocha604@gmail.com",
  senha: "12345678"
};

// botão "Usar exemplo"
btnExemplo.addEventListener("click", () => {
  document.getElementById("loginEmail").value = usuarioPadrao.email;
  document.getElementById("loginSenha").value = usuarioPadrao.senha;
});

// login
formLogin.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const senha = document.getElementById("loginSenha").value.trim();

  if (email === usuarioPadrao.email && senha === usuarioPadrao.senha) {
    localStorage.setItem("logado", "true");
    window.location.href = "index.html"; // sua página CadCliente
  } else {
    msg.textContent = "E-mail ou senha incorretos.";
  }
});