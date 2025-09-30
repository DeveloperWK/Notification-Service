import { Router } from "express";
import { createUser, getUserById } from "../Controllers/User/user.controllers";
import jwtVerify from "../middaleware/jwt.verify";
const router = Router();

router.post("", createUser).get("/:id", jwtVerify, getUserById);

export default router;
