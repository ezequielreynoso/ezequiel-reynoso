class DronesMem {

    constructor() {
        this.drones = [];
    }

    obtenerDrones = async () => {
        return this.drones;
    }

    obtenerPorId = async id => {
        return this.drones.find(
            drone => drone.id === id
        );
    }

    guardarDrone = async drone => {

        this.drones.push(drone);

        return drone;
    }

    actualizarDrone = async (id, datos) => {

        const indice =
            this.drones.findIndex(
                drone => drone.id === id
            );

        if (indice === -1) {
            return null;
        }

        this.drones[indice] = {
            ...this.drones[indice],
            latitud: datos.latitud,
            longitud: datos.longitud,
            altura: datos.altura,
            fechaActualizacion: datos.fechaActualizacion
        };

        return this.drones[indice];
    }
}

export default DronesMem;