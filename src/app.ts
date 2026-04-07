import path from "path";
import express from "express";
import productRoutes from "./modules/product/product.routes";
import bulkRoutes from "./modules/bulk/bulk.routes";
import { errorHandler } from "./core/middleware/error.middleware";

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/models", async (_req, res, next) => {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models");
    const data = await response.json();
    const free = (data as any).data
      .filter((m: any) => m.id.endsWith(":free"))
      .map((m: any) => ({ id: m.id, name: m.name || m.id }))
      .sort((a: any, b: any) => a.name.localeCompare(b.name));
    res.json({ success: true, data: free });
  } catch (err) {
    next(err);
  }
});

app.use("/api/product", productRoutes);
app.use("/api/bulk", bulkRoutes);

app.use(errorHandler);

export default app;
