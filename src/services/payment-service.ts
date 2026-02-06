import * as paymentRepository from "../repositories/payment-repo";
import { PaymentCartItemDetailDto } from "../dto/cart-dto";

export async function initialPayment(totalAmount: number, cart: PaymentCartItemDetailDto[], platform: 'web' | 'mobile' = 'web') {
    if (!cart || cart.length === 0) {
        throw new Error("Cart is empty");
    }

    const productsSubtotal = cart.reduce((sum, item) =>
        sum + (item.price * item.quantity), 0
    );

    const tax = Math.round(productsSubtotal * 0.11);

    const shipping = productsSubtotal > 0 ? 20000 : 0;

    const calculatedTotal = productsSubtotal + tax + shipping;

    if (Math.abs(totalAmount - calculatedTotal) > 1) {
        throw new Error(`Total amount mismatch. 
            Frontend sent: ${totalAmount}, 
            Calculated: ${calculatedTotal}
            Products: ${productsSubtotal}
            Tax: ${tax}
            Shipping: ${shipping}`);
    }

    const itemDetails = [
        ...cart.map((item) => ({
            name: item.name.substring(0, 50),
            price: item.price,
            quantity: item.quantity,
        })),

        ...(tax > 0 ? [{
            name: "PPN 11%",
            price: tax,
            quantity: 1,
        }] : []),

        ...(shipping > 0 ? [{
            name: "Shipping Fee",
            price: shipping,
            quantity: 1,
        }] : [])
    ];

    const itemDetailsTotal = itemDetails.reduce((sum, item) =>
        sum + (item.price * item.quantity), 0
    );

    if (Math.abs(totalAmount - itemDetailsTotal) > 1) {
        throw new Error(`Midtrans validation failed. 
            Gross Amount: ${totalAmount}
            Item Details Total: ${itemDetailsTotal}
            Difference: ${totalAmount - itemDetailsTotal}`);
    }

    let redirectUrl = "";
    const env = process.env.NODE_ENV || 'development';
    if (platform === 'mobile') {
        if (env === 'production') {
            redirectUrl = process.env.MIDTRANS_REDIRECT_URL_PRODUCTION_MOBILE ||
                'marketplacemobile://payment/callback';
        } else {
            redirectUrl = process.env.MIDTRANS_REDIRECT_URL_MOBILE ||
                'marketplacemobile://payment/callback';
        }
    } else {
        if (env === 'production') {
            redirectUrl = process.env.MIDTRANS_REDIRECT_URL_PRODUCTION_WEB ||
                'https://yourdomain.com/cart';
        } else {
            redirectUrl = process.env.MIDTRANS_REDIRECT_URL_WEB ||
                'http://localhost:5173/cart';
        }
    }

    const params = {
        transaction_details: {
            order_id: `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            gross_amount: totalAmount,
        },
        item_details: itemDetails,
        callbacks: {
            finish: redirectUrl,
            error: redirectUrl,
            pending: redirectUrl
        },
    };

    return await paymentRepository.createTransaction(params);
}