// B1: Footer year updates automatically
document.getElementById("year").textContent = new Date().getFullYear();

// B2: Close the mobile menu after a link or button is tapped
const menu = document.getElementById("mainMenu");
menu.querySelectorAll(".nav-link, .btn").forEach((item) => {
  item.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// B3: Highlight the nav link of the section on screen
const links = document.querySelectorAll(".navbar .nav-link");
const sections = ["home", "about", "rooms", "contact"].map((id) => document.getElementById(id));

function highlightLink() {
  let current = "home";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) {
      current = section.id;
    }
  });
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", highlightLink);
highlightLink();

// Form validation
const form = document.getElementById("bookingForm");
const successAlert = document.getElementById("successAlert");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // Show the success alert 
  successAlert.classList.toggle("d-none", !form.checkValidity());
  form.classList.add("was-validated");
});