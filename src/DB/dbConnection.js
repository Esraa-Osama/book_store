//~ Assignment 7 ~//

// **** using Express.js and mongoDB **** //

import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://localhost:27017");

export const db = client.db("bookstore_db");

export const checkDBConnection = async () => {
  try {
    await client.connect();
    console.log("Connected successfully to server");
  } catch (error) {
    console.log("Failed to connect to server", error);
  }
};
