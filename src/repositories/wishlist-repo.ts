import { prisma } from "../libs/prisma";

export async function findWishlist(userId: string) {
    return prisma.wishlist.findMany({
        where: {
            userId
        },
        include: {
            items: true,
        }
    });
};

export async function findWishlistItem(wishlistId: string, productId: string, variantId?: string) {
    return prisma.wishlistItem.findFirst({
        where: {
            wishlistId,
            productId,
            ...(variantId && { variantId })
        }
    });
};

export async function createWishlist(userId: string) {
    return await prisma.wishlist.create({
        data: { userId }
    });
};

export async function createWishlistItem(wishlistId: string, productId: string, variantId: string) {
    return prisma.wishlistItem.create({
        data: {
            productId,
            wishlistId,
            variantId
        },
        include: {
            product: true,
            variant: true
        }
    });
};

export async function removeWishlistItem(itemId: string) {
    return prisma.wishlistItem.delete({
        where: {
            id: itemId
        }
    });
};