
export interface CartDto {
    quantity: number;
    productId?: string;
    variantId: string;
};

export enum CartStatusDto {
    PENDING = "PENDING",
    PROCESSING = "PROCESSING",
    SHIPPED = "SHIPPED",
    DELIVERED = "DELIVERED",
    CANCELED = "CANCELED"
};

export interface PaymentCartItemDetailDto {
    variantId: string;
    name: string;
    quantity: number;
    price: number;
};