const heartsContainer = document.getElementById("hearts");
const button = document.getElementById("celebrateBtn");

// Floating hearts animation 💖
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 300);

// Button click surprise 🎉
button.addEventListener("click", () => {
  document.body.innerHTML = `
    <h1 style="margin-top:150px;">
      Happy 1st Meet Anniversary 💖<br>
      Darshan ❤️ Pooja
    </h1>
    <p style="font-size:22px;">
      26 March 2025 — The day my life changed forever ✨<br><br>
      I’m so lucky to have you 💕
    </p>
  `;
});