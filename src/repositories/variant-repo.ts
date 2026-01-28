import { VariantDTO } from "../dto/variant-dto";
import { prisma } from "../libs/prisma";

export async function findFirstVariant(variantId: string) {
    return prisma.variants.findFirst({
        where: {
            id: variantId,
            isActive: true
        },
        select: {
            id: true,
            variantName: true,
            price: true,
            stock: true,
            SKU: true,
            color: true,
            size: true,
            carts: true
        }
    });
}

export async function findVariantByProductId(productId: string) {
    return prisma.variants.findMany({
        where: {
            productId,
            isActive: true
        },
        select: {
            variantName: true,
            price: true,
            stock: true,
            SKU: true,
            color: true,
            size: true,
            carts: true
        }
    });
};

export async function findVariantById(id: string) {
    return prisma.variants.findUnique({
        where: {
            id
        },
        select: {
            variantName: true,
            price: true,
            stock: true,
            SKU: true,
            color: true,
            size: true
        }
    });
};

export async function createVariant(id: string, variant: VariantDTO) {
    return prisma.variants.create({
        data: {
            variantName: variant.variantName,
            price: parseFloat(variant.price.toString()),
            stock: parseInt(variant.stock.toString()),
            SKU: variant.SKU,
            color: variant.color,
            size: variant.size,
            isPrimary: variant.isPrimary || false,
            productId: id,
            isActive: true
        }
    });
};

export async function updateVariant(variant: VariantDTO) {
    return prisma.variants.update({
        where: { id: variant.id },
        data: {
            variantName: variant.variantName,
            price: parseFloat(variant.price.toString()),
            stock: parseInt(variant.stock.toString()),
            SKU: variant.SKU,
            color: variant.color,
            size: variant.size,
            isPrimary: variant.isPrimary || false,
        }
    });
};

export async function multipleUpdateVariant(id: string, variantIdsWithCart: string[]) {
    return prisma.variants.updateMany({
        where: {
            id: { in: variantIdsWithCart },
            productId: id
        },
        data: { isActive: false }
    });
};

export async function updateArchiveVariant(variantId: string) {
    return prisma.variants.updateMany({
        where: {
            id: variantId
        },
        data: {
            isActive: false
        }
    });
};

export async function deleteVariant(id: string) {
    return prisma.variants.delete({
        where: {
            id
        },
    });
};

export async function multipleDeleteVariant(id: string, variantIdsWithoutCart: string[]) {
    return prisma.variants.deleteMany({
        where: {
            id: { in: variantIdsWithoutCart },
            productId: id
        }
    });
};