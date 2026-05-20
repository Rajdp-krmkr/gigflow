"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const db_1 = require("./config/db");
const env_1 = require("./config/env");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const leadRoutes_1 = __importDefault(require("./routes/leadRoutes"));
const errorHandler_1 = require("./middleware/errorHandler");
const databaseMiddleware_1 = require("./middleware/databaseMiddleware");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, morgan_1.default)("dev"));
app.get("/api/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running"
    });
});
app.use("/api", databaseMiddleware_1.requireDatabaseConnection);
app.use("/api/auth", authRoutes_1.default);
app.use("/api/leads", leadRoutes_1.default);
app.use(errorHandler_1.notFound);
app.use(errorHandler_1.errorHandler);
const startServer = async () => {
    app.listen(env_1.env.port, () => {
        console.log(`Server running on port ${env_1.env.port}`);
    });
    await (0, db_1.connectDatabase)();
};
void startServer();
