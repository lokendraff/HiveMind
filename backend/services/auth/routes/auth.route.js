import express from "express"
// [PHASE 2 - BILLING] import { deductCredits, updateUserPayment } from "../controllers/auth.controller.js"
import { login, logOut } from "../controllers/auth.controller.js"

const router=express.Router()

router.post("/login",login)
router.get("/logout",logOut)
// [PHASE 2 - BILLING] router.post("/update-plan",updateUserPayment)
// [PHASE 2 - BILLING] router.post("/deduct-credits",deductCredits)
export default router