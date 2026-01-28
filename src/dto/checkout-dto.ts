import { z } from "zod";

export const AddressSchema = z.object({
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    zipCode: z.string().min(1),
    country: z.string().min(1),
    phone: z.string().min(5),
});

export const CheckoutSchema = z.object({
    paymentMethod: z.enum(["COD", "CREDIT_CARD", "BANK_TRANSFER", "E_WALLET"]).optional().default("COD"),
    shippingPrice: z.number().nonnegative().optional().default(0),
    taxPrice: z.number().nonnegative().optional().default(0),
    shippingAddress: AddressSchema,
});

export type CheckoutDto = z.infer<typeof CheckoutSchema>;
