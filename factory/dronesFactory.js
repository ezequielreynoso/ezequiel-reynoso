import DronesMem from "../model/DAOs/dronesMem.js";
import ZonasMem from "../model/DAOs/zonasMem.js";

import ServicioDrones from "../servicio/drones.js";
import ControladorDrones from "../controlador/drones.js";


class DronesFactory {

    static crearControlador() {

        const dronesDAO =
            new DronesMem();

        const zonasDAO =
            new ZonasMem();

        const servicioDrones =
            new ServicioDrones(
                dronesDAO,
                zonasDAO
            );

        const controladorDrones =
            new ControladorDrones(
                servicioDrones
            );

        return controladorDrones;
    }
}

export default DronesFactory;