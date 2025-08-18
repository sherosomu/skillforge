import { Router } from "express";
import { listProblems, getProblemBySlug } from "../controllers/problemsController.js";
const router = Router();

router.get("/", listProblems);
router.get("/:slug", getProblemBySlug);

export default router;
