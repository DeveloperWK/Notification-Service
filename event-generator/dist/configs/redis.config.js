"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const redis_1 = require("redis");
const redis_client = (0, redis_1.createClient)({
    url: "redis://:wasi@localhost:6379",
});
redis_client.on("error", (err) => {
    console.log("Redis Client Error", err);
});
exports.default = redis_client;
//# sourceMappingURL=redis.config.js.map