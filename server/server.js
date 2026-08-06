const app = require("./app");
const dotenv = require("dotenv");
const { connectDB } = require("./config/db");

dotenv.config();

const PORT = process.env.PORT || 8080;

const startServer = (portToUse) => {
  const server = app.listen(portToUse, "0.0.0.0", () => {
    console.log(`🚀 HouseHub Server running on http://localhost:${portToUse}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`⚠️ Port ${portToUse} is in use. Retrying on port ${Number(portToUse) + 1}...`);
      setTimeout(() => startServer(Number(portToUse) + 1), 1000);
    } else {
      console.error("❌ Server error:", err);
    }
  });
};

connectDB()
  .then(() => {
    startServer(PORT);
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });
