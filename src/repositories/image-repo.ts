import { prisma } from "../libs/prisma";

interface ImageDTO {
    id: string;
    url: string;
    isPrimary: boolean;
}

export async function createImage(id: string, data: any) {
    return prisma.image.createMany({
        data: data.images.map((img: ImageDTO) => ({
            url: img.url,
            isPrimary: img.isPrimary || false,
            productId: id
        }))
    });
};

export async function deleteImage(id: string) {
    return prisma.image.deleteMany({
        where: { productId: id }
    });
};