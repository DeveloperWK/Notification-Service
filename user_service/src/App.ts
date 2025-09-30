import express from "express";
import UsersServiceRoutes from "./Routes/User.routes";
const APP = express();

APP
    .use(express.json())
    .use("/service/v1/users-service", UsersServiceRoutes);

export default APP;
