// Gestión de elementos con JavaScript (transformación de la versión JQuery)
document.addEventListener("DOMContentLoaded", function () {
    let colorActual = colorInicial;
    const contenedor = document.getElementById("elementos");
    const inputColor = document.getElementById("color");

    // Crea una tarjeta con la imagen, el nombre y los botones Cambiar / Borrar
    function crearElemento(animal) {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");
        tarjeta.style.backgroundColor = colorActual;

        const img = document.createElement("img");
        img.src = "../img/" + animal.img;
        img.alt = animal.nombre;
        tarjeta.appendChild(img);

        const nombre = document.createElement("p");
        nombre.classList.add("nombre");
        nombre.textContent = animal.nombre;
        tarjeta.appendChild(nombre);

        const botones = document.createElement("div");
        botones.classList.add("botones");

        const cambiar = document.createElement("button");
        cambiar.classList.add("cambiar");
        cambiar.textContent = "Cambiar";
        botones.appendChild(cambiar);

        const borrar = document.createElement("button");
        borrar.classList.add("borrar");
        borrar.textContent = "Borrar";
        botones.appendChild(borrar);

        tarjeta.appendChild(botones);
        return tarjeta;
    }

    // Cambia el tema de toda la página con tonos del color elegido (extra)
    function aplicarTema(color) {
        const hsl = hexAHsl(color);
        document.documentElement.style.setProperty("--h", hsl.h);
        document.documentElement.style.setProperty("--s", hsl.s + "%");
    }

    // Deja la página como al principio
    function resetear() {
        colorActual = colorInicial;
        inputColor.value = colorInicial;
        aplicarTema(colorInicial);
        contenedor.innerHTML = "";
        elementosIniciales.forEach(function (pos) {
            contenedor.appendChild(crearElemento(animales[pos]));
        });
    }

    // Cambiar el color de fondo de todos los elementos
    document.getElementById("btnColor").addEventListener("click", function () {
        colorActual = inputColor.value;
        document.querySelectorAll(".tarjeta").forEach(function (tarjeta) {
            tarjeta.style.backgroundColor = colorActual;
        });
        aplicarTema(colorActual);
    });

    // Añadir un elemento nuevo con el color elegido y una imagen al azar
    document.getElementById("btnAnadir").addEventListener("click", function () {
        const nuevo = crearElemento(animalAleatorio());
        nuevo.style.opacity = 0;
        contenedor.appendChild(nuevo);
        nuevo.animate([{ opacity: 0 }, { opacity: 1 }], 400).onfinish = function () {
            nuevo.style.opacity = 1;
        };
    });

    // Resetear
    document.getElementById("btnReset").addEventListener("click", resetear);

    // Botones Cambiar y Borrar de cada elemento (delegación de eventos)
    contenedor.addEventListener("click", function (e) {
        const tarjeta = e.target.closest(".tarjeta");
        if (!tarjeta) {
            return;
        }

        if (e.target.classList.contains("cambiar")) {
            const nombre = tarjeta.querySelector(".nombre");
            const img = tarjeta.querySelector("img");
            const animal = animalAleatorio(nombre.textContent);
            img.src = "../img/" + animal.img;
            img.alt = animal.nombre;
            nombre.textContent = animal.nombre;
        }

        if (e.target.classList.contains("borrar")) {
            tarjeta.animate([{ opacity: 1 }, { opacity: 0 }], 300).onfinish = function () {
                tarjeta.remove();
            };
        }
    });

    resetear();
});
