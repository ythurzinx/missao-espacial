// Botão para alternar o tema da interface
const botaoTema = document.getElementById("btn-tema");
const botaoStatus = document.getElementById("btn-status");
const statusMissao = document.getElementById("status-missao");
const temperatura = document.getElementById("temperatura");
const energia = document.getElementById("energia");
const comunicacao = document.getElementById("comunicacao");
const sensores = document.getElementById("sensores");
const formulario = document.getElementById("form-missao");
const resultadoForm = document.getElementById("resultado-form");

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("tema-claro");
});

// Atualiza dados simulados da missão
botaoStatus.addEventListener("click", function () {
  const status = ["Operacional", "Em análise", "Estável", "Alerta preventivo"];
  const comunicacoes = ["Online", "Sinal moderado", "Conexão estável"];
  const sensoresLista = ["Ativos", "Verificando", "Sincronizados"];

  const novoStatus = status[Math.floor(Math.random() * status.length)];
  const novaTemperatura = Math.floor(Math.random() * 20) + 18;
  const novaEnergia = Math.floor(Math.random() * 35) + 60;

  statusMissao.textContent = novoStatus;
  temperatura.textContent = novaTemperatura;
  energia.textContent = novaEnergia;
  comunicacao.textContent = comunicacoes[Math.floor(Math.random() * comunicacoes.length)];
  sensores.textContent = sensoresLista[Math.floor(Math.random() * sensoresLista.length)];
});

// Cadastro de informações da missão
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value;
  const nave = document.getElementById("nave").value;
  const observacoes = document.getElementById("observacoes").value;

  resultadoForm.style.display = "block";
  resultadoForm.innerHTML = `
    <strong>Registro realizado com sucesso!</strong><br>
    Operador: ${nome}<br>
    Nave: ${nave}<br>
    Observação: ${observacoes || "Nenhuma observação informada."}
  `;

  formulario.reset();
});
