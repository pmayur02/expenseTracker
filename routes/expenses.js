const express = require("express");
const expenseController = require("../controller/expenses");
const router = express.Router();
const {authenticate} = require("../middleware/authenticate")

router.get("/getAllExpenses", authenticate, expenseController.getExpenses)
router.post("/createExpense", authenticate, expenseController.createExpense)
router.post("/updateExpense/:id", authenticate, expenseController.updateExpense)
router.get("/totalAmount", authenticate, expenseController.totalAmount)

module.exports = router;