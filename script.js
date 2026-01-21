// ================== DADOS ==================
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let refeicoes = JSON.parse(localStorage.getItem("refeicoes")) || [];
let ListadoTreino = JSON.parse(localStorage.getItem("listaDoTreino")) || []; 

// ================== UTIL ==================
function hojeISO() {
  return new Date().toISOString().split("T")[0];
}

function salvarDados() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  localStorage.setItem("refeicoes", JSON.stringify(refeicoes)); 
  localStorage.setItem("ListadoTreino", JSON.stringify(ListadoTreino)); 
}

// ================== RENDER ==================
function renderizar() {
  const listaTarefas = document.getElementById("listaTarefas");
  const listaRefeicoes = document.getElementById("listaRefeicoes");
  const ListadoTreino = document.getElementById("ListadoTreino");
  listaTarefas.innerHTML = "";
  listaRefeicoes.innerHTML = "";
  ListadoTreino.value = ""; 

  // Renderizar tarefas
  tarefas.forEach((t, i) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.concluida;
    checkbox.addEventListener("change", () => toggleTarefa(i));
    li.appendChild(checkbox);

    const texto = document.createTextNode(` ${t.texto} (${t.data}) `);
    li.appendChild(texto);

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "❌";
    btnRemover.addEventListener("click", () => removerTarefa(i));
    li.appendChild(btnRemover);

    listaTarefas.appendChild(li);
  });

  // Renderizar refeições 
  refeicoes.forEach((r, i) => {
    const li = document.createElement("li");
    li.textContent = `${r.texto} (${r.data})`;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "❌";
    btnRemover.addEventListener("click", () => removerRefeicao(i));
    li.appendChild(btnRemover);

    listaRefeicoes.appendChild(li);
  });
}

// ================== TAREFAS ==================
function adicionarTarefa() {
  const texto = document.getElementById("tarefaInput").value.trim();
  const ListadoTreino = document.getElementById("ListadoTreino").value.trim(); 
  const data = document.getElementById("tarefaData").value || hojeISO();

  if (!texto) return alert("Digite o treino");
  if (!ListadoTreino) return alert("Ops! Parece que você esqueceu de preencher sua lista.");
  if (!data) return alert("Você precisa colocar uma data no Treino");

  tarefas.push({ texto, data, ListadoTreino, concluida: false });
  document.getElementById("tarefaInput").value = "";
  salvarDados();
  renderizar();
}

function removerTarefa(i) {
  tarefas.splice(i, 1);
  salvarDados();
  renderizar();
}

function toggleTarefa(i) {
  tarefas[i].concluida = !tarefas[i].concluida;
  salvarDados();
  renderizar();
}

// ================== DIETA ==================
function adicionarRefeicao() {
  const texto = document.getElementById("refeicaoInput").value.trim();
  const data = document.getElementById("refeicaoData").value || hojeISO();

  if (!texto) return alert("Digite a refeição");

  refeicoes.push({ texto, data });
  document.getElementById("refeicaoInput").value = "";
  salvarDados();
  renderizar();
}

function removerRefeicao(i) {
  refeicoes.splice(i, 1);
  salvarDados();
  renderizar();
}

// ================== CHATBOT ==================
function adicionarMensagem(texto) {
  const mensagens = document.getElementById("mensagens");
  const div = document.createElement("div");
  div.className = "mensagem bot";
  div.innerHTML = texto;
  mensagens.appendChild(div);
  mensagens.scrollTop = mensagens.scrollHeight; // rolar para baixo
}

function responder(tipo) {

  if (tipo === "todosTreinos") {
    if (tarefas.length) {
      adicionarMensagem("📋 Todos os treinos:<br>" + tarefas.map(t => `• ${t.texto} ${t.ListadoTreino} (${t.data})`).join("<br>"));
    } else {
      adicionarMensagem("Nenhum treino cadastrado.");
    }
  }

  if (tipo === "dietaCompleta") {
    if (refeicoes.length) {
      adicionarMensagem("🍽️ Dieta completa:<br>" + refeicoes.map(r => `• ${r.texto} (${r.data})`).join("<br>"));
    } else {
      adicionarMensagem("Nenhuma refeição cadastrada.");
    }
  }
}

// ================== INIT ==================
renderizar();
