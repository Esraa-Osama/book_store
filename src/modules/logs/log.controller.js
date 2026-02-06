//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { Router } from "express";
import { addLog, createLogCollection } from "./log.service.js";

const logRouter = Router();

//^ 3-
logRouter.post("/capped", createLogCollection);

//^ 7-
logRouter.post("/", addLog);

export default logRouter;
