import Drone from "../model/Drone.js";

class ServicioDrones {

    constructor(dronesDAO, zonasDAO) {
        this.dronesDAO = dronesDAO;
        this.zonasDAO = zonasDAO;
    }


    registrarDrone = async datos => {

        if (!Drone.validar(datos)) {
            return {
                guardado: false
            };
        }

        const drone = new Drone(
            datos.id,
            datos.latitud,
            datos.longitud,
            datos.altura
        );

        const droneExistente =
            await this.dronesDAO.obtenerPorId(drone.id);

        const esNuevo = !droneExistente;

        let droneGuardado;

        if (droneExistente) {

            droneGuardado =
                await this.dronesDAO.actualizarDrone(
                    drone.id,
                    drone
                );

        } else {

            droneGuardado =
                await this.dronesDAO.guardarDrone(drone);
        }


        const zonas =
            await this.zonasDAO.obtenerZonas();


        const alerta =
            this.#buscarAlertaMasCercana(
                droneGuardado,
                zonas
            );


        return {
            guardado: true,
            alerta,
            esNuevo
        };
    }


    obtenerDrones = async () => {

        return await this.dronesDAO.obtenerDrones();
    }


    #buscarAlertaMasCercana(drone, zonas) {

        let alerta = null;

        for (const zona of zonas) {

            const distancia =
                this.#distanciaGPS(
                    drone.latitud,
                    drone.longitud,
                    zona.latitud,
                    zona.longitud
                );


            const estaCerca =
                distancia < 120;

            const estaDebajoAlturaMaxima =
                drone.altura < zona.alturaMaxima;


            if (
                estaCerca &&
                estaDebajoAlturaMaxima
            ) {

                if (
                    alerta === null ||
                    distancia < alerta.distanciaGPS
                ) {

                    alerta = {
                        idZona: zona.idZona,
                        nombre: zona.nombre,
                        distanciaGPS: distancia,
                        altura: drone.altura
                    };
                }
            }
        }

        return alerta;
    }


    #distanciaGPS(lat1, lon1, lat2, lon2) {

        const R = 6371000;

        const dLat =
            (lat2 - lat1) * Math.PI / 180;

        const dLon =
            (lon2 - lon1) * Math.PI / 180;

        const lat1Rad =
            lat1 * Math.PI / 180;

        const lat2Rad =
            lat2 * Math.PI / 180;


        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1Rad) *
            Math.cos(lat2Rad) *
            Math.sin(dLon / 2) ** 2;


        const c =
            2 * Math.atan2(
                Math.sqrt(a),
                Math.sqrt(1 - a)
            );


        return R * c;
    }
}

export default ServicioDrones;