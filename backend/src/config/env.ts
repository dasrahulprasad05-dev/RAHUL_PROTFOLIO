import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || "5000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  jwtSecret: process.env.JWT_SECRET || "fallback-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  llmApiKey: (process.env.LLM_API_KEY || process.env.GEMINI_API_KEY || "").trim(),
  llmModel: (process.env.LLM_MODEL || "gemini-3.1-flash-lite").trim(),
};
