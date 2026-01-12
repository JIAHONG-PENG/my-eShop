import express from "express";
import { bootstrap } from "../controllers/bootstrapController.js";

const router = express.Router();

router.get("/", bootstrap);

export default router;