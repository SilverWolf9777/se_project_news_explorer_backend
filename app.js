require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const routes = require("./routes");
const { requestLogger, errorLogger } = require("./middlewares/logger");
const { SERVER_PORT, MONGO_URL } = require("./utils/config");
const {
  BadRequestError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
} = require("./utils/errors");

mongoose.connect(MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use(express.json());
app.use(requestLogger);
app.use(routes);
app.use(errorLogger);

app.get("/", (req, res) => {
  res.send("server is running");
});

app.use((err, req, res, next) => {
  const { statusCode = 500, message } = err;

  if (err.name === "ValidationError") {
    return res.status(400).send({ message: "Invalid request data" });
  }
  if (err.name === "CastError") {
    return res.status(400).send({ message: "Invalid ID format" });
  }
  if (err.code === 11000) {
    return res.status(409).send({ message: "Duplicate field value" });
  }

  res.status(statusCode).send({
    message: statusCode === 500 ? "An error occurred on the server" : message,
  });
});

app.listen(SERVER_PORT, () => {
  console.log(`listening on ${SERVER_PORT}`);
});
