// Gestión de elementos con JQuery
$(document).ready(function () {
    let colorActual = colorInicial;

    // Crea una tarjeta con la imagen, el nombre y los botones Cambiar / Borrar
    function crearElemento(animal) {
        const $tarjeta = $("<div>").addClass("tarjeta").css("background-color", colorActual);
        // alt vacío: el nombre ya aparece debajo y así no se lee dos veces
        $("<img>").attr({ src: "../img/" + animal.img, alt: "" }).appendTo($tarjeta);
        $("<h3>").addClass("nombre").text(animal.nombre).appendTo($tarjeta);

        const $botones = $("<div>").addClass("botones");
        $("<button>").attr("type", "button").addClass("cambiar").text("Cambiar").appendTo($botones);
        $("<button>").attr("type", "button").addClass("borrar").text("Borrar").appendTo($botones);
        $tarjeta.append($botones);

        ponerEtiquetas($tarjeta, animal.nombre);
        return $tarjeta;
    }

    // ARIA: cada botón dice a qué animal afecta (si no, todos se leen igual)
    function ponerEtiquetas($tarjeta, nombre) {
        $tarjeta.find(".cambiar").attr("aria-label", "Cambiar imagen de " + nombre);
        $tarjeta.find(".borrar").attr("aria-label", "Borrar " + nombre);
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
    $("#formulario").on("submit", function (e) {
        e.preventDefault();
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
        $tarjeta.find("img").attr("src", "../img/" + animal.img);
        $tarjeta.find(".nombre").text(animal.nombre);
        ponerEtiquetas($tarjeta, animal.nombre);
    });

    // Botón Borrar de cada elemento: lo quita del DOM
    $("#elementos").on("click", ".borrar", function () {
        $(this).closest(".tarjeta").fadeOut(300, function () {
            $(this).remove();
        });
    });

    resetear();
});
