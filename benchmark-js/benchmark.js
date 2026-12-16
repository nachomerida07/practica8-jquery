// Human Benchmark con JavaScript (transformación de la versión JQuery)
// Estados: "inicial" -> "esperando" -> "rojo" -> "final" (o "fallo" si se pulsa antes)
document.addEventListener("DOMContentLoaded", function () {
    let estado = "inicial";
    let temporizador = null;
    let inicio = 0;

    const pantalla = document.getElementById("pantalla");
    const titulo = document.getElementById("titulo");
    const mensaje = document.getElementById("mensaje");

    // Estado 2: espera un tiempo al azar (entre 2 y 5 segundos) y pone la pantalla en rojo
    function empezarEspera() {
        estado = "esperando";
        pantalla.classList.remove("rojo", "fallo");
        pantalla.classList.add("esperando");
        titulo.textContent = "Espera al rojo...";
        mensaje.textContent = "No pulses todavía";

        const espera = 2000 + Math.random() * 3000;
        temporizador = setTimeout(ponerRojo, espera);
    }

    // Estado 3: pantalla roja, empieza a contar el tiempo
    function ponerRojo() {
        estado = "rojo";
        pantalla.classList.remove("esperando");
        pantalla.classList.add("rojo");
        titulo.textContent = "¡Pulsa!";
        mensaje.textContent = "";
        inicio = Date.now();
    }

    // Estado 4: muestra el tiempo en milisegundos
    function mostrarResultado() {
        const tiempo = Date.now() - inicio;
        estado = "final";
        pantalla.classList.remove("rojo");
        titulo.textContent = tiempo + " ms";
        mensaje.textContent = "Pulsa para volver a intentarlo";
    }

    // Se ha pulsado antes de tiempo
    function mostrarFallo() {
        clearTimeout(temporizador);
        estado = "final";
        pantalla.classList.remove("esperando");
        pantalla.classList.add("fallo");
        titulo.textContent = "¡Demasiado pronto!";
        mensaje.textContent = "Has pulsado antes de que se pusiera rojo. Pulsa para volver a intentarlo";
    }

    function pulsar() {
        if (estado === "inicial" || estado === "final") {
            empezarEspera();
        } else if (estado === "esperando") {
            mostrarFallo();
        } else if (estado === "rojo") {
            mostrarResultado();
        }
    }

    pantalla.addEventListener("mousedown", pulsar);

    // Accesibilidad: también se puede usar con el teclado
    pantalla.addEventListener("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            if (!e.repeat) {
                pulsar();
            }
        }
    });
});
