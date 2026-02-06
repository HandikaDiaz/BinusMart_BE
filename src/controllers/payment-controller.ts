import { Response } from "express";
import { CustomRequest } from "../libs/custom-request";
import * as paymentService from "../services/payment-service";

export async function createPayment(req: CustomRequest, res: Response) {
    try {
        const { totalAmount, cart, platform } = req.body;
        const result = await paymentService.initialPayment(totalAmount, cart, platform);
        res.json({
            success: true,
            data: result
        });
    } catch (err: any) {
        res.status(404).json({ success: false, message: err.message });
    }
};