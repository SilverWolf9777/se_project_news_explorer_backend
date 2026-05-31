require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET || "super-strong-secret";
const SERVER_PORT = parseInt(process.env.SERVER_PORT, 10) || 3001;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/newsdb";

module.exports = {
  JWT_SECRET,
  SERVER_PORT,
  MONGO_URL,
};
