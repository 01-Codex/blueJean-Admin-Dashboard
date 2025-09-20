"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faPenToSquare,
  faTrash,
  faDownload
} from "@fortawesome/free-solid-svg-icons";
import { deleteProduct } from "@/actions/productActions";
import Button from "@/components/ui/button";

export default function ProductsScreen({ products }) {
  const handleDelete = async (selectedId) => {
    await deleteProduct(selectedId);
  };

  const handleDownloadCSV = () => {
    if (!products?.length) return;

    const headers = ["ID", "Name", "Product Type", "MRP", "Selling Price", "Status"];
    const rows = products.map((p) => [
      p.id,
      p.name,
      p.productType?.name ?? "-",
      p.mrp,
      p.sellPrice,
      p.isActive ? "Active" : "Inactive",
    ]);

    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", "products.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-2xl text-gray-800">Products</h1>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadCSV}
            className="h-9 w-9 inline-flex cursor-pointer items-center justify-center rounded-full bg-green-600 text-white shadow-md hover:bg-green-700 transition-colors"
            aria-label="Download CSV"
            title="Download CSV"
          >
            <FontAwesomeIcon icon={faDownload} />
          </button>

          <Link
            href="/products/add"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-black text-white
                       shadow-md hover:bg-gray-800 transition-colors"
            aria-label="Add products"
            title="Add products"
          >
            <FontAwesomeIcon icon={faPlus} />
          </Link>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-gray-100/80 px-6 py-3">
          <div className="grid grid-cols-12 text-sm font-semibold text-gray-600">
            <div className="col-span-2">Product</div>
            <div className="col-span-2">Product Type</div>
            <div className="col-span-2">MRP</div>
            <div className="col-span-2 text-right">Selling Price</div>
            <div className="col-span-2 text-right">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
        </div>

        <ul className="divide-y divide-gray-100">
          {products.map((p) => (
            <li key={p.id} className="px-6">
              <div className="grid grid-cols-12 items-center py-3">
                <div className="col-span-2 text-gray-700">
                  <Image
                    src={"/" + p.image}
                    alt="Product"
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-12 h-12 rounded-3xl"
                  />
                </div>
                <div className="col-span-2">{p.productType?.name ?? "-"}</div>
                <div className="col-span-2">{p.mrp}</div>
                <div className="col-span-2 text-right">{p.sellPrice}</div>
                <div className="col-span-2 text-right">
                  {p.isActive ? "Active" : "Inactive"}
                </div>

                <div className="col-span-2">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/products/edit/${p.id}`}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Edit"
                      aria-label={`Edit ${p.name}`}
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </Link>
                    <Button
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Delete"
                      aria-label={`Delete ${p.name}`}
                      onClick={() => handleDelete(p.id)}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
