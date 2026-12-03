// Menu mobile
const btnMenu = document.getElementById("btn-menu");
const menuNav = document.getElementById("menu-nav");

if (btnMenu && menuNav) {
  btnMenu.addEventListener("click", () => {
    menuNav.classList.toggle("aberto");
  });
}

// Filtro de categorias (Todos, Campo, Society, Futsal)
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const cardsProduto = document.querySelectorAll(".card-produto");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
    botao.classList.add("ativo");

    const categoria = botao.dataset.filtro;

    cardsProduto.forEach((card) => {
      if (categoria === "todos" || card.dataset.categoria === categoria) {
        card.classList.remove("oculto");
      } else {
        card.classList.add("oculto");
      }
    });
  });
});

// Botões "Selecionar Modelo" / "Reservar" preenchem o select e rolam até o formulário
const botoesSelecionar = document.querySelectorAll(".btn-selecionar");
const selectModelo = document.getElementById("modelo");
const secaoReserva = document.getElementById("reserva");

botoesSelecionar.forEach((botao) => {
  botao.addEventListener("click", () => {
    const modeloEscolhido = botao.dataset.modelo;
    if (selectModelo && modeloEscolhido) {
      for (let i = 0; i < selectModelo.options.length; i++) {
        if (selectModelo.options[i].value.includes(modeloEscolhido.split(" (")[0])) {
          selectModelo.selectedIndex = i;
          break;
        }
      }
    }
    if (secaoReserva) {
      secaoReserva.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Envio do formulário de reserva com feedback imediato
const formReserva = document.getElementById("form-reserva");
const mensagemRetorno = document.getElementById("mensagem-retorno");

if (formReserva && mensagemRetorno) {
  formReserva.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const modelo = document.getElementById("modelo").value;
    const tamanho = document.getElementById("tamanho").value;
    const entrega = document.querySelector('input[name="entrega"]:checked').value;
    const comMeiao = document.getElementById("meiao-extra").checked;

    const extraTexto = comMeiao ? " + Meião antiderrapante" : "";

    mensagemRetorno.textContent = `Reserva confirmada para ${nome}: ${modelo}, tamanho ${tamanho} (${entrega}${extraTexto}).`;
    formReserva.reset();
  });
}