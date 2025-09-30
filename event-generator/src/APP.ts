import express, { type Application } from "express";
import notifyRoutes from "./routes/notify.routes";

const APP: Application = express();
APP.use(express.json()).use("/api/v1/notify", notifyRoutes);

export default APP;
