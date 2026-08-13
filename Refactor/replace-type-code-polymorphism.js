/*
=========================================================
REFACTORIZACION #4: REPLACE TYPE CODE WITH POLYMORPHISM
=========================================================
*/


// ---------------------------------------------------------
// ANTES DE LA REFACTORIZACION
// ---------------------------------------------------------

class Pedido {

    constructor(numero, tipoCliente, subtotal) {
        this.numero = numero;
        this.tipoCliente = tipoCliente;
        this.subtotal = subtotal;
    }

    calcularDescuento() {

        if (this.tipoCliente === "regular") {
            return this.subtotal * 0.05;
        }

        if (this.tipoCliente === "premium") {
            return this.subtotal * 0.15;
        }

        if (this.tipoCliente === "vip") {
            return this.subtotal * 0.25;
        }

        return 0;
    }

    calcularTotal() {
        return this.subtotal - this.calcularDescuento();
    }
}


const pedido1 = new Pedido(1001, "regular", 1000);
const pedido2 = new Pedido(1002, "premium", 1000);
const pedido3 = new Pedido(1003, "vip", 1000);

console.log("Total pedido 1001:", pedido1.calcularTotal());
console.log("Total pedido 1002:", pedido2.calcularTotal());
console.log("Total pedido 1003:", pedido3.calcularTotal());


// ---------------------------------------------------------
// DESPUES DE LA REFACTORIZACION
// ---------------------------------------------------------

class PedidoRefactorizado {

    constructor(numero, tipoCliente, subtotal) {
        this.numero = numero;
        this.tipoCliente = tipoCliente;
        this.subtotal = subtotal;
    }

    calcularDescuento() {
        return this.tipoCliente.calcularDescuento(this.subtotal);
    }

    calcularTotal() {
        return this.subtotal - this.calcularDescuento();
    }
}


class ClienteRegular {

    calcularDescuento(subtotal) {
        return subtotal * 0.05;
    }
}


class ClientePremium {

    calcularDescuento(subtotal) {
        return subtotal * 0.15;
    }
}


class ClienteVIP {

    calcularDescuento(subtotal) {
        return subtotal * 0.25;
    }
}


const pedidoRegular = new PedidoRefactorizado(
    1001,
    new ClienteRegular(),
    1000
);

const pedidoPremium = new PedidoRefactorizado(
    1002,
    new ClientePremium(),
    1000
);

const pedidoVIP = new PedidoRefactorizado(
    1003,
    new ClienteVIP(),
    1000
);


console.log(
    "Total pedido 1001:",
    pedidoRegular.calcularTotal()
);

console.log(
    "Total pedido 1002:",
    pedidoPremium.calcularTotal()
);

console.log(
    "Total pedido 1003:",
    pedidoVIP.calcularTotal()
);


/*
EXPLICACION:
Se aplico "Replace Type Code with Polymorphism" para
eliminar el codigo que utilizaba diferentes valores
para determinar el descuento de cada cliente.

ANTES:
La clase Pedido dependia del valor de tipoCliente y
utilizaba varios if para determinar el descuento.

DESPUES:
Cada tipo de cliente tiene su propia clase y define
su comportamiento mediante calcularDescuento().

BENEFICIO:
Se elimina la dependencia de condicionales y se facilita
la incorporacion de nuevos tipos de cliente sin modificar
la logica principal de Pedido.
*/