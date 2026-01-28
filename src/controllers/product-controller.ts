import { Response } from "express";
import * as ProductService from "../services/product-service";
import { CustomRequest } from "../libs/custom-request";

export async function getProducts(req: CustomRequest, res: Response) {
    try {
        const products = await ProductService.getAllProducts();
        res.json({
            success: true,
            data: products
        });
    } catch (err: any) {
        res.status(500).json({ success: false, message: err.message });
    }
}

export async function getProduct(req: CustomRequest, res: Response) {
    try {
        const product = await ProductService.getProductById(req.params.id);
        res.json({
            success: true,
            data: product
        });
    } catch (err: any) {
        res.status(404).json({ success: false, message: err.message });
    }
}

export async function getMyProduct(req: CustomRequest, res: Response) {
    try {
        const product = await ProductService.getProductByUserId(req.user?.id);
        res.json({
            success: true,
            data: product
        });
    } catch (err: any) {
        res.status(404).json({ success: false, message: err.message });
    }
}

export async function createProduct(req: CustomRequest, res: Response) {
    try {
        const sellerId = req.user?.id;
        const product = await ProductService.createProduct(req.body, sellerId);
        res.status(201).json({
            success: true,
            data: product
        });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}

export async function updateProduct(req: CustomRequest, res: Response) {
    try {
        const sellerId = req.user?.id;
        const product = await ProductService.updateProduct(
            req.params.id,
            req.body,
            sellerId
        );
        res.status(201).json({
            success: true,
            data: product
        });
    } catch (err: any) {
        res.status(400).json({ success: false, message: err.message });
    }
}

export async function deleteProduct(req: CustomRequest, res: Response) {
    try {
        await ProductService.deleteProduct(req.params.id, req?.user.id);
        res.status(201).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (err: any) {
        res.status(404).json({ success: false, message: err.message });
    }
}
