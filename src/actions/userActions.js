"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";
import { jwtTokenVerification } from "./authActions";

export const createUser = async (formData) => {
    await jwtTokenVerification();

    const salt=bcrypt.genSaltSync(5);
    const hashedPassword = await bcrypt.hash(formData.get("password"), salt);

    const data = {
        userName: formData.get("userName"),
        userType: formData.get("userType"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword")
    };

    const existingUser = await db.adminUser.findUnique({
        where : {
            userName: data.userName
        }
    })

    if(existingUser){
        return redirect('/users/add?errorMessage= Username already exist.');
    }

    await db.adminUser.create({
        data:{
            userName: data.userName,
            userType: data.userType,
            password: hashedPassword,
        }
    });

    revalidatePath("/users", "page");
    redirect("/users");
}

export const getUsers = async ()=> {
    await jwtTokenVerification();

    return await db.adminUser.findMany();
}

export const getUniqueUser = async (userId)=> {
    await jwtTokenVerification();

    return await db.adminUser.findUnique({
        where:{
            id: parseInt(userId)
        }
    });
}

export const updateUser = async (formData)=>{
    await jwtTokenVerification();

    const userId = Number(formData.get("userId"));

     const data = {
        userName: formData.get("userName"),
        userType: formData.get("userType"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword")
    };

    if(data.password){
        const salt=bcrypt.genSaltSync(5);
        const hashedPassword = await bcrypt.hash(formData.get("password"), salt);
    }

    await db.adminUser.update({
        where: {
            id: parseInt(userId)
        },
        data: {
            userName: data.userName,
            userType: data.userType,
            ...(data.password && {hashedPassword})
        }
    })

    revalidatePath("/users", "page");
    redirect("/users");
}

export async function deleteUser(userId){
    await jwtTokenVerification();

    await db.adminUser.delete({
        where: {
            id: userId
        }
    })

    revalidatePath("/users", "page");
}