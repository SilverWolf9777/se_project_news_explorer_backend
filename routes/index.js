const router = require("express").Router();
const usersRouter = require("./users");
const articlesRouter = require("./articles");
const auth = require("../middlewares/auth");
const { createUser, login } = require("../controllers/users");

router.get("/", (req, res) => {
  res.send("Server is running");
});
router.post("/signup", createUser);
router.post("/signin", login);
router.use(auth);
router.use("/articles", articlesRouter);
router.use("/users", usersRouter);
module.exports = router;
