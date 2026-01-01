const generateBtn = document.getElementById("generate-btn");
const palette = document.getElementById("color-palette");

generateBtn.addEventListener("click", generateColors);

function generateColors() {
  palette.innerHTML = "";

  const count = document.getElementById("num-colors-input").value;
  const format = document.getElementById("color-format-input").value;

  for (let i = 0; i < count; i++) {
    let color;

    if (format === "rgb") {
      color = randomRGB();
    } 
    else if (format === "hsl") {
      color = randomHSL();
    } 
    else {
      color = randomHex();
    }

    createColorBox(color);
  }
}

function createColorBox(color) {
  const box = document.createElement("div");
  box.className =
    "w-36 h-36 rounded-lg shadow flex items-center justify-center text-white font-bold";

  box.style.backgroundColor = color;
  box.innerText = color;

  palette.appendChild(box);

  box.addEventListener("click", () => {
  navigator.clipboard.writeText(color);
  box.innerText = "Copied!";
  setTimeout(() => (box.innerText = color), 800);
});

}

function randomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function randomHex() {
  let hex = "#";
  const letters = "0123456789ABCDEF";

  for (let i = 0; i < 6; i++) {
    hex += letters[Math.floor(Math.random() * 16)];
  }

  return hex;
}

function randomHSL() {
  const h = Math.floor(Math.random() * 360); 
  const s = Math.floor(Math.random() * 100); 
  const l = Math.floor(Math.random() * 100); 

  return `hsl(${h}, ${s}%, ${l}%)`;
}

