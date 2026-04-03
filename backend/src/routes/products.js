import { Router } from "express";
import { getFeaturedProducts, getProducts } from "../controllers/productsController.js";

const router = Router();

router.get("/", getProducts);
router.get("/featured", getFeaturedProducts);

export default router;
