"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
const APP_1 = __importDefault(require("./APP"));
const redis_config_1 = __importDefault(require("./configs/redis.config"));
(0, dotenv_1.configDotenv)();
const _PORT = process.env.PORT;
(async () => {
    await redis_config_1.default.connect();
    APP_1.default.listen(_PORT, () => {
        console.log(`server is running port ${_PORT}`);
    });
})();
//# sourceMappingURL=server.js.map