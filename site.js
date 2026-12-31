const donationUrl = "";
const el = id => document.getElementById(id);
const slides = [
  ["launcher.png", "Лаунчер Sky Client"],
  ["sv-interface.png", "Настройки HUD"],
  ["sv-atmosphere.png", "Погода и туман"]
];
let slide = 0;
function select(index) {
  slide = (index + slides.length) % slides.length;
  const [file, text] = slides[slide];
  el("caption").textContent = text;
  el("photo").alt = text;
  el("photo").src = "assets/" + file;
  el("count").textContent = (slide + 1) + " / " + slides.length;
}
el("show").onclick = () => { select(0); el("gallery").showModal(); };
el("prev").onclick = () => select(slide - 1);
el("next").onclick = () => select(slide + 1);
el("gallery").onkeydown = event => {
  if (event.key === "ArrowRight") select(slide + 1);
  if (event.key === "ArrowLeft") select(slide - 1);
};
if (donationUrl) el("donate").href = donationUrl;
else el("donate").onclick = event => { event.preventDefault(); el("support").showModal(); };
el("news").onclick = () => {
  el("changes").showModal();
  el("changes").querySelector(".releases").scrollTop = 0;
};
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
}
