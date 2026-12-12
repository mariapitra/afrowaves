//abrir e fechar o menu no telemóvel
const botaoMenu = document.querySelector(".botao-menu");
const menuPrincipal = document.querySelector(".menu-principal");

botaoMenu.addEventListener("click", () => {
  menuPrincipal.classList.toggle("active");
  //alterar o ícone do botão de menu
  const iconeMenu = botaoMenu.querySelector("i");
  iconeMenu.classList.toggle("fa-bars");
  iconeMenu.classList.toggle("fa-times");
});
