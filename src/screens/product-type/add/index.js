"use client";

import Link from "next/link";
import Label from "@/components/ui/label";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useSearchParams } from "next/navigation";
import { createProductType } from "@/actions/productTypeActions";

const AddProductType= ({searchParams}) => {

    const sp = useSearchParams();
    const errorMessage = sp.get("errorMessage");

    return(
    <div className="space-y-10">
      <div className="flex items-center gap-3">
        <Link
          href="/product-type"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
          aria-label="Back"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
        <h1 className="text-3xl font-semibold text-gray-800">Add Product Type</h1>
      </div>

      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-14 max-w-6xl"
        action={createProductType}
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
            Product Type
          </Label>
          <Input
            type="text"
            name="name"
            placeholder="Enter product type"
          />
        </div>

        <div className="space-y-3">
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
    )
}

export default AddProductType;