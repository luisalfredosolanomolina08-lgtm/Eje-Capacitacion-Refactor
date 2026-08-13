/*
=========================================================
REFACTORIZACION #1: SUBSTITUTE ALGORITHM
Sustituir algoritmo
=========================================================
CASO:
Buscar un producto dentro de una lista.
*/


// =========================================================
// ANTES DE LA REFACTORIZACION
// =========================================================

const productos = [
    { id: 101, nombre: "Laptop", precio: 2500 },
    { id: 102, nombre: "Mouse", precio: 80 },
    { id: 103, nombre: "Teclado", precio: 150 },
    { id: 104, nombre: "Monitor", precio: 900 },
    { id: 105, nombre: "Audífonos", precio: 200 }
];


function buscarProducto(productos, idBuscado) {

    for (let i = 0; i < productos.length; i++) {

        if (productos[i].id === idBuscado) {
            return productos[i];
        }
    }

    return null;
}


const productoEncontrado = buscarProducto(productos, 104);

console.log("Producto encontrado:", productoEncontrado);


// =========================================================
// DESPUES DE LA REFACTORIZACION
// =========================================================

function buscarProductoRefactorizado(productos, idBuscado) {

    return productos.find(producto => producto.id === idBuscado) || null;
}


const productoEncontradoRefactorizado =
    buscarProductoRefactorizado(productos, 104);

console.log("Producto encontrado:", productoEncontradoRefactorizado);


/*
EXPLICACION:
Se aplico "Substitute Algorithm" para reemplazar el
algoritmo utilizado en la busqueda de productos.

ANTES:
Se utilizaba un ciclo for para recorrer manualmente
la lista y comparar el ID de cada producto.

DESPUES:
Se utilizo el metodo .find() de JavaScript, simplificando
la búsqueda y expresando directamente la intención del cOdigo.

BENEFICIO:
El codigo es mas claro, conciso y fácil de mantener,
manteniendo el mismo comportamiento.
*/