import { Router } from "express";
import { authentication } from "../../middlewares/authentication";
import * as paymentController from "../../controllers/payment-controller";

const router = Router();

router.post('/transaction', authentication, paymentController.createPayment);
router.put('/reduce-stock', authentication, paymentController.reduceStockAfterPayment);

export default router;