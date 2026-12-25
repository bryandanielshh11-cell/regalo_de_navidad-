function mostrarRegalo() {
    document.getElementById("mensajeRegalo").innerText =
        "¡Sorpresaaaa! ❤️ Este pequeño regalo es solamente para ti.";

    document.getElementById("regalo").scrollIntoView({
        behavior: "smooth"
    });
}

function abrirCarta() {
    const carta = document.getElementById("carta");

    carta.style.display = "block";

    carta.scrollIntoView({
        behavior: "smooth"
    });
}

// Crear nieve
for (let i = 0; i < 35; i++) {
    const copo = document.createElement("div");

    copo.className = "copo";
    copo.innerText = "❄";

    copo.style.left = Math.random() * 100 + "vw";
    copo.style.animationDuration = (4 + Math.random() * 6) + "s";
    copo.style.animationDelay = Math.random() * 5 + "s";
    copo.style.opacity = Math.random();

    document.getElementById("nieve").appendChild(copo);
}
