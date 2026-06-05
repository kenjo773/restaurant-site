const header = document.querySelector("[data-header]");
const form = document.querySelector(".reserve-form");
const note = document.querySelector("[data-form-note]");

const setHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeader();
window.addEventListener("scroll", setHeader, { passive: true });

form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent = "ありがとうございます。内容を確認し、店舗から折り返しご連絡します。";
});
