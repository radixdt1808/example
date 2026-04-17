const express = require("express");
const router = express.Router();
const userController = require('../controller/userroute.controller');

//insert data of user form
router.post("/add", userController.upload, userController.saveuser)
// home page listing
router.get("/", userController.showUser)
// add user form listing
router.get("/add", userController.addForm)
//edit user
router.get("/edit/:id", userController.showUserId);
router.post("/edit/:id", userController.upload, userController.updateUser)
router.get("/delete/:id", userController.deleteUser)
module.exports = router;