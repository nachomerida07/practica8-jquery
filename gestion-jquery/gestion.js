// Gestión de elementos con JQuery
$(document).ready(function () {
    let colorActual = colorInicial;

    // Crea una tarjeta con la imagen, el nombre y los botones Cambiar / Borrar
    function crearElemento(animal) {
        const $tarjeta = $("<div>").addClass("tarjeta").css("background-color", colorActual);
        $("<img>").attr({ src: "../img/" + animal.img, alt: animal.nombre }).appendTo($tarjeta);
        $("<p>").addClass("nombre").text(animal.nombre).appendTo($tarjeta);

        const $botones = $("<div>").addClass("botones");
        $("<button>").addClass("cambiar").text("Cambiar").appendTo($botones);
        $("<button>").addClass("borrar").text("Borrar").appendTo($botones);
        $tarjeta.append($botones);

        return $tarjeta;
    }

    // Cambia el tema de toda la página con tonos del color elegido (extra)
    function aplicarTema(color) {
        const hsl = hexAHsl(color);
        $(":root").css({ "--h": String(hsl.h), "--s": hsl.s + "%" });
    }

    // Deja la página como al principio
    function resetear() {
        colorActual = colorInicial;
        $("#color").val(colorInicial);
        aplicarTema(colorInicial);
        $("#elementos").empty();
        $.each(elementosIniciales, function (i, pos) {
            $("#elementos").append(crearElemento(animales[pos]));
        });
    }

    // Cambiar el color de fondo de todos los elementos
    $("#btnColor").on("click", function () {
        colorActual = $("#color").val();
        $(".tarjeta").css("background-color", colorActual);
        aplicarTema(colorActual);
    });

    // Añadir un elemento nuevo con el color elegido y una imagen al azar
    $("#btnAnadir").on("click", function () {
        const $nuevo = crearElemento(animalAleatorio()).hide();
        $("#elementos").append($nuevo);
        $nuevo.fadeIn(400);
    });

    // Resetear
    $("#btnReset").on("click", resetear);

    // Botón Cambiar de cada elemento: otra imagen al azar
    $("#elementos").on("click", ".cambiar", function () {
        const $tarjeta = $(this).closest(".tarjeta");
        const animal = animalAleatorio($tarjeta.find(".nombre").text());
        $tarjeta.find("img").attr({ src: "../img/" + animal.img, alt: animal.nombre });
        $tarjeta.find(".nombre").text(animal.nombre);
    });

    // Botón Borrar de cada elemento: lo quita del DOM
    $("#elementos").on("click", ".borrar", function () {
        $(this).closest(".tarjeta").fadeOut(300, function () {
            $(this).remove();
        });
    });

    resetear();
});
