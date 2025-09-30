"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const notify_routes_1 = __importDefault(require("./routes/notify.routes"));
const APP = (0, express_1.default)();
APP.use(express_1.default.json()).use("/api/v1/notify", notify_routes_1.default);
exports.default = APP;
//# sourceMappingURL=APP.js.map