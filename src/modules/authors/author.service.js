//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { db } from "../../DB/DBConnection.js";

//^ 2-
export const createAuthorCollection = async (req, res, next) => {
  try {
    const authorModel = await db.collection("authors").insertOne(req.body);
    res.status(201).json({
      message: "data inserted and authors collection created successfully",
      authorModel,
    });
  } catch (error) {
    res.status(400).json({ message: "error", error: error.message });
  }
};
