//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { ObjectId } from "bson";
import { db } from "../../DB/DBConnection.js";

export const getLogModel = () => {
  return db.collection("logs");
};

//^ 3-
export const createLogCollection = async (req, res, next) => {
  try {
    const logModel = await db.createCollection("logs", {
      capped: true,
      size: 1024 * 1024,
    });
    res.status(201).json({ message: "logs collection created successfully" });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};

//^ 7-
export const addLog = async (req, res, next) => {
  try {
    const logModel = getLogModel();
    const { book_id, action } = req.body;
    const result = await logModel.insertOne({
      book_id: new ObjectId(book_id),
      action,
    });
    res.status(201).json({ message: "log created successfully", result });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};
