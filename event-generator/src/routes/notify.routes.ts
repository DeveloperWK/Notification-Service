import { Router } from "express";
import { createEvent } from "../controllers/Notify.controllers";

const router = Router();
router.post("", createEvent);
export default router;
