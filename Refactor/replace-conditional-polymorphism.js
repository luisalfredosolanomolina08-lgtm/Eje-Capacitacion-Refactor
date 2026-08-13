/*
=========================================================
REFACTORIZACIÓN #2:
REPLACE CONDITIONAL WITH POLYMORPHISM

Reemplazar condicional con polimorfismo.

=========================================================
*/

// =========================================================
// ANTES DE LA REFACTORIZACION
// =========================================================

class Empleado {
    constructor(nombre, tipo, salario) {
        this.nombre = nombre;
        this.tipo = tipo;
        this.salario = salario;
    }
}

function calcularBono(empleado) {

    if (empleado.tipo === "gerente") {
        return empleado.salario * 0.20;
    }

    if (empleado.tipo === "desarrollador") {
        return empleado.salario * 0.15;
    }

    if (empleado.tipo === "diseñador") {
        return empleado.salario * 0.10;
    }

    return 0;
}

const empleado1 = new Empleado(
    "Carlos",
    "gerente",
    5000
);

const empleado2 = new Empleado(
    "Ana",
    "desarrollador",
    4000
);

const empleado3 = new Empleado(
    "Pedro",
    "diseñador",
    3000
);

console.log(
    "Bono Carlos:",
    calcularBono(empleado1)
);

console.log(
    "Bono Ana:",
    calcularBono(empleado2)
);

console.log(
    "Bono Pedro:",
    calcularBono(empleado3)
);

// =========================================================
// DESPUES DE LA REFACTORIZACION
// =========================================================

class EmpleadoRefactorizado {

    constructor(nombre, salario) {
        this.nombre = nombre;
        this.salario = salario;
    }

    calcularBono() {
        return 0;
    }
}

class Gerente extends EmpleadoRefactorizado {

    calcularBono() {
        return this.salario * 0.20;
    }
}


class Desarrollador extends EmpleadoRefactorizado {

    calcularBono() {
        return this.salario * 0.15;
    }
}

class Disenador extends EmpleadoRefactorizado {

    calcularBono() {
        return this.salario * 0.10;
    }
}

const gerente = new Gerente("Carlos", 5000);

const desarrollador = new Desarrollador("Ana", 4000);

const disenador = new Disenador("Pedro", 3000);

console.log(
    "Bono Carlos:",
    gerente.calcularBono()
);

console.log(
    "Bono Ana:",
    desarrollador.calcularBono()
);

console.log(
    "Bono Pedro:",
    disenador.calcularBono()
);

/*
EXPLICACION:
Se aplico "Replace Conditional with Polymorphism" para
eliminar los condicionales utilizados para determinar el
bono segun el tipo de empleado.

ANTES:
El cálculo dependía de varios if y era necesario modificar
la función cada vez que se agregaba un nuevo tipo de empleado.

DESPUÉS:
Cada tipo de empleado implementa su propio metodo
calcularBono(), eliminando los condicionales de la lógica
principal.

BENEFICIO:
El código queda más flexible, mantenible y fácil de extender.
*/