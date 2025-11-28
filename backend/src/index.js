import express from "express";
import cors from "cors";

// Import Routes
import itemRoutes from "./routes/item-routes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Routes API
app.use("/api/items", itemRoutes);

app.listen(PORT, () => {
  console.log(`Server Inventory (ESM) berjalan di http://localhost:${PORT}`);
});
