/* ==============================
   MENU HAMBÚRGUER
============================== */

const button = document.getElementById("hamburguer");
const menu = document.getElementById("menu");

function fecharMenu() {
  menu.classList.remove("ativa");

  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-label", "Abrir menu");
}

button.addEventListener("click", function () {
  const aberto = menu.classList.toggle("ativa");

  button.setAttribute("aria-expanded", String(aberto));

  button.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

/* Fecha o menu ao selecionar uma seção */

menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", fecharMenu);
});

/* Fecha o menu ao pressionar ESC */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menu.classList.contains("ativa")) {
    fecharMenu();
    button.focus();
  }
});

/* Fecha o menu ao clicar fora */

document.addEventListener("click", function (event) {
  const clicouNoMenu = menu.contains(event.target);
  const clicouNoBotao = button.contains(event.target);

  if (!clicouNoMenu && !clicouNoBotao) {
    fecharMenu();
  }
});

/* ==============================
   ENVIAR E-MAIL
============================== */

const emailLink = document.getElementById("email-link");

const email = "joao.victor.amorim.martins@hotmail.com";

const subject = "Contato pelo Portfólio";

const body = `Olá João,

Vim pelo seu portfólio e gostaria de conversar sobre uma oportunidade profissional.

Aguardo seu retorno.`;

emailLink.href =
  `mailto:${email}?subject=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;

/* ==============================
   WHATSAPP
============================== */

const whatsappLink = document.getElementById("whatsapp-link");

const phoneNumber = "5548991682376";

const message =
  "Olá João, vim pelo seu portfólio e gostaria de conversar sobre uma oportunidade profissional.";

whatsappLink.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

/* ==============================
   ANO AUTOMÁTICO DO RODAPÉ
============================== */

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
