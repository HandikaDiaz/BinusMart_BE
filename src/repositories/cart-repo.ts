import { CartDto, CartStatusDto } from "../dto/cart-dto";
import { prisma } from "../libs/prisma";

export async function findAllCart(variantIdsToRemove: string[]) {
  return prisma.cart.findMany({
    where: {
      variantsId: { in: variantIdsToRemove }
    },
    select: {
      variantsId: true
    }
  });
};

export async function findCartById(cartId: string) {
  return prisma.cart.findUnique({
    where: { id: cartId },
    include: {
      variant: true,
      product: true
    }
  });
};

export async function findCartByUserId(userId: string) {
  return prisma.cart.findMany({
    where: {
      userId
    },
    include: {
      variant: true,
      product: {
        include: {
          image: true
        }
      },
    }
  });
};

export async function createCart(data: CartDto, userId: string) {
  return prisma.cart.create({
    data: {
      quantity: data.quantity,
      status: "PENDING",
      user: {
        connect: {
          id: userId
        }
      },
      product: {
        connect: {
          id: data.productId
        }
      },
      variant: {
        connect: {
          id: data.variantId
        }
      },
    },
  });
};

export async function updateQuantityCart(cartId: string, quantity: number) {
  return prisma.cart.update({
    where: {
      id: cartId
    },
    data: {
      quantity
    },
  });
};

export async function updateStatus(cartId: string, cartStatus: CartStatusDto) {
  return prisma.cart.updateMany({
    where: {
      id: cartId
    },
    data: {
      status: cartStatus
    },
  });
};

export async function removeCartItem(cartId: string) {
  return prisma.cart.delete({
    where: {
      id: cartId
    },
  });
};
