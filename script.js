const treinos = {
    braço:["Rosca direta", "Tríceps testa", "Flexão de braço"],
    perna:["Agachamento", "Leg press", "Avanço"],
    cardio:["Corrida leve", "Polichinelo", "Pular corda"],
    costas:["Puxada alta", "Remada curvada", "Hiperextensão"],
    ombro:["Desenvolvimento", "Elevação lateral", "Remada alta"],
    peito:["Supino reto", "Flexão", "Crucifixo"]
};

function abrirTreino(tipo){

    document.getElementById("janela").style.display="flex";
    document.getElementById("tituloTreino").innerText="treino de " + tipo;


const lista = document.getElementById("listaExercicios");
 lista.innerHTML=" ";
//const test = localStorage.getItem("meuGato");
//console.log(test)
treinos[tipo].forEach(ex =>{
    let li = document.createElement("li");
    li.innerText = ex;
    lista.appendChild(li);
//localStorage.setItem("meuGato", ["treino 1", "treino 2"]);
});
}
function fecharTreino(){
    document.getElementById("janela").style.display="none";
}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then((registration) => {
      console.log("Service Worker registrado com sucesso:", registration);
    })
    .catch((error) => {
      console.log("Falha ao registrar o Service Worker:", error);
    });
}

/*let treino = document.createElement("li");
treino.textContent = input.value;
lista.appendChild(treino);
*/
let treinoAtual = "";

// Carrega do localStorage (se existir)
if (localStorage.getItem("treinos")) {
  treinos = JSON.parse(localStorage.getItem("treinos"));
}

// Abrir janela de treino
function abrirTreino(tipo) {
  treinoAtual = tipo;
  document.getElementById("janela").style.display = "flex";
  document.getElementById("tituloTreino").innerText = "Treino de " + tipo;
  atualizarLista();
}

// Atualizar lista de exercícios
function atualizarLista() {
  const lista = document.getElementById("listaExercicios");
  lista.innerHTML = "";
  treinos[treinoAtual].forEach((ex, index) => {
    let li = document.createElement("li");
    li.innerHTML = ex + 
      ` <button onclick="removerExercicio(${index})" style="float:right; background:#e74c3c; color:white; border:none; border-radius:5px; padding:2px 6px; cursor:pointer;">x</button>`;
    lista.appendChild(li);
  });
}

// Adicionar novo exercício
function adicionarExercicio() {
  const input = document.getElementById("inputExercicio");
  const valor = input.value.trim();
  if (valor !== "") {
    treinos[treinoAtual].push(valor);
    salvarTreinos();
    atualizarLista();
    input.value = ""; // limpa campo
  }
}

// Remover exercício
function removerExercicio(index) {
  treinos[treinoAtual].splice(index, 1);
  salvarTreinos();
  atualizarLista();
}

// Fechar modal
function fecharTreino() {
  document.getElementById("janela").style.display = "none";
}

// Salvar no localStorage
function salvarTreinos() {
  localStorage.setItem("treinos", JSON.stringify(treinos));
}

function concluirTreino() {
  if (!treinoAtual) return;

  // Usa toLocaleString para incluir a data E o horário
  const agora = new Date().toLocaleString('pt-BR');
  localStorage.setItem("ultimoTreino_" + treinoAtual, agora);

  alert("🎉 Parabéns! Você concluiu o treino de " + treinoAtual + " em " + agora);

  fecharTreino();
}

function atualizarHistorico() {
  const div = document.getElementById("historico");
  div.innerHTML = "<h3>📅 Últimos treinos:</h3>";

  for (let tipo in treinos) {
    const data = localStorage.getItem("ultimoTreino_" + tipo);
    if (data) {
      div.innerHTML += `<p><strong>${tipo}:</strong> ${data}</p>`;
    } else {
      div.innerHTML += `<p><strong>${tipo}:</strong> ainda não concluído</p>`;
    }
  }
}

// Atualiza o histórico sempre que a página carregar
window.onload = atualizarHistorico;