import { Router } from "express";
import { validate } from "../../core/middleware/validate";
import { productInputSchema } from "./product.schema";
import * as controller from "./product.controller";

const router = Router();

router.post("/generate", validate(productInputSchema), controller.generate);

export default router;
