import express from "express"
import { agent } from "../controllers/agent.controller.js"
import multer from "multer"

const router = express.Router()

router.post("/chat", multer({ storage: multer.memoryStorage() }).single("file"), agent)

export default router