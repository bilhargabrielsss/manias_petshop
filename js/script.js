// saudação de acordo com a hora do dia, aparece na página inicial
const saudacao = document.getElementById("saudacao");
if (saudacao) {
  const hora = new Date().getHours();
  let texto = "Boa noite";
  if (hora < 12) {
    texto = "Bom dia";
  } else if (hora < 18) {
    texto = "Boa tarde";
  }
  saudacao.textContent = texto + "! Bem-vindo à Manias Petshop";
}

// o calendário não deixa escolher um dia que já passou
const campoData = document.getElementById("data");
if (campoData) {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  campoData.min = agora.getFullYear() + "-" + mes + "-" + dia;
}

// ao enviar o formulário, mostra a confirmação sem recarregar a página
const formulario = document.getElementById("formCadastro");
if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const cliente = document.getElementById("nomeCliente").value;
    const pet = document.getElementById("nomePet").value;
    const servico = document.getElementById("servico").value;
    const metodo = document.querySelector('input[name="metodo"]:checked').value;
    const [ano, mes, dia] = document.getElementById("data").value.split("-");
    const hora = document.getElementById("hora").value;

    document.getElementById("resultado").textContent =
      "Agendamento confirmado! " + cliente + ", " + servico + " para " + pet +
      " (" + metodo + ") no dia " + dia + "/" + mes + "/" + ano + " às " + hora + ".";
    formulario.reset();
  });
}
