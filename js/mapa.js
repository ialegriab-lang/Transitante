
/* MAPA INTERACTIVO */

const mapa = document.getElementById("mapa");

let escala = 1;


/* ACTUALIZAR ZOOM */

function actualizarZoom() {
    mapa.style.transform = `scale(${escala})`;
}


/* ACERCAR */

document.getElementById("zoom-in").addEventListener("click", () => {

    escala = Math.min(escala + 0.15, 2);

    actualizarZoom();

});


/* ALEJAR */

document.getElementById("zoom-out").addEventListener("click", () => {

    escala = Math.max(escala - 0.15, 1);

    actualizarZoom();

});


/* RESTABLECER */

document.getElementById("reset-mapa").addEventListener("click", () => {

    escala = 1;

    actualizarZoom();

});


/* FUNCIÓN PARA CAMBIAR DE PÁGINA CON FADE */

function cambiarPagina(ruta) {

    if (document.body.classList.contains("saliendo")) return;

    document.body.classList.add("saliendo");

    setTimeout(() => {

        window.location.href = ruta;

    }, 600);

}


try {

    document.querySelectorAll(".destino").forEach(boton => {

        if (localStorage.getItem(
            `transitante-leida-${boton.id}`
        ) === "true") {

            boton.classList.add("leida");

            const nombreDestino =
                boton.querySelector("span").textContent.trim();

            boton.setAttribute(
                "aria-label",
                `${nombreDestino}, carta leída`
            );

        }

    });

} catch (error) {

    console.error(
        "No se pudo comprobar qué cartas ya se leyeron.",
        error
    );

}




document.querySelectorAll(".destino").forEach(boton => {

    boton.addEventListener("click", () => {

        const pais = boton.id;

        cambiarPagina(`cartas.html?destino=${pais}`);

    });

});




const botonVolver = document.getElementById("volver-btn");

if (botonVolver) {

    botonVolver.addEventListener("click", () => {

        cambiarPagina("index.html");

    });

}


/* RESTABLECER TRANSICIÓN */

window.addEventListener("pageshow", () => {

    document.body.classList.remove("saliendo");

});
