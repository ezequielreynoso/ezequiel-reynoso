import express from "express";
import RouterDrones from "./router/drones.js";

const app = express();

app.use(express.json());


const routerDrones =
    new RouterDrones();


app.use(
    "/drones",
    routerDrones.start()
);


const PORT = 8080;


const server = app.listen(
    PORT,
    () => console.log(
        `Servidor express escuchando en http://localhost:${PORT}`
    )
);


server.on(
    "error",
    error => console.log(
        "Servidor express en error:",
        error
    )
);