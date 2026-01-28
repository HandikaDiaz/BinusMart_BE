import { DimensionUnit, TypeWarranty, WeightUnit } from "@prisma/client";
import { ProductDto, UpdateProductDto } from "../dto/product-dto";
import { prisma } from "../libs/prisma";

export async function findAllProduct() {
    return prisma.product.findMany({
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        include: {
            seller: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    avatar: true
                }
            },
            image: {
                select: {
                    url: true,
                    isPrimary: true
                }
            },
            variants: {
                select: {
                    variantName: true,
                    price: true,
                    stock: true,
                    SKU: true,
                    color: true,
                    size: true,
                    isPrimary: true
                }
            },
            reviews: {
                select: {
                    id: true,
                    comment: true
                }
            }
        }
    });
}

export async function findProductById(id: string) {
    return prisma.product.findUnique({
        where: { id, isActive: true },
        include: {
            seller: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            variants: {
                where: {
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
                    isPrimary: true,
                    isActive: true
                },
                orderBy: { id: "desc" }
            },
            image: {
                select: {
                    url: true,
                    isPrimary: true
                }
            },
            reviews: {
                select: {
                    id: true,
                    comment: true
                }
            },
            carts: {
                select: {
                    id: true,
                }
            },
            specifications: {
                select: {
                    id: true,
                    specificationName: true,
                    specificationDetail: true
                }
            }
        }
    });
}

export async function findProductByUserId(userId: string) {
    return prisma.product.findMany({
        where: { sellerId: userId, isActive: true },
        include: {
            seller: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            variants: {
                select: {
                    id: true,
                    variantName: true,
                    price: true,
                    stock: true,
                    SKU: true,
                    color: true,
                    size: true,
                    isPrimary: true
                }
            },
            image: {
                select: {
                    url: true,
                    isPrimary: true
                }
            },
            reviews: {
                select: {
                    id: true,
                    comment: true
                }
            }
        }
    });
}

export async function createProduct(data: ProductDto, sellerId: string) {
    return prisma.product.create({
        data: {
            productName: data.productName,
            fullDescription: data.fullDescription,
            image: {
                create: data.images.map((image) => ({
                    url: image.url,
                    isPrimary: image.isPrimary
                }))
            },
            shortDescription: data.shortDescription ?? "",

            category: data.category,

            length: data.length ?? 0,
            width: data.width ?? 0,
            height: data.height ?? 0,
            dimensionUnit: data.dimensionUnit as DimensionUnit ?? DimensionUnit.CM,

            weight: data.weight ?? 0,
            weightUnit: data.weightUnit as WeightUnit ?? WeightUnit.KG,

            material: data.material ?? "",

            warrantyPeriod: data.warrantyPeriod ?? 0,
            warrantyType: data.warrantyType as TypeWarranty ?? TypeWarranty.MANUFACTURER,
            warrantyDetail: data.warrantyDetail ?? "",

            variants: {
                create: data.variants.map((variant) => ({
                    variantName: variant.variantName,
                    price: variant.price,
                    stock: variant.stock,
                    SKU: variant.SKU,
                    color: variant.color,
                    size: variant.size
                }))
            },

            specifications: {
                create: data.specifications.map((specification) => ({
                    specificationName: specification.specificationName,
                    specificationDetail: specification.specificationDetail
                }))
            },

            metaTitle: data.metaTitle ?? "",
            metaDescription: data.metaDescription ?? "",
            tag: data.tag ?? [],

            isActive: data.isActive ?? true,
            isFeatured: data.isFeatured ?? true,

            sellerId,
        }
    });
}

export async function updateProduct(id: string, data: any) {
    return prisma.product.update({
        where: { id },
        data
    });
}

export async function updateArchiveProduct(id: string) {
    return prisma.product.update({
        where: { id },
        data: {
            isActive: false
        }
    });
}

export async function deleteProduct(id: string) {
    return await prisma.$transaction(async (tx) => {
        await tx.review.deleteMany({
            where: { productId: id }
        });

        await tx.image.deleteMany({
            where: { productId: id }
        });

        await tx.variants.deleteMany({
            where: { productId: id }
        });

        await tx.specifications.deleteMany({
            where: { productId: id }
        });

        await tx.cart.deleteMany({
            where: {
                productId: id,
                status: { in: ['PENDING', 'CANCELED'] }
            }
        });

        await tx.wishlistItem.deleteMany({
            where: { productId: id }
        });

        return await tx.product.delete({
            where: { id }
        });
    });
}
