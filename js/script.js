
const imagenes = document.querySelectorAll(".movible");

let capa = 10;

imagenes.forEach((imagen) => {

    let posicionX = 0;
    let posicionY = 0;

    imagen.addEventListener("pointerdown", (e) => {

        e.preventDefault();

        capa++;
        imagen.style.zIndex = capa;

        const inicioX = e.clientX - posicionX;
        const inicioY = e.clientY - posicionY;

        imagen.setPointerCapture(e.pointerId);
        imagen.style.cursor = "grabbing";

        function mover(evento) {

            posicionX = evento.clientX - inicioX;
            posicionY = evento.clientY - inicioY;

            imagen.style.transform =
                `translate(${posicionX}px, ${posicionY}px)`;

        }

        function soltar() {

            imagen.style.cursor = "grab";

            imagen.removeEventListener("pointermove", mover);
            imagen.removeEventListener("pointerup", soltar);
            imagen.removeEventListener("pointercancel", soltar);

        }

        imagen.addEventListener("pointermove", mover);
        imagen.addEventListener("pointerup", soltar);
        imagen.addEventListener("pointercancel", soltar);

    });

});

/* TRANSICIÓN HACIA EL MAPA */

document.getElementById("enter-btn").addEventListener("click", (e) => {

    e.preventDefault();

    document.body.classList.add("saliendo");

    setTimeout(() => {
        window.location.href = "pagina2.html";
    }, 600);

});