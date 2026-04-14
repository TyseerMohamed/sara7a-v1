import express from "express";
import bootstrap from "./src/app.controller.js";
import { port } from "./config/config.service.js";
const app = express ();
bootstrap (app,express)
//app.listen(port, () => console.log ('Example app listening on port ${port} !'));
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
