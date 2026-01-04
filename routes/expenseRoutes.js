import express from "express"
import { addExpense, deleteExpense, getExpenses, getSingleExpense, updateExpense } from "../controllers/expenseControllers.js"
const router = express.Router()


router.post("/insert",addExpense)
router.get("/view-all",getExpenses)
router.get("/view/:id",getSingleExpense)
router.put("/edit/:id",updateExpense)
router.delete("/delete/:id",deleteExpense)

export default router