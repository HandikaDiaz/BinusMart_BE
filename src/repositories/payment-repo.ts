import midtrans from "../libs/midtrans";
import { prisma } from "../libs/prisma";

export async function createTransaction(params: any) {
    return await midtrans.createTransaction(params);
};

export async function reduceQuantity(variantId: string, quantity: number) {
    return prisma.variants.updateMany({
        where: {
            id: variantId
        },
        data: {
            stock: {
                decrement: quantity
            }
        }
    });
};