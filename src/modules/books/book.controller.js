//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { Router } from "express";
import {
  addBook,
  addBulkOfBooks,
  createBookCollection,
  createIndex,
  deleteBooks,
  getAllBooks,
  getBooksAfterSpecificYear,
  getBooksAfterYear,
  getBooksByGenres,
  getBooksGenresAsDocs,
  getBooksWithGenres,
  getBooksWithIntYear,
  getBookWithTitle,
  getLimitedBooks,
  getLogsAndBooks,
  updateBook,
} from "./book.service.js";

const bookRouter = Router();

//^ 1-
bookRouter.post("/", createBookCollection);

//^ 4-
bookRouter.post("/index", createIndex);

//^ 5-
bookRouter.post("/addBook", addBook);

//^ 6-
bookRouter.post("/addBulkOfBooks", addBulkOfBooks);

//^ 8-
bookRouter.patch("/:title", updateBook);

//^ 9-
bookRouter.get("/title", getBookWithTitle);

//^ 10-
bookRouter.get("/year", getAllBooks);

//^ 11-
bookRouter.get("/genre", getBooksByGenres);

//^ 12-
bookRouter.get("/skip-limit", getLimitedBooks);

//^ 13-
bookRouter.get("/year-integer", getBooksWithIntYear);

//^ 14-
bookRouter.get("/exclude-genres", getBooksWithGenres);

//^ 15-
bookRouter.delete("/before-year", deleteBooks);

//^ 16-
bookRouter.get("/aggregate1", getBooksAfterSpecificYear);

//^ 17-
bookRouter.get("/aggregate2", getBooksAfterYear);

//^ 18-
bookRouter.get("/aggregate3", getBooksGenresAsDocs);

//^ 19-
bookRouter.get("/aggregate4", getLogsAndBooks);

export default bookRouter;
