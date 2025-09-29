const express = require("express");
const router = express.Router();
const userRoutes = require("./user");
const expenseRoutes = require("./expenses");

router.use("/user",userRoutes);
router.use("/expenses",expenseRoutes);


module.exports = router;