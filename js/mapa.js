
const mapa = document.getElementById("mapa");

let escala = 1;


// ACTUALIZAR ZOOM

function actualizarZoom() {

    mapa.style.transform = `scale(${escala})`;

}


// ACERCAR

document.getElementById("zoom-in")
    .addEventListener("click", () => {

        escala = Math.min(escala + 0.15, 2);

        actualizarZoom();

    });


// ALEJAR

document.getElementById("zoom-out")
    .addEventListener("click", () => {

        escala = Math.max(escala - 0.15, 1);

        actualizarZoom();

    });


// RESTABLECER MAPA

document.getElementById("reset-mapa")
    .addEventListener("click", () => {

        escala = 1;

        actualizarZoom();

    });
