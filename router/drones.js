import express from "express";
import DronesFactory from "../factory/dronesFactory.js";

const router = express.Router();


class RouterDrones {

    constructor() {

        this.controladorDrones =
            DronesFactory.crearControlador();
    }


    start() {

        router.post(
            "/",
            this.controladorDrones.registrarDrone
        );

        router.get(
            "/",
            this.controladorDrones.obtenerDrones
        );

        return router;
    }
}

export default RouterDrones;