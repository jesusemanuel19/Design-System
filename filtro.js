const categoria = document.querySelector("#categoria");
const limpar = document.querySelector("#limpar");
const resultado = document.querySelector("#resultado");
const cartoes = document.querySelectorAll("[data-categoria]");

function atualizarCampanhas() {
  let total = 0;
  for (const cartao of cartoes) {
    const corresponde = categoria.value === "" || cartao.dataset.categoria === categoria.value;
    cartao.hidden = !corresponde;
    total += Number(corresponde);
  }

  if (total === 0) {
    resultado.textContent = "Nenhuma campanha encontrada nesta categoria.";
  } else {
    resultado.textContent = total === 1 ? "1 campanha encontrada." : `${total} campanhas encontradas.`;
  }
}

categoria.addEventListener("change", atualizarCampanhas);
limpar.addEventListener("click", () => {
  categoria.value = "";
  atualizarCampanhas();
  categoria.focus();
});
atualizarCampanhas();