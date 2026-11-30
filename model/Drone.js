class Drone {

    constructor(
        id,
        latitud,
        longitud,
        altura
    ) {
        this.id = id;
        this.latitud = latitud;
        this.longitud = longitud;
        this.altura = altura;

        this.fechaActualizacion =
            new Date().toISOString();
    }


    static validar(datos) {

        if (!datos) {
            return false;
        }

        if (
            typeof datos.id !== "string" ||
            !/^[a-zA-Z0-9]{6}$/.test(datos.id)
        ) {
            return false;
        }

        if (!Number.isFinite(datos.latitud)) {
            return false;
        }

        if (!Number.isFinite(datos.longitud)) {
            return false;
        }

        if (
            !Number.isFinite(datos.altura) ||
            datos.altura < 0
        ) {
            return false;
        }

        return true;
    }
}

export default Drone;