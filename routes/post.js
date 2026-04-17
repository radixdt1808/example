const express = require('express');
const postController = require('../controller/post.controller');
const authMiddleWare = require("../middleware/authMiddleWare");
const router = express.Router();


router.post("/", authMiddleWare.checkAuth,postController.save);
router.get("/:id", postController.show);
router.get("/", postController.showAll);
router.patch("/:id", authMiddleWare.checkAuth,postController.update);
router.delete("/:id", authMiddleWare.checkAuth,postController.deletePost);
module.exports = router;