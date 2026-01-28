import { RegisterDto } from "../dto/auth-dto";
import { prisma } from "../libs/prisma";

export async function findUserByUserId(userId: string) {
    return prisma.user.findUnique({
        where: {
            id: userId
        },
    });
};

export async function findUserByEmailOrUsername(email: string) {
    return prisma.user.findFirst({
        where: {
            email
        },
    });
};

export async function createUser(data: RegisterDto) {
    return prisma.user.create({
        data: {
            email: data.email,
            password: data.password,
            name: data.name,
            avatar: "https://i.pinimg.com/736x/8f/b2/ba/8fb2bae4938fb58ea89b4c5a00613eb2.jpg"
        },
    });
};