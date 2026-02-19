const playBtn = document.querySelector(".controls button:nth-child(2)");

playBtn.addEventListener("click", () => {
  playBtn.textContent = playBtn.textContent === "▶" ? "⏸" : "▶";
});
