"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/button";
import Label from "@/components/ui/label";
import Input from "@/components/ui/input";
import { updateProduct } from "@/actions/productActions";

export default function EditProduct({ product, productTypes }) {
  const sp = useSearchParams();
  const errorMessage = sp.get("errorMessage");

  const imgSrc = product?.image
    ? (product.image.startsWith("http") ? product.image : `/${String(product.image).replace(/^\/+/, "")}`)
    : "/vercel.svg";

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-3">
        <Link href="/products" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300" aria-label="Back">
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
        <h1 className="text-3xl font-semibold text-gray-800">Edit Product</h1>
      </div>

      <form action={updateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-14 max-w-6xl">
        {errorMessage && (
          <div className="col-span-2 rounded-xl px-5 py-3 bg-red-50">
            <span className="text-red-500">{errorMessage}</span>
          </div>
        )}

        <input type="hidden" name="id" value={product?.id || ""} />

        <div className="space-y-3">
          <Label required>Product Name</Label>
          <Input type="text" name="name" defaultValue={product?.name || ""} placeholder="Enter product name" />
        </div>

        <div className="space-y-3">
          <Label required>Product Type</Label>
          <div className="relative">
            <select
              name="productTypeId"
              defaultValue={product?.productTypeId ?? ""}
              required
              className="h-14 w-full appearance-none rounded-l-xl border border-gray-200 bg-gray-50 pr-16 pl-5 text-gray-700"
            >
              <option value="" disabled>-- Select a product type --</option>
              {productTypes?.map((pt) => (
                <option key={pt.id} value={pt.id}>{pt.name}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-r-xl border border-l-0 border-gray-200 bg-gray-50 flex items-center justify-center">
              <FontAwesomeIcon icon={faChevronDown} className="text-gray-400" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label required>MRP</Label>
          <Input type="number" name="mrp" defaultValue={product?.mrp ?? ""} placeholder="Enter MRP" />
        </div>

        <div className="space-y-3">
          <Label required>Selling Price</Label>
          <Input type="number" name="sellPrice" defaultValue={product?.sellPrice ?? ""} placeholder="Enter selling price" />
        </div>

        <div className="space-y-3">
          <Label required>Image</Label>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20">
              <Image src={imgSrc} alt="Product" fill className="object-contain" />
            </div>
            <Input type="file" name="image" />
          </div>
        </div>

        <div className="space-y-3">
          <Label required>Stock of small size</Label>
          <Input type="number" name="smallSize" defaultValue={product?.smallSize ?? 0} />
        </div>

        <div className="space-y-3">
          <Label required>Stock of medium size</Label>
          <Input type="number" name="mediumSize" defaultValue={product?.mediumSize ?? 0} />
        </div>

        <div className="space-y-3">
          <Label required>Stock of large size</Label>
          <Input type="number" name="largeSize" defaultValue={product?.largeSize ?? 0} />
        </div>

        <div className="grid gap-2">
          <Label required>Product Status Active</Label>
          <input type="checkbox" name="isActive" defaultChecked={!!product?.isActive} />
        </div>

        <div className="grid gap-2 col-span-2">
          <Label required>Description</Label>
          <textarea name="description" rows={5} defaultValue={product?.description ?? ""} placeholder="Enter product description" />
        </div>

        <div className="md:col-span-2">
          <Button type="submit" className="inline-flex items-center gap-3 h-12 px-7 rounded-xl bg-emerald-500 text-white">
            Submit
            <FontAwesomeIcon icon={faChevronRight} className="opacity-90" />
          </Button>
        </div>
      </form>
    </div>
  );
}
