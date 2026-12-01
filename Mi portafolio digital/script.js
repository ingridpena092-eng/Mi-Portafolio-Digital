
console.log("Bienvenido a mi portafolio digital");


const tarjetas = document.querySelectorAll(".tarjeta");

tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("mouseenter", () => {
        tarjeta.style.transform = "translateY(-7px)";
    });

    tarjeta.addEventListener("mouseleave", () => {
        tarjeta.style.transform = "translateY(0)";
    });
});


const footer = document.querySelector("footer");

if (footer) {
    const anio = new Date().getFullYear();
    const mensaje = document.createElement("p");
    mensaje.textContent = "© " + anio + " - Mi Portafolio Digital";
    footer.appendChild(mensaje);
}
