"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const node_test_1 = __importDefault(require("node:test"));
const mailer_1 = require("../../utils/mailer");
(0, node_test_1.default)("buildContactEmailOptions sends the message to your inbox", () => {
    var _a, _b, _c;
    const options = (0, mailer_1.buildContactEmailOptions)({
        name: "Alice",
        email: "alice@example.com",
        subject: "Project inquiry",
        message: "Hello, I would love to work together.",
    });
    strict_1.default.equal(options.to, "sultan.seam23@gmail.com");
    strict_1.default.match((_a = options.subject) !== null && _a !== void 0 ? _a : "", /New contact message/i);
    strict_1.default.match((_b = options.text) !== null && _b !== void 0 ? _b : "", /Alice/);
    strict_1.default.match((_c = options.html) !== null && _c !== void 0 ? _c : "", /alice@example.com/);
});
//# sourceMappingURL=contact.service.test.js.map