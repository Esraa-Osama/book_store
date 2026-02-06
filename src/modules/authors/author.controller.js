//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { Router } from "express";
import { createAuthorCollection } from "./author.service.js";

const authorRouter = Router();

//^ 2-
authorRouter.post("/", createAuthorCollection);

export default authorRouter;
