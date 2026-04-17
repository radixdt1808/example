const express = require("express");
const userController = require("../controller/user.controller");
const authMiddleWare = require("../middleware/authMiddleWare");
const router = express.Router();

router.post("/signUp",authMiddleWare.checkAuth, userController.signUp);
router.get("/login", userController.login);
router.get("/:id", userController.showUser);

module.exports = router;