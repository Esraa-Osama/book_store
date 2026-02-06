//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import express from "express";
import { checkDBConnection } from "./DB/DBConnection.js";
import bookRouter from "./modules/books/book.controller.js";
import authorRouter from "./modules/authors/author.controller.js";
import logRouter from "./modules/logs/log.controller.js";

const app = express();
const port = 5000;

const bootstrap = () => {
  checkDBConnection();

  app.use(express.json());

  app.get("/", (req, res, next) => {
    res.status(200).json({ message: "WELCOME TO MY APP..." });
  });

  app.use((req, res, next) => {
    if (req.url.startsWith("/collection")) {
      req.url = req.url.replace("/collection", "");
    }
    next();
  });

  app.use("/books", bookRouter);
  app.use("/authors", authorRouter);
  app.use("/logs", logRouter);

  app.use("{/*demo}", (req, res, next) => {
    res.status(404).json({ message: "404 page not found!" });
  });

  app.listen(port, () => {
    console.log(`server is running on port ${port}`);
  });
};

export default bootstrap;
