import { CartDto, CartStatusDto } from "../dto/cart-dto";
import * as CartRepo from "../repositories/cart-repo";
import * as VariantRepo from "../repositories/variant-repo";
import *  as AuthRepo from "../repositories/auth-repo";

export async function getCartForUser(userId: string) {
    return CartRepo.findCartByUserId(userId);
};

export async function addItemToCart(data: CartDto, userId: string) {
    const variant = await VariantRepo.findVariantById(data.variantId);
    if (!variant) throw new Error("Product variant not found");

    const user = await AuthRepo.findUserByUserId(userId);
    if (!user?.id) throw new Error("Unauthorized");

    if (variant.stock < 0) throw new Error("Not enough stock");

    return CartRepo.createCart(data, userId);
};

export async function updateQuantityCartItem(quantity: number, cartId: string, userId: string) {
    const cart = await CartRepo.findCartById(cartId);
    if (!cart) throw new Error("Cart not found");

    const variant = await VariantRepo.findVariantById(cart.variantsId);
    if (!variant) throw new Error("Product variant not found");

    const user = await AuthRepo.findUserByUserId(userId);
    if (cart.userId !== user?.id) throw new Error("Unauthorized");

    if (variant.stock < 0 || variant.stock < quantity) throw new Error("Not enough stock");

    return await CartRepo.updateQuantityCart(cartId, quantity);
};

export async function updateStatusCart(cartId: string, userId: string, cartStatus: CartStatusDto) {
    const cart = await CartRepo.findCartById(cartId);
    if (!cart) throw new Error("Cart not found");

    const user = await AuthRepo.findUserByUserId(userId);
    if (cart.userId !== user?.id) throw new Error("Unauthorized");

    return await CartRepo.updateStatus(cartId, cartStatus);
};

export async function removeItemFromCart(cartId: string, userId: string) {
    const cart = await CartRepo.findCartById(cartId);
    if (!cart) throw new Error("Cart not found");

    const user = await AuthRepo.findUserByUserId(userId);
    if (cart.userId !== user?.id) throw new Error("Unauthorized");

    return CartRepo.removeCartItem(cart.id);
};
