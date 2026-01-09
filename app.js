// Matn animatsiyasi
const text = document.querySelector(".animated-text");
text.style.opacity = 0;

window.addEventListener("load", () => {
    text.style.transition = "1.5s";
    text.style.opacity = 1;
});

// Tugma bosilganda alert
document.querySelector(".main-btn").addEventListener("click", () => {
    alert("Biz siz bilan tez orada bog‘lanamiz 🚀");
});