/*
=========================================================
REFACTORIZACION #5: REPLACE NESTED CONDITIONAL WITH
GUARD CLAUSES
=========================================================
*/


// ---------------------------------------------------------
// ANTES DE LA REFACTORIZACION
// ---------------------------------------------------------

function procesarPago(usuario, monto) {

    if (usuario !== null) {

        if (usuario.activo) {

            if (monto > 0) {

                if (usuario.saldo >= monto) {

                    usuario.saldo -= monto;

                    return "Pago realizado correctamente";

                } else {

                    return "Saldo insuficiente";
                }

            } else {

                return "El monto debe ser mayor que cero";
            }

        } else {

            return "El usuario esta inactivo";
        }

    } else {

        return "Usuario no encontrado";
    }
}


const usuario1 = {
    nombre: "Carlos",
    activo: true,
    saldo: 1000
};

console.log(
    procesarPago(usuario1, 300)
);


// ---------------------------------------------------------
// DESPUES DE LA REFACTORIZACION
// ---------------------------------------------------------

function procesarPagoRefactorizado(usuario, monto) {

    if (usuario === null) {
        return "Usuario no encontrado";
    }

    if (!usuario.activo) {
        return "El usuario esta inactivo";
    }

    if (monto <= 0) {
        return "El monto debe ser mayor que cero";
    }

    if (usuario.saldo < monto) {
        return "Saldo insuficiente";
    }

    usuario.saldo -= monto;

    return "Pago realizado correctamente";
}


const usuario2 = {
    nombre: "Carlos",
    activo: true,
    saldo: 1000
};

console.log(
    procesarPagoRefactorizado(usuario2, 300)
);


/*
EXPLICACION:
Se aplico "Replace Nested Conditional with Guard Clauses"
para simplificar una funcion que contenia varios
condicionales anidados.

ANTES:
La funcion utilizaba varios niveles de if para validar
cada condicion antes de procesar el pago.

DESPUES:
Las condiciones invalidas se controlan inmediatamente
mediante guard clauses, permitiendo salir de la funcion
antes de continuar con el procesamiento.

BENEFICIO:
Se reduce la anidacion y se mejora la legibilidad,
haciendo que el flujo principal de la funcion sea mas
claro y facil de mantener.
*/