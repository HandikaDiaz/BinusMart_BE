import { Response } from "express";
import { CustomRequest } from "../libs/custom-request";
import * as CartService from "../services/cart-service";

export async function getMyCart(req: CustomRequest, res: Response) {
    try {
        const userId = req.user!.id;
        const cart = await CartService.getCartForUser(userId);
        res.json({
            success: true,
            data: cart
        });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}

export async function addToCart(req: CustomRequest, res: Response) {
    try {
        const userId = req.user!.id;
        const result = await CartService.addItemToCart(req.body, userId);
        res.status(201).json({
            success: true,
            result
        });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}

export async function updateCartItem(req: CustomRequest, res: Response) {
    try {
        const userId = req.user!.id;
        const quantity = req.body.quantity;
        const { cartId } = req.params;
        const result = await CartService.updateQuantityCartItem(quantity, cartId, userId);
        res.json({
            success: true,
            result
        });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}

export async function updateStatusCart(req: CustomRequest, res: Response) {
    try {
        const userId = req.user!.id;
        const status = req.body.status;
        const { cartId } = req.params;
        const result = await CartService.updateStatusCart(cartId, userId, status);
        res.json({
            success: true,
            result
        });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}

export async function removeCartItem(req: CustomRequest, res: Response) {
    try {
        const userId = req.user!.id;
        const { cartId } = req.params;
        await CartService.removeItemFromCart(cartId, userId);
        res.json({ success: true, message: "Item removed from cart" });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}
