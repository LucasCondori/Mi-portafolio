console.log("Portafolio cargado correctamente ✨");

// Scroll suave
document.querySelectorAll('.menu a').forEach(enlace => {
    enlace.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(enlace.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});
