import { prisma } from "../libs/prisma";

interface SpecificationDTO {
    specificationName: string;
    specificationDetail: string;
}

export async function createSpecifications(id: string, data: any) {
    return prisma.specifications.createMany({
        data: data.specifications.map((spec: SpecificationDTO) => ({
            specificationName: spec.specificationName,
            specificationDetail: spec.specificationDetail,
            productId: id
        }))
    });
};

export async function deleteSpecifications(id: string) {
    return prisma.specifications.deleteMany({
        where: { productId: id }
    });
};