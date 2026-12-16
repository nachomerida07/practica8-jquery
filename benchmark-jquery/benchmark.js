// Human Benchmark con JQuery
// Estados: "inicial" -> "esperando" -> "rojo" -> "final" (o "fallo" si se pulsa antes)
$(document).ready(function () {
    let estado = "inicial";
    let temporizador = null;
    let inicio = 0;

    const $pantalla = $("#pantalla");
    const $titulo = $("#titulo");
    const $mensaje = $("#mensaje");

    // Estado 2: espera un tiempo al azar (entre 2 y 5 segundos) y pone la pantalla en rojo
    function empezarEspera() {
        estado = "esperando";
        $pantalla.removeClass("rojo fallo").addClass("esperando");
        $titulo.text("Espera al rojo...");
        $mensaje.text("No pulses todavía");

        const espera = 2000 + Math.random() * 3000;
        temporizador = setTimeout(ponerRojo, espera);
    }

    // Estado 3: pantalla roja, empieza a contar el tiempo
    function ponerRojo() {
        estado = "rojo";
        $pantalla.removeClass("esperando").addClass("rojo");
        $titulo.text("¡Pulsa!");
        $mensaje.text("");
        inicio = Date.now();
    }

    // Estado 4: muestra el tiempo en milisegundos
    function mostrarResultado() {
        const tiempo = Date.now() - inicio;
        estado = "final";
        $pantalla.removeClass("rojo");
        $titulo.text(tiempo + " ms");
        $mensaje.text("Pulsa para volver a intentarlo");
    }

    // Se ha pulsado antes de tiempo
    function mostrarFallo() {
        clearTimeout(temporizador);
        estado = "final";
        $pantalla.removeClass("esperando").addClass("fallo");
        $titulo.text("¡Demasiado pronto!");
        $mensaje.text("Has pulsado antes de que se pusiera rojo. Pulsa para volver a intentarlo");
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

    $pantalla.on("mousedown", pulsar);

    // Accesibilidad: también se puede usar con el teclado
    $pantalla.on("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            if (!e.originalEvent.repeat) {
                pulsar();
            }
        }
    });
});
