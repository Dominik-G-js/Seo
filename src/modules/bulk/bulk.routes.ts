import { Router } from "express";
import * as controller from "./bulk.controller";

const router = Router();

router.post("/upload", controller.uploadCsv);

export default router;
