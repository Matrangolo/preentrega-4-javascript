const PRECIO_CAFE_ESPECIAL = 3600;
const PRECIO_ESPRESSO = 2500;
const PRECIO_CAPUCHINO = 3200;
const PRECIO_LATTE = 3000;
const PRECIO_FLAT_WHITE = 3400;
const PRECIO_MOCACCINO = 3300;


const bebidas = [
    "Espresso",
    "Capuchino",
    "Latte",
    "Americano",
    "Mocaccino"
];


function mostrarBebidas(listaBebidas) {
    console.log("--- MENÚ DE BEBIDAS ---");

    for (const bebida of listaBebidas) {
        console.log("Bebida: " + bebida);
    }
}


function crearMenu(listaBebidas) {
    let menu = "Elegí una bebida:\n";
    let numero = 1;

    for (const bebida of listaBebidas) {
        menu = menu + numero + " - " + bebida + "\n";
        numero++;
    }

    menu = menu + "SALIR - Finalizar pedido";

    return menu;
}


const obtenerNombreBebida = function(opcion) {
    const indice = parseInt(opcion) - 1;

    if (indice >= 0 && indice < bebidas.length) {
        return bebidas[indice];
    }

    return "";
};


function obtenerPrecio(nombreBebida) {
    if (nombreBebida === "Café especial") {
        return PRECIO_CAFE_ESPECIAL;
    } else if (nombreBebida === "Espresso") {
        return PRECIO_ESPRESSO;
    } else if (nombreBebida === "Capuchino") {
        return PRECIO_CAPUCHINO;
    } else if (nombreBebida === "Latte") {
        return PRECIO_LATTE;
    } else if (nombreBebida === "Flat White") {
        return PRECIO_FLAT_WHITE;
    } else if (nombreBebida === "Mocaccino") {
        return PRECIO_MOCACCINO;
    }

    return 0;
}


const calcularTotal = (totalActual, precio) => totalActual + precio;


function mostrarPedido(nombreBebida, precio, total) {
    alert(
        "Elegiste " + nombreBebida +
        ". Precio: $" + precio +
        "\nTotal acumulado: $" + total
    );

    console.log(
        "Bebida: " + nombreBebida +
        " | Precio: $" + precio +
        " | Total acumulado: $" + total
    );
}


console.log("--- LISTA ORIGINAL ---");
mostrarBebidas(bebidas);


bebidas.push("Chocolate caliente");

bebidas.unshift("Café especial");


const bebidaEliminada = bebidas.pop();

alert("Se ha eliminado el elemento: " + bebidaEliminada);

console.log(
    "Se ha eliminado el elemento: " + bebidaEliminada
);


let bebidaBuscada = prompt(
    "Ingresá el nombre de una bebida para buscar:\n\n" +
    "Bebidas disponibles:\n" +
    bebidas.join(", ")
);

if (bebidaBuscada !== null) {
    bebidaBuscada = bebidaBuscada.toLowerCase();

    let bebidaEncontrada = "";

    for (const bebida of bebidas) {
        if (bebida.toLowerCase() === bebidaBuscada) {
            bebidaEncontrada = bebida;
        }
    }

    if (bebidaEncontrada !== "") {
        const existeBebida = bebidas.includes(bebidaEncontrada);
        const indiceBebida = bebidas.indexOf(bebidaEncontrada);

        if (existeBebida) {
            alert(
                "La bebida " + bebidaEncontrada +
                " se encuentra en el índice " + indiceBebida
            );

            console.log(
                "La bebida " + bebidaEncontrada +
                " se encuentra en el índice " + indiceBebida
            );
        }
    } else {
        alert("La bebida no se encuentra en el menú");

        console.log(
            "La bebida no se encuentra en el menú"
        );
    }
}


const indiceAModificar = bebidas.indexOf("Americano");

if (indiceAModificar !== -1) {
    bebidas.splice(indiceAModificar, 1, "Flat White");

    console.log(
        "Se reemplazó Americano por Flat White en el índice " +
        indiceAModificar
    );
}


console.log("--- LISTA ACTUALIZADA ---");
mostrarBebidas(bebidas);


// Sección de simulación de pedidos
let total = 0;
let opcion;

do {
    opcion = prompt(crearMenu(bebidas));

    if (opcion === null) {
        alert("Operación cancelada.");
        break;
    }

    opcion = opcion.toUpperCase();

    if (opcion === "SALIR") {
        alert(
            "Gracias por visitar la cafetería." +
            "\nTotal del pedido: $" + total
        );

        console.log(
            "Pedido finalizado. Total: $" + total
        );
    } else {
        const nombreBebida = obtenerNombreBebida(opcion);
        const precio = obtenerPrecio(nombreBebida);

        if (nombreBebida !== "" && precio > 0) {
            total = calcularTotal(total, precio);

            mostrarPedido(
                nombreBebida,
                precio,
                total
            );
        } else {
            alert(
                "Opción inválida. Intentá nuevamente."
            );
        }
    }

} while (opcion !== "SALIR");