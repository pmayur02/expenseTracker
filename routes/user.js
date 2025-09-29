const express = require("express");
const router = express.Router();
const userController = require("../controller/user");



router.get("/getAllUsers",userController.getAllUsers);
router.get("/getUser/:id",userController.getUser);
router.post("/register",userController.registerUser);
router.post("/update/:id",userController.updateUser);
router.delete("/delete/:id",userController.deleteUser);
router.post("/login",userController.login);


module.exports = router;
