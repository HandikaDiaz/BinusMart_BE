import { Router } from "express";
import * as ProductController from "../../controllers/product-controller";
import { authentication } from "../../middlewares/authentication";

const router = Router();

router.get("/all", ProductController.getProducts);
router.get("/my-product", authentication, ProductController.getMyProduct);
router.get("/:id", ProductController.getProduct);

router.post("/create", authentication, ProductController.createProduct);
router.put("/update/:id", authentication, ProductController.updateProduct);
router.delete("/delete/:id", authentication, ProductController.deleteProduct);

export default router;
