class ControladorDrones {

    constructor(servicioDrones) {
        this.servicioDrones = servicioDrones;
    }


    registrarDrone = async (req, res) => {

        try {

            const datos = req.body;

            const resultado =
                await this.servicioDrones.registrarDrone(datos);


            if (!resultado.guardado) {

                return res
                    .status(400)
                    .json({
                        guardado: false
                    });
            }


            const {
                guardado,
                alerta,
                esNuevo
            } = resultado;


            res
                .status(esNuevo ? 201 : 200)
                .json({
                    guardado,
                    alerta
                });

        } catch (error) {

            res
                .status(500)
                .json({
                    errorMsg: error.message
                });
        }
    }


    obtenerDrones = async (req, res) => {

        try {

            const drones =
                await this.servicioDrones.obtenerDrones();

            res
                .status(200)
                .json(drones);

        } catch (error) {

            res
                .status(500)
                .json({
                    errorMsg: error.message
                });
        }
    }
}

export default ControladorDrones;