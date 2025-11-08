// ------------------  MENU BURGER ------------------
// Récupérer bouton
let burgerBouton = document.getElementById("burger");
// Récupérer le menu
let menuBurger = document.querySelector(".menu");

burgerBouton.addEventListener("click", () => {
  burgerBouton.classList.toggle("active");
  menuBurger.classList.toggle("active");
});

// ------------------- DARK MODE ---------------------

const toggle = document.getElementById("boutonModeSombre");
const body = document.body;

// Charger la préférence sauvegardée
if (localStorage.getItem("dark-mode") === "enabled") {
  body.classList.add("dark-mode");
  toggle.checked = true;
}

// Switcher toggle
toggle.addEventListener("change", () => {
  if (toggle.checked) {
    body.classList.add("dark-mode");
    localStorage.setItem("dark-mode", "enabled");
  } else {
    body.classList.remove("dark-mode");
    localStorage.setItem("dark-mode", "disabled");
  }
});
