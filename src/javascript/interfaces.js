//abrir e fechar o menu no telemóvel
const botaoMenu = document.querySelector(".botao-menu");
const menuPrincipal = document.querySelector(".menu-principal");
const linksMenu = document.querySelectorAll(".link-menu");
const paginaAtual = window.location.pathname;

//adicionar evento de clique ao botão de menu
botaoMenu.addEventListener("click", () => {
  menuPrincipal.classList.toggle("active");
  //alterar o ícone do botão de menu
  const iconeMenu = botaoMenu.querySelector("i");
  iconeMenu.classList.toggle("fa-bars");
  iconeMenu.classList.toggle("fa-times");
});

//identificar a página atual e adicionar a classe "link-menu-ativo" ao link correspondente
linksMenu.forEach((link) => {
  link.classList.remove("link-menu-ativo");
  if (new URL(link.href).pathname === paginaAtual) {
    link.classList.add("link-menu-ativo");
  }
});
