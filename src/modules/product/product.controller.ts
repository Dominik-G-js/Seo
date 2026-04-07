import { RequestHandler } from "express";
import { generateContent } from "./product.service";
import { ProductInputDto } from "./product.schema";

export const generate: RequestHandler = async (req, res, next) => {
  try {
    const input: ProductInputDto = req.body;
    const content = await generateContent(input);
    res.json({ success: true, data: content });
  } catch (err) {
    next(err);
  }
};
