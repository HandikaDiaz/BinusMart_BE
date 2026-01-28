import { ProductDto, UpdateProductDto } from "../dto/product-dto";
import { prisma } from "../libs/prisma";
import * as ProductRepository from "../repositories/product-repo";
import * as VariantRepository from "../repositories/variant-repo";
import * as ImageRepository from "../repositories/image-repo";
import * as SpecificationRepository from "../repositories/specification-repo";
import * as CartRepository from "../repositories/cart-repo";

export async function getAllProducts() {
    return ProductRepository.findAllProduct();
}

export async function getProductById(id: string) {
    const product = await ProductRepository.findProductById(id);

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
}

export async function getProductByUserId(userId: string) {
    const product = await ProductRepository.findProductByUserId(userId);

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
}

export async function createProduct(data: ProductDto, sellerId: string) {
    return ProductRepository.createProduct(data, sellerId);
}

export async function updateProduct(id: string, data: UpdateProductDto, sellerId: string) {
    const exist = await ProductRepository.findProductById(id);
    if (!exist) throw new Error("Product not found");

    if (sellerId !== exist.sellerId) throw new Error("Unauthorized");

    const updateProductData: any = {
        productName: data.productName,
        fullDescription: data.fullDescription,
        shortDescription: data.shortDescription,
        category: data.category,
        length: data.length,
        width: data.width,
        height: data.height,
        dimensionUnit: data.dimensionUnit,
        weight: data.weight,
        weightUnit: data.weightUnit,
        material: data.material,
        warrantyPeriod: parseInt(data.warrantyPeriod?.toString() || '0') || undefined,
        warrantyType: data.warrantyType,
        warrantyDetail: data.warrantyDetail,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        tag: data.tag,
        isActive: data.isActive,
        isFeatured: data.isFeatured,
        updatedAt: new Date()
    };

    Object.keys(updateProductData).forEach(key => {
        if (updateProductData[key] === undefined) {
            delete updateProductData[key];
        }
    });

    await ProductRepository.updateProduct(id, updateProductData);

    if (data.images && data.images.length > 0) {
        await ImageRepository.deleteImage(id);

        await ImageRepository.createImage(id, data);

        // await prisma.image.createMany({
        //     data: data.images.map(img => ({
        //         url: img.url,
        //         isPrimary: img.isPrimary || false,
        //         productId: id
        //     }))
        // });
    }

    if (data.specifications && data.specifications.length > 0) {
        await SpecificationRepository.deleteSpecifications(id);

        await SpecificationRepository.createSpecifications(id, data);
    }

    const incomingVariants = data.variants || [];
    const existingVariants = exist.variants;
    const existingVariantIds = existingVariants.map(v => v.id);

    const variantsToUpdate = incomingVariants.filter(v => v.id && existingVariantIds.includes(v.id));
    const variantsToCreate = incomingVariants.filter(v => !v.id);

    const incomingVariantIds = incomingVariants.map(v => v.id).filter(Boolean) as string[];
    const variantIdsToRemove = existingVariantIds.filter(id => !incomingVariantIds.includes(id));

    for (const variant of variantsToUpdate) {
        await VariantRepository.updateVariant(variant)
    }

    for (const variant of variantsToCreate) {
        await VariantRepository.createVariant(id, variant)
    }

    if (variantIdsToRemove.length > 0) {
        const carts = await CartRepository.findAllCart(variantIdsToRemove);

        const variantIdsWithCart = [...new Set(carts.map(c => c.variantsId))];
        const variantIdsWithoutCart = variantIdsToRemove.filter(
            id => !variantIdsWithCart.includes(id)
        );

        if (variantIdsWithCart.length > 0) {
            await VariantRepository.multipleUpdateVariant(id, variantIdsWithCart);
        }

        if (variantIdsWithoutCart.length > 0) {
            await VariantRepository.multipleDeleteVariant(id, variantIdsWithoutCart);
        }
    }

    return await ProductRepository.findProductById(id);
}

export async function deleteProduct(id: string, userId: string) {
    const exist = await ProductRepository.findProductById(id);
    if (!exist) throw new Error("Product not found");

    if (userId !== exist.sellerId) throw new Error("Unauthorized");

    if (exist.carts.length > 0 || exist.reviews.length > 0) {
        return ProductRepository.updateArchiveProduct(id);
    };

    return ProductRepository.deleteProduct(id);
}
