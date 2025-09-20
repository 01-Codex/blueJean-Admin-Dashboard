import { NextResponse } from "next/server";
import {db} from "@/lib/db";

export async function GET(){
    try{
        const productTypes = await db.productType.findMany();

        return NextResponse.json({
            status:200,
            message:"Products Type fetched successfully",
            data:productTypes
        });

    } catch(error){
        return NextResponse.json({
            message: "Something went wrong",
            error:error.message
        }, {
            status:500
        })
    }
}