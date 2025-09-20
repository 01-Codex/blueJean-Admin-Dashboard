"use client";

import Link from "next/link";
import Label from "@/components/ui/label";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useSearchParams } from "next/navigation";
import { createInvoice } from "@/actions/invoiceActions";

const AddInvoice = ({products}) => {

    const sp = useSearchParams();
    const errorMessage = sp.get("errorMessage");

    return(
    <div className="space-y-10">
      <div className="flex items-center gap-3">
        <Link
          href="/invoices"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
          aria-label="Back"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
        <h1 className="text-3xl font-semibold text-gray-800">Add Invoice</h1>
      </div>

      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-14 max-w-6xl"
        action={createInvoice}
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
            Customer Address
          </Label>
          <Input
            type="text"
            name="customerAddress"
            placeholder="Enter customer address"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Delivery Address
          </Label>
          <Input
            type="text"
            name="deliveryAddress"
            placeholder="Enter delivery address"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Due date
          </Label>
          <Input
            type="date"
            name="dueDate"
            placeholder="Enter due date"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Delivery date
          </Label>
          <Input
            type="date"
            name="deliveryDate"
            placeholder="Enter delivery date"
          />
        </div>

        <div className="space-y-3 md:col-span-2">
          <Label className="text-[22px] text-gray-600 font-medium" required>Products & Quantities</Label>
          <div className="space-y-3">
            {products.map((p, idx) => (
              <div key={p.id} className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 px-4 py-3">
                <span className="text-gray-700">{p.name}</span>
                <input type="hidden" name={`productId_${idx}`} value={p.id} />
                <input
                  type="number"
                  min={0}
                  name={`qty_${idx}`}
                  placeholder="0"
                  className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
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

export default AddInvoice;