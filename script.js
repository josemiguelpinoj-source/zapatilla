
document.querySelectorAll(".card").forEach(card => {
  const status = card.dataset.status;
  const badge = card.querySelector(".badge");
  const button = card.querySelector("button");
  const title = card.querySelector("h2").textContent;

  const statusMap = {
    new: "NEW",
    oferta: "Oferta",
    unavailable: "UNAVAILABLE"
  };

  badge.textContent = statusMap[status] || status.toUpperCase();

  if (status === "unavailable") {
    button.disabled = true;
    button.textContent = "Unavailable";
  }

  button.addEventListener("click", () => {
    if (!button.disabled) {
      alert(`Producto seleccionado: ${title}`);
    }
  });
});