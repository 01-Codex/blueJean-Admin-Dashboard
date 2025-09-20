import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, {params}) {
    try {
        const productId = params.productId;
        const product = await db.product.findUnique({
            include: {
                productType: true
            },
            where: {
                id: parseInt(productId),
                isActive: true
            }
        });

        if(!product){
            return NextResponse.json(
                {
                    message: "Product not found",
                },
                {
                    status: 404
                }
            )
        }

        return NextResponse.json(
                {
                    message: "Product details fetch successfully",
                    data: product
                }
            )

    } catch {
        return NextResponse.json(
            {
                message: "Something went wrong",
                error: error.message
            },
            {
                status: 500
            }
        )
    }

}