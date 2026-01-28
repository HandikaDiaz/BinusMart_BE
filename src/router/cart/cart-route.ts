import { Router } from "express";
import * as CartController from "../../controllers/cart-controller";
import { authentication } from "../../middlewares/authentication";

const router = Router();

router.use(authentication);

router.get("/get-my-cart", authentication, CartController.getMyCart);
router.post("/create", authentication, CartController.addToCart);
router.put("/update-quantity/:cartId", authentication, CartController.updateCartItem);
router.put("/update-status/:cartId", authentication, CartController.updateStatusCart);
router.delete("/remove/:cartId", authentication, CartController.removeCartItem);

export default router;
