import cors from "cors";
import express from "express";
import morgan from "morgan";
import { connectDatabase } from "./config/db";
import { env } from "./config/env";
import authRoutes from "./routes/authRoutes";
import leadRoutes from "./routes/leadRoutes";
import { errorHandler, notFound } from "./middleware/errorHandler";
import { requireDatabaseConnection } from "./middleware/databaseMiddleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running"
  });
});

app.use("/api", requireDatabaseConnection);
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async (): Promise<void> => {
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });

  await connectDatabase();
};

// Export app and startServer for testing
export { app, startServer };

// Auto-start only when not testing
if (env.nodeEnv !== 'test') {
  void startServer();
}
