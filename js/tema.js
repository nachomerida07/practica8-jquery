// Datos y funciones comunes a las dos versiones (JQuery y JS)

const animales = [
    { nombre: "Perro", img: "perro.svg" },
    { nombre: "Gato", img: "gato.svg" },
    { nombre: "Zorro", img: "zorro.svg" },
    { nombre: "León", img: "leon.svg" },
    { nombre: "Tigre", img: "tigre.svg" },
    { nombre: "Panda", img: "panda.svg" },
    { nombre: "Koala", img: "koala.svg" },
    { nombre: "Rana", img: "rana.svg" },
    { nombre: "Mono", img: "mono.svg" },
    { nombre: "Conejo", img: "conejo.svg" },
    { nombre: "Oso", img: "oso.svg" },
    { nombre: "Unicornio", img: "unicornio.svg" }
];

// Estado inicial: 5 elementos y un color
const colorInicial = "#e9a23b";
const elementosIniciales = [1, 0, 2, 5, 6];

// Devuelve un animal al azar distinto del actual (si se indica)
function animalAleatorio(actual) {
    let animal;
    do {
        animal = animales[Math.floor(Math.random() * animales.length)];
    } while (animal.nombre === actual);
    return animal;
}

// Pasa un color "#rrggbb" a tono (h) y saturación (s) para crear el tema
function hexAHsl(hex) {
    const r = parseInt(hex.substr(1, 2), 16) / 255;
    const g = parseInt(hex.substr(3, 2), 16) / 255;
    const b = parseInt(hex.substr(5, 2), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) {
            h = (g - b) / d + (g < b ? 6 : 0);
        } else if (max === g) {
            h = (b - r) / d + 2;
        } else {
            h = (r - g) / d + 4;
        }
        h = h * 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100) };
}
