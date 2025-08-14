document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)";

const hello = document.createElement("h1");
hello.textContent = "Hello world";
hello.style.fontSize = "4rem";
hello.style.fontFamily = "Arial, sans-serif";
hello.style.color = "#fff";
hello.style.opacity = "0";
hello.style.transition = "opacity 2s, transform 2s";
hello.style.transform = "scale(0.8)";

document.body.appendChild(hello);

setTimeout(() => {
    hello.style.opacity = "1";
    hello.style.transform = "scale(1)";
}, 500);
setTimeout(() => {
    hello.style.opacity = "0";
    hello.style.transform = "scale(0.8)";
}, 2500);
// Matrix background effect
const canvas = document.createElement("canvas");
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100vw";
canvas.style.height = "100vh";
canvas.style.zIndex = "-1";
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");
const fontSize = 18;
const columns = Math.floor(canvas.width / fontSize);
const drops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";
    ctx.fillStyle = "#0f0";
    for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? "1" : "0";
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 50);

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
document.addEventListener("DOMContentLoaded", () => {
    drawMatrix();
});
document.body.style.background = "#000";
hello.style.color = "#000";
canvas.style.background = "#000";
ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.font = fontSize + "px monospace";
ctx.fillStyle = "#0f0";
for (let i = 0; i < columns * 10; i++) {
    const x = Math.floor(Math.random() * canvas.width);
    const y = Math.floor(Math.random() * canvas.height);
    const text = Math.random() > 0.5 ? "1" : "0";
    ctx.fillText(text, x, y);
}
document.body.style.background = "linear-gradient(135deg, #000 0%, #000 100%)";
document.body.style.color = "#0f0";
// Cambia el color de los dígitos Matrix a azul claro
ctx.fillStyle = "#66a6ff";

// Crea contenedor de pestañas
const tabsContainer = document.createElement("div");
tabsContainer.style.position = "absolute";
tabsContainer.style.top = "40px";
tabsContainer.style.left = "50%";
tabsContainer.style.transform = "translateX(-50%)";
tabsContainer.style.display = "flex";
tabsContainer.style.gap = "16px";
tabsContainer.style.zIndex = "2";

// Lista de distribuciones
const distros = [
    { name: "Ubuntu", color: "#89f7fe" },
    { name: "Fedora", color: "#66a6ff" },
    { name: "Arch", color: "#5edfff" },
    { name: "Debian", color: "#aeefff" }
];

let activeTab = 0;

// Crea pestañas
distros.forEach((distro, idx) => {
    const tab = document.createElement("button");
    tab.textContent = distro.name;
    tab.style.padding = "12px 32px";
    tab.style.border = "none";
    tab.style.borderRadius = "18px 18px 0 0";
    tab.style.background = `rgba(102, 166, 255, ${activeTab === idx ? "0.7" : "0.3"})`;
    tab.style.color = "#fff";
    tab.style.fontSize = "1.2rem";
    tab.style.fontFamily = "Arial, sans-serif";
    tab.style.cursor = "pointer";
    tab.style.boxShadow = activeTab === idx ? "0 4px 16px rgba(102,166,255,0.2)" : "none";
    tab.style.transition = "background 0.3s, box-shadow 0.3s";
    tab.addEventListener("click", () => {
        activeTab = idx;
        updateTabs();
        showTabContent();
    });
    tabsContainer.appendChild(tab);
});

document.body.appendChild(tabsContainer);

// Contenido de pestaña
const tabContent = document.createElement("div");
tabContent.style.position = "absolute";
tabContent.style.top = "90px";
tabContent.style.left = "50%";
tabContent.style.transform = "translateX(-50%)";
tabContent.style.minWidth = "320px";
tabContent.style.maxWidth = "90vw";
tabContent.style.padding = "32px";
tabContent.style.borderRadius = "0 0 18px 18px";
tabContent.style.background = "rgba(102,166,255,0.25)";
tabContent.style.color = "#fff";
tabContent.style.fontSize = "1.1rem";
tabContent.style.fontFamily = "Arial, sans-serif";
tabContent.style.boxShadow = "0 8px 32px rgba(102,166,255,0.15)";
tabContent.style.zIndex = "2";
document.body.appendChild(tabContent);

function updateTabs() {
    Array.from(tabsContainer.children).forEach((tab, idx) => {
        tab.style.background = `rgba(102, 166, 255, ${activeTab === idx ? "0.7" : "0.3"})`;
        tab.style.boxShadow = activeTab === idx ? "0 4px 16px rgba(102,166,255,0.2)" : "none";
    });
}

function showTabContent() {
    const distro = distros[activeTab];
    tabContent.textContent = `Bienvenido a ${distro.name}. Esta es una distribución Linux simple y optimizada.`;
}

updateTabs();
showTabContent();

// Cambia fondo y Matrix a azul transparente
document.body.style.background = "linear-gradient(135deg, rgba(102,166,255,0.7) 0%, rgba(137,247,254,0.7) 100%)";
canvas.style.background = "rgba(102,166,255,0.2)";
ctx.fillStyle = "rgba(102,166,255,0.15)";

// Actualiza Matrix para usar azul claro
function drawMatrix() {
    ctx.fillStyle = "rgba(102,166,255,0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";
    ctx.fillStyle = "#66a6ff";
    for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? "1" : "0";
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 50);
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Fondo interactuable de Linux (iconos arrastrables)
const linuxIcons = [
    { name: "Terminal", emoji: "💻" },
    { name: "Carpeta", emoji: "📁" },
    { name: "Configuración", emoji: "⚙️" },
    { name: "Navegador", emoji: "🌐" }
];

linuxIcons.forEach((icon, idx) => {
    const iconDiv = document.createElement("div");
    iconDiv.textContent = icon.emoji;
    iconDiv.title = icon.name;
    iconDiv.style.position = "absolute";
    iconDiv.style.left = `${60 + idx * 80}px`;
    iconDiv.style.top = "calc(100vh - 100px)";
    iconDiv.style.fontSize = "2.5rem";
    iconDiv.style.cursor = "grab";
    iconDiv.style.userSelect = "none";
    iconDiv.style.zIndex = "3";
    iconDiv.style.transition = "box-shadow 0.2s";
    iconDiv.style.boxShadow = "0 2px 8px rgba(102,166,255,0.15)";
    document.body.appendChild(iconDiv);

    let dragging = false, offsetX = 0, offsetY = 0;

    iconDiv.addEventListener("mousedown", (e) => {
        dragging = true;
        offsetX = e.clientX - iconDiv.offsetLeft;
        offsetY = e.clientY - iconDiv.offsetTop;
        iconDiv.style.boxShadow = "0 8px 24px rgba(102,166,255,0.25)";
        iconDiv.style.cursor = "grabbing";
    });

    document.addEventListener("mousemove", (e) => {
        if (dragging) {
            iconDiv.style.left = `${e.clientX - offsetX}px`;
            iconDiv.style.top = `${e.clientY - offsetY}px`;
        }
    });

    document.addEventListener("mouseup", () => {
        if (dragging) {
            dragging = false;
            iconDiv.style.boxShadow = "0 2px 8px rgba(102,166,255,0.15)";
            iconDiv.style.cursor = "grab";
        }
    });
});
// Ajusta posición de los iconos al redimensionar
window.addEventListener("resize", () => {
    linuxIcons.forEach((iconDiv, idx) => {
        iconDiv.style.left = `${60 + idx * 80}px`;
        iconDiv.style.top = "calc(100vh - 100px)";
    });
});
