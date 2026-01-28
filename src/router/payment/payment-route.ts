import { Router } from "express";
import { authentication } from "../../middlewares/authentication";
import * as paymentController from "../../controllers/payment-controller";

const router = Router();

router.post('/transaction', authentication, paymentController.createPayment);

export default router;