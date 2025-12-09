//utilitario simples para id
const uuid = () =>
  crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());

let clientes = JSON.parse(localStorage.getItem("clientes") || "[]");

const form = document.getElementById("formCliente");
const msg = document.getElementById("msg");
const campos = {
  id: document.getElementById("id"),
  nome: document.getElementById("nome"),
  email: document.getElementById("email"),
  celular: document.getElementById("celular"),
  obs: document.getElementById("obs"),
};

const busca = document.getElementById("busca");
const tbody = document.querySelector("#tabela tbody");

function salvarLocal() {
  localStorage.setItem("clientes", JSON.stringify(clientes));
}

function validar({ nome, email, celular }) {
  if (!nome || !email || !celular) return "Preencha os campos obrigatórios!";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) return "E-mail inválido!";
  return null;
}

//limpar formulario
function limparForm() {
  campos.id.value = "";
  campos.nome.value = "";
  campos.email.value = "";
  campos.celular.value = "";
  campos.obs.value = "";
  msg.textContent = "";
}

function renderTabela(lista = clientes) {
  tbody.innerHTML = "";

  lista.forEach((c) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${c.nome}</td>
      <td>${c.email}</td>
      <td>${c.celular}</td>
      <td>
        <button class="small" onclick="editar('${c.id}')">Editar</button>
        <button class="small warning" onclick="excluir('${c.id}')">Excluir</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}


//adicionar, atualizar, exkucir
function adicionar(cliente) {
  const erro = validar(cliente);
  if (erro) {
    msg.textContent = erro;
    return;
  }
  cliente.id = uuid();
  clientes.push(cliente);
  salvarLocal();
  renderTabela();
  limparForm();
  msg.textContent = "Cliente cadastrado com sucesso.";
}

//atualizar
function atualizar(id, dados) {
  const erro = validar(dados);
  if (erro) {
    msg.textContent = erro;
    return;
  }
  const idx = clientes.findIndex((c) => c.id === id);
  if (idx >= 0) {
    clientes[idx] = { id, ...dados };
    salvarLocal();
    renderTabela();
    limparForm();
    msg.textContent = "Cliente atualizado com sucesso.";
  }
}

//excluir
function excluir(id) {
  if (!confirm("Deseja realmente excluir este cliente?")) return;
  clientes = clientes.filter((c) => c.id !== id);
  salvarLocal();
  renderTabela();
}

//editar
function editar(id) {
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return;

  campos.id.value = cliente.id;
  campos.nome.value = cliente.nome;
  campos.email.value = cliente.email;
  campos.celular.value = cliente.celular;
  campos.obs.value = cliente.observacoes || "";

  msg.textContent = "Editando registro. Altere e clique em salvar";
}


// submissão do formulário (criar/atualizar)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const dados = {
    nome: campos.nome.value.trim(),
    email: campos.email.value.trim(),
    celular: campos.celular.value.trim(),
    observacoes: campos.obs.value.trim(),
  };

  const id = campos.id.value;

  if (id) atualizar(id, dados);
  else adicionar(dados);
});



//limpar
document.getElementById("btnLimpar").addEventListener("click", limparForm)

//buscar
busca.addEventListener("input", () => {
  const termo = busca.value.toLowerCase().trim();
  if (!termo) {
    renderTabela();
    return;
  }
  const filtrados = clientes.filter(
    (c) =>
      c.nome.toLowerCase().includes(termo) ||
      c.email.toLowerCase().includes(termo)
  );
  renderTabela(filtrados);
})