const mongoose = require("mongoose");
mongoose
  .connect("mongodb://127.0.0.1:27017/signPage")
  .then(() => console.log("✅ MongoDB connection complete"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const conn = mongoose.connection;

conn.on("disconnected", () => {
  console.log("⚠️ MongoDB connection disconnected");
});

module.exports = conn;
