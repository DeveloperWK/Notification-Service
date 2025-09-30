"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const redis_config_1 = __importDefault(require("./configs/redis.config"));
(async () => {
    await redis_config_1.default.connect();
    console.log("Connected to Redis");
})();
(async () => {
    redis_config_1.default.subscribe("POST_LIKED", (message) => {
        console.log("👍 Received event for liking a post...");
        const events = JSON.parse(message);
        events.map((event) => {
            console.log(`\nRecipient Id: ${event.recipientId}`);
            console.log(`Like Id, ${event.data.likerId}`);
            console.log(`Post Id"${event.data.postId}"\n`);
        });
    });
})();
//# sourceMappingURL=notification-worker.js.map