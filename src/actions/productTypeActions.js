"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { jwtTokenVerification } from "./authActions";

export const createProductType = async (formData) => {
    await jwtTokenVerification();

    const data = {
        name: formData.get("name"),
    };

    const existingProductType = await db.productType.findUnique({
        where:{
            name: data.name
        }
    });

    if(existingProductType) {
        redirect('/product-type/add?errorMessage= Product Type already exist')
    }

    await db.productType.create({
        data:{
            name: data.name
        }
    })

    revalidatePath("/product-type", "page");
    redirect("/product-type");
}

export const getProductType = async ()=> {
    await jwtTokenVerification();

    return await db.productType.findMany();
}

export const getUniqueProductType = async (productTypeId)=> {
    await jwtTokenVerification();

    return await db.productType.findUnique({
        where:{
            id: parseInt(productTypeId)
        }
    });
}

export const updateProductType = async (formData)=>{
    await jwtTokenVerification();

    const productTypeId = Number(formData.get("productTypeId"));

    const data = {
        name: formData.get("name"),
    };

    await db.productType.update({
        where: {
            id: parseInt(productTypeId)
        },
        data: {
            name: data.name,
        }
    })

    revalidatePath("/product-type", "page");
    redirect("/product-type");
}

export async function deleteProductType(productTypeId){
    await jwtTokenVerification();

    await db.productType.delete({
        where: {
            id: productTypeId
        }
    })

    revalidatePath("/product-type", "page");
}