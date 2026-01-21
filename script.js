let input = document.getElementById("choices");
let display = document.getElementById("display");

input.addEventListener("input", () => {
    if (!input.value.includes(",")) return;

    let items = input.value.split(",").map(item => item.trim()).filter(item => item !== "");
    display.innerHTML = "";
    items.forEach(text => {
        let div = document.createElement("div");
        div.className = "item";
        div.textContent = text;
        display.appendChild(div);
    });
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        startrandom();
    }
});

function startrandom() {
    let items = document.querySelectorAll(".item");
    if (items.length === 0) return;
    items.forEach(i => i.classList.remove("active"));
    let index = 0;
    let interval = setInterval(() => {
        items.forEach(i => i.classList.remove("active"));
        items[index].classList.add("active");
        index = (index + 1) % items.length;
    }, 100);
    setTimeout(() => {
        clearInterval(interval);
        let winner = Math.floor(Math.random() * items.length);
        items.forEach(i => i.classList.remove("active"));
        items[winner].classList.add("active");
    }, 1000);
}