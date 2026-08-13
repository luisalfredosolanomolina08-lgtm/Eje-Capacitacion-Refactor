// =========================================================
// REFACTORIZACIÓN: EXTRACT CLASS
// =========================================================

// ANTES

class Usuario {

    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }

    mostrarInformacion() {
        console.log("Nombre:", this.nombre);
        console.log("Email:", this.email);
        console.log("Teléfono:", this.telefono);
    }

    enviarCorreo() {
        console.log(`Enviando correo a ${this.email}`);
    }

    enviarSMS() {
        console.log(`Enviando SMS al ${this.telefono}`);
    }

    validarEmail() {
        return this.email.includes("@");
    }

    validarTelefono() {
        return this.telefono.length >= 10;
    }
}


// ✅ DESPUÉS

class UsuarioRefactorizado {

    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.contacto = new InformacionContacto(email, telefono);
    }

    mostrarInformacion() {
        console.log("Nombre:", this.nombre);
        console.log("Email:", this.contacto.email);
        console.log("Teléfono:", this.contacto.telefono);
    }
}


class InformacionContacto {

    constructor(email, telefono) {
        this.email = email;
        this.telefono = telefono;
    }

    enviarCorreo() {
        console.log(`Enviando correo a ${this.email}`);
    }

    enviarSMS() {
        console.log(`Enviando SMS al ${this.telefono}`);
    }

    validarEmail() {
        return this.email.includes("@");
    }

    validarTelefono() {
        return this.telefono.length >= 10;
    }
}


/*
EXPLICACIÓN:
Se aplicó Extract Class para separar las responsabilidades
relacionadas con la información de contacto de la clase
Usuario. Esto permite que Usuario se concentre en representar
al usuario, mientras InformacionContacto maneja los datos,
validaciones y comunicaciones.
*/