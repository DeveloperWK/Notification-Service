"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEvent = void 0;
const redis_config_1 = __importDefault(require("../configs/redis.config"));
const createEvent = async (req, res) => {
    try {
        const { eventType, recipientId, data } = req.body;
        console.log({
            eventType,
            recipientId,
            data,
        });
        const event = [];
        const newEvent = {
            id: event.length + 1,
            eventType,
            recipientId,
            data,
        };
        event.push(newEvent);
        await redis_config_1.default.publish(`${eventType}`, JSON.stringify(event));
        res.status(201).json({
            message: "Event Created",
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            error,
        });
    }
};
exports.createEvent = createEvent;
//# sourceMappingURL=Notify.controllers.js.map