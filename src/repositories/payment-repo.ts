import midtrans from "../libs/midtrans";

export async function createTransaction(params: any) {
    return await midtrans.createTransaction(params);
};