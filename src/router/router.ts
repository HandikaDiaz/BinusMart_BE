import { Router } from "express";
import authRouter from "./auth/auth-route";
import productRouter from "./product/product";
import cartRouter from "./cart/cart-route";
import paymentRouter from "./payment/payment-route";

const router = Router();

router.use('/auth', authRouter)
router.use("/product", productRouter);
router.use("/cart", cartRouter);
router.use("/payment", paymentRouter);

export default router;