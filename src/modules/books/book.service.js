//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { db } from "../../DB/DBConnection.js";
import { getLogModel } from "../logs/log.service.js";

const getBookModel = () => {
  return db.collection("books");
};

//^ 1-
export const createBookCollection = async (req, res, next) => {
  try {
    const bookModel = await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1,
            },
          },
        },
      },
    });
    res.status(201).json({
      message: "books collection created successfully",
    });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 4-
export const createIndex = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const titleIndex = await bookModel.createIndex({ title: 1 });
    res.status(201).json({ message: "index created successfully", titleIndex });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 5-
export const addBook = async (req, res, next) => {
  try {
    const { title, author, year, genres } = req.body;
    if (!title || typeof title != "string" || title == "") {
      return res
        .status(400)
        .json({ message: "title must be a non-empty string" });
    }
    const bookModel = getBookModel();
    const result = await bookModel.insertOne({ title, author, year, genres });
    res.status(201).json({ message: "book added successfully", result });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 6-
export const addBulkOfBooks = async (req, res, next) => {
  try {
    const newBooks = req.body;
    for (const newBook of newBooks) {
      if (
        !newBook.title ||
        typeof newBook.title != "string" ||
        newBook.title == ""
      ) {
        return res
          .status(400)
          .json({ message: "title must be a non-empty string" });
      }
    }
    const bookModel = getBookModel();
    const result = await bookModel.insertMany(req.body);
    res.status(201).json({ message: "books added successfully", result });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 8-
export const updateBook = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const { title } = req.params;
    const { year } = req.body;
    const bookExists = await bookModel.findOne({ title });
    if (!bookExists) {
      return res.status(404).json({ message: "book not found" });
    }
    const result = await bookModel.updateOne({ title }, { $set: { year } });
    res.status(200).json({ message: "book updated successfully", result });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 9-
export const getBookWithTitle = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const { title } = req.query;
    if (!title) {
      return res.status(400).json({ message: "title query param is required" });
    }
    const book = await bookModel.findOne({ title });
    if (!book) {
      return res.status(404).json({ message: "book not found" });
    }
    res.status(200).json({ message: "done", book });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 10-
export const getAllBooks = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const from = Number(req.query.from);
    const to = Number(req.query.to);
    if (!from || !to) {
      return res.status(400).json({
        message: "start and end years query params are required as numbers",
      });
    }
    const books = await bookModel
      .find({ year: { $gte: from, $lte: to } }, { projection: { _id: 0 } })
      .toArray();
    if (!books) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 11-
export const getBooksByGenres = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const { genre } = req.query;
    if (!genre) {
      return res
        .status(400)
        .json({ message: "genre query params is required" });
    }
    const books = await bookModel
      .find(
        { genres: { $elemMatch: { $in: [genre] } } },
        { projection: { _id: 0 } },
      )
      .toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 12-
export const getLimitedBooks = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const books = await bookModel
      .find()
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 13-
export const getBooksWithIntYear = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const books = await bookModel.find({ year: { $type: "int" } }).toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 14-
export const getBooksWithGenres = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const books = await bookModel
      .find({ genres: { $nin: ["Horror", "Science Fiction"] } })
      .toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 15-
export const deleteBooks = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const year = Number(req.query.year);
    if (!year) {
      return res
        .status(400)
        .json({ message: "year query params is required as a number" });
    }
    const result = await bookModel.deleteMany({ year: { $lt: year } });
    if (result.deletedCount == 0) {
      return res.status(404).json({ message: "no books to delete", result });
    }
    res.status(200).json({ message: "books deleted successfully", result });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 16-
export const getBooksAfterSpecificYear = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const year = Number(req.query.year);
    if (!year) {
      return res
        .status(400)
        .json({ message: "year query params is required as a number" });
    }
    const books = await bookModel
      .aggregate([
        { $match: { year: { $gt: year } } },
        { $sort: { year: -1 } },
        { $project: { _id: 0 } },
      ])
      .toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 17-
export const getBooksAfterYear = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const year = Number(req.query.year);
    if (!year) {
      return res
        .status(400)
        .json({ message: "year query params is required as a number" });
    }
    const books = await bookModel
      .aggregate([
        { $match: { year: { $gt: year } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
      ])
      .toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 18-
export const getBooksGenresAsDocs = async (req, res, next) => {
  try {
    const bookModel = getBookModel();
    const books = await bookModel
      .aggregate([
        { $unwind: "$genres" },
        { $project: { _id: 0, title: 1, genres: 1 } },
      ])
      .toArray();
    if (books.length <= 0) {
      return res.status(404).json({ message: "no books found" });
    }
    res.status(200).json({ message: "done", books });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 19-
export const getLogsAndBooks = async (req, res, next) => {
  try {
    const logModel = getLogModel();
    const logsJoinBooks = await logModel
      .aggregate([
        {
          $lookup: {
            from: "books",
            localField: "book_id",
            foreignField: "_id",
            as: "book_details",
          },
        },
        {
          $project: {
            _id: 0,
            book_id: 0,
            "book_details._id": 0,
            "book_details.genres": 0,
          },
        },
      ])
      .toArray();

    if (logsJoinBooks.length <= 0) {
      return res.status(404).json({ message: "no logs linked to books found" });
    }
    res.status(200).json({ message: "done", logsJoinBooks });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};
