document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".card");

  card.animate(
    [
      { transform: "translate(-50%,-50%) scale(0.9)", opacity: 0 },
      { transform: "translate(-50%,-50%) scale(1)", opacity: 1 }
    ],
    {
      duration: 800,
      fill: "forwards"
    }
  );
});
