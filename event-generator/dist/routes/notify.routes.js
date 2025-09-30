"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Notify_controllers_1 = require("../controllers/Notify.controllers");
const router = (0, express_1.Router)();
router.post("", Notify_controllers_1.createEvent);
exports.default = router;
//# sourceMappingURL=notify.routes.js.map