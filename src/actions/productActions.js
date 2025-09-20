"use server";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import path from "path";
import fs from "fs";
import { writeFile, mkdir } from "fs/promises";
import { revalidatePath } from "next/cache";
import { jwtTokenVerification } from "./authActions";

export const getProducts = async ()=> {
    await jwtTokenVerification();

    return await db.product.findMany({
        include: {
            productType:true
        }
    });
}

const UPLOAD_DIR = path.resolve("public/uploads");

export const createProduct = async (formData) => {
  await jwtTokenVerification();

  const data = {
        name: formData.get("name"),
        description: formData.get("description"),
        sellPrice: formData.get("sellPrice"),
        mrp: formData.get("mrp"),
        smallSize: formData.get("smallSize"),
        mediumSize: formData.get("mediumSize"),
        largeSize: formData.get("largeSize"),
        productTypeId: formData.get("productTypeId"),
        isActive: formData.get("isActive"),
    };

    if (!data.productTypeId || Number.isNaN(data.productTypeId)) {
        redirect("/products/add?errorMessage=Invalid productTypeId");
    }

    const productType = await db.productType.findUnique({
        where: {
            id: parseInt(data.productTypeId)
        }
    })

    if(!productType){
        redirect('/products/add?errorMessage= Product Type not found')
    }

    const file = formData.get("image");
    let imagePath = "";

    if(file) {
        const bytes= await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        if(!fs.existsSync(UPLOAD_DIR)){
            fs.mkdirSync(UPLOAD_DIR);
        }
        const filename= Date.now()+path.extname(file.name);
        imagePath= `uploads/${filename}`;

        const fullPath = path.join(process.cwd(), "public", imagePath);

        await writeFile(fullPath, buffer)
    }

    const totalStock = parseInt(data.smallSize)+parseInt(data.mediumSize)+parseInt(data.largeSize);

    await db.product.create({
        data: {
        name: data.name,
        description: data.description,
        sellPrice: parseFloat(data.sellPrice),
        mrp: parseFloat(data.mrp),
        smallSize: parseInt(data.smallSize),
        mediumSize: parseInt(data.mediumSize),
        largeSize: parseInt(data.largeSize),
        isActive: data.isActive === "on" || data.isActive === "true",
        productType: { connect: { id: parseInt(data.productTypeId) } },
        image: imagePath,
        currentStock: totalStock
        },
    });

    redirect("/products?successMessage=Product created");

}

export async function updateProduct(formData) {
  await jwtTokenVerification();

  const id = Number(formData.get("id"));
  if (!id) redirect("/products?errorMessage=Invalid product id");

  const productTypeId = formData.get("productTypeId") ? parseInt(formData.get("productTypeId"), 10) : null;
  if (!productTypeId || Number.isNaN(productTypeId)) {
    redirect("/products/edit/" + id + "?errorMessage=Invalid productTypeId");
  }

  const data = {
    name: formData.get("name") ?? "",
    description: formData.get("description") ?? "",
    sellPrice: formData.get("sellPrice") ? Number(formData.get("sellPrice")) : null,
    mrp: formData.get("mrp") ? Number(formData.get("mrp")) : null,
    smallSize: formData.get("smallSize") ? parseInt(formData.get("smallSize"), 10) : 0,
    mediumSize: formData.get("mediumSize") ? parseInt(formData.get("mediumSize"), 10) : 0,
    largeSize: formData.get("largeSize") ? parseInt(formData.get("largeSize"), 10) : 0,
    isActive: (() => {
      const v = formData.get("isActive");
      return v === "on" || v === "true" || v === true;
    })(),
  };

  let imagePath = null;
  const file = formData.get("image");
  if (file && typeof file === "object" && "arrayBuffer" in file && file.size > 0) {
    await mkdir(UPLOAD_DIR, { recursive: true });
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = path.extname(file.name || "") || ".bin";
    const filename = `${Date.now()}${ext}`;
    imagePath = path.join("uploads", filename);
    const fullPath = path.join(process.cwd(), "public", imagePath);
    await writeFile(fullPath, buffer);
  }

  const totalStock = (data.smallSize || 0) + (data.mediumSize || 0) + (data.largeSize || 0);

  await db.product.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
      sellPrice: data.sellPrice,
      mrp: data.mrp,
      smallSize: data.smallSize,
      mediumSize: data.mediumSize,
      largeSize: data.largeSize,
      isActive: data.isActive,
      productType: { connect: { id: productTypeId } },
      ...(imagePath ? { image: imagePath } : {}),
      currentStock: totalStock,
    },
  });

  redirect("/products?successMessage=Product updated");
}

export async function getUniqueProduct(id) {
  await jwtTokenVerification();

  const pid = Number(id);
  if (!pid) redirect("/products?errorMessage=Invalid product id");

  return db.product.findUnique({
    where: { id: pid },
    select: {
      id: true,
      name: true,
      description: true,
      sellPrice: true,
      mrp: true,
      smallSize: true,
      mediumSize: true,
      largeSize: true,
      isActive: true,
      image: true,
      currentStock: true,
      productTypeId: true,
      productType: { select: { id: true, name: true } },
    },
  });
}

export async function deleteProduct(productId){
    await db.product.delete({
        where: {
            id: productId
        }
    })

    revalidatePath("/products", "page");
}