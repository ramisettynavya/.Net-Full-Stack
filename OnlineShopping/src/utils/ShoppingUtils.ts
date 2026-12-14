export namespace ShoppingUtils {

    let counter = 1000;

    export function calculateTotal(
        price: number,
        quantity: number
    ): number {
        return price * quantity;
    }

    export function calculateDiscount(
        total: number,
        couponCode?: string
    ): number {

        if (couponCode === "SAVE10")
            return total * 0.1;

        if (couponCode === "SAVE20")
            return total * 0.2;

        return 0;
    }

    export function generateOrderId(): string {
        counter++;
        return `ORD${counter}`;
    }
}