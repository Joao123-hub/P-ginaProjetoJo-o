const repo = "https://github.com/Joao123-hub/ProjetosJoao";
document.querySelectorAll(".repo").forEach(function (a) {
  if (repo) a.href = repo;
});

const botoes = document.querySelectorAll(".filtros button");
const projetos = document.querySelectorAll(".proj");

botoes.forEach(function (b) {
  b.addEventListener("click", function () {
    botoes.forEach(function (x) { x.classList.remove("on"); });
    b.classList.add("on");
    projetos.forEach(function (p) {
      p.hidden = b.dataset.f !== "todos" && p.dataset.t !== b.dataset.f;
    });
  });
});

projetos.forEach(function (p) {
  const card = p.querySelector(".card");
  const janela = p.querySelector("dialog");
  card.addEventListener("click", function () {
    janela.showModal();
    document.body.style.overflow = "hidden";
  });
  p.querySelector(".fechar").addEventListener("click", function () { janela.close(); });
  janela.addEventListener("click", function (e) { if (e.target === janela) janela.close(); });
  janela.addEventListener("close", function () { document.body.style.overflow = ""; });
});

const zoom = document.getElementById("zoom");
const zoomImg = zoom.querySelector("img");
document.querySelectorAll(".prints img").forEach(function (img) {
  img.addEventListener("click", function () {
    zoomImg.src = img.src;
    zoomImg.alt = img.alt;
    zoom.showModal();
    zoom.scrollTop = 0;
  });
});
zoom.addEventListener("click", function (e) {
  if (e.target !== zoomImg) zoom.close();
});
