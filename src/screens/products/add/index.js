"use client";

import Link from "next/link";
import Label from "@/components/ui/label";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronDown, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useSearchParams } from "next/navigation";
import { createProduct } from "@/actions/productActions";

export default function AddProductScreen({productTypes}) {
  const sp = useSearchParams();
  const errorMessage = sp.get("errorMessage");

  return (
<div className="space-y-10">
      <div className="flex items-center gap-3">
        <Link
          href="/products"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
          aria-label="Back"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
        <h1 className="text-3xl font-semibold text-gray-800">Add Product</h1>
      </div>

      <form
        action={createProduct}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-14 max-w-6xl"
      >
        {
          errorMessage && (
            <div className="col-span-2 rounded-xl px-5 py-3 bg-red-50 ">
              <span className="text-red-500 col-span-2 text-md my-0 font-500">{errorMessage}</span>
            </div>
          )
        }
        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Product Name
          </Label>
          <Input
            type="text"
            name="name"
            placeholder="Enter product name"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Product Type
          </Label>

          <div className="relative">
            <select
              name="productTypeId"
              defaultValue=""
              className="h-14 w-full appearance-none rounded-l-xl border border-gray-200 bg-gray-50
                         pr-16 pl-5 text-gray-700 placeholder:text-gray-400
                         shadow-[inset_0_1px_0_rgba(0,0,0,0.03)]
                         focus:bg-white focus:border-gray-300 focus:outline-none
                         focus:ring-4 focus:ring-gray-100"
            >

                    {productTypes?.length
                        ? productTypes.map((productType) => (
                            <option value={productType.id} key={productType.id}>
                            {productType.name}
                            </option>
                        ))
                        : <option disabled>No product types found</option>
                }
            </select>

            <div className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-r-xl
                            border border-l-0 border-gray-200 bg-gray-50
                            flex items-center justify-center">
              <FontAwesomeIcon icon={faChevronDown} className="text-gray-400" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            MRP
          </Label>
          <Input
            type="number"
            name="mrp"
            placeholder="Enter MRP"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Selling Price
          </Label>
          <Input
            type="number"
            name="sellPrice"
            placeholder="Enter selling price"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Image
          </Label>
          <Input
            type="file"
            name="image"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Stock of small size
          </Label>
          <Input
            type="number"
            name="smallSize"
            placeholder="Enter stock of small size"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Stock of medium size
          </Label>
          <Input
            type="number"
            name="mediumSize"
            placeholder="Enter stock of medium size"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Stock of large size
          </Label>
          <Input
            type="number"
            name="largeSize"
            placeholder="Enter stock of large size"
          />
        </div>

        <div className="grid gap-2">
            <Label required> Product Status Active </Label>
            <input type="checkbox" name="isActive" />
        </div>

        <div className="grid gap-2 col-span-2">
            <Label required> Description </Label>
            <textarea name="description" rows={5} placeholder="Enter product description" />
        </div>

        <div className="md:col-span-2">
          <Button
            className="inline-flex items-center gap-3 h-12 px-7 rounded-xl
                       bg-emerald-500 text-white font-semibold tracking-wider uppercase
                       hover:bg-emerald-600 active:scale-[.99] transition
                       shadow-[0_6px_16px_rgba(16,185,129,0.25)]"
            type="submit"
          >
            Submit
            <FontAwesomeIcon icon={faChevronRight} className="opacity-90" />
          </Button>
        </div>
      </form>
    </div>
  );
}
