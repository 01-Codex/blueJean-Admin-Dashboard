"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faPenToSquare,
  faWarehouse,
  faTrash,
  faDownload
} from "@fortawesome/free-solid-svg-icons";
import { deleteProductType } from "@/actions/productTypeActions";
import Button from "@/components/ui/button";

const ProductTypes = ({ productTypes }) => {
  const handleDelete = async (selectedId) => {
    await deleteProductType(selectedId);
  };

  const handleDownloadCSV = () => {
    if (!productTypes?.length) return;

    const headers = ["ID", "Name"];
    const rows = productTypes.map((pt) => [pt.id, pt.name]);
    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "product_types.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-2xl text-gray-800">Product Types</h1>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadCSV}
            className="h-9 w-9 cursor-pointer inline-flex items-center justify-center rounded-full bg-green-600 text-white shadow-md hover:bg-green-700 transition-colors"
            aria-label="Download CSV"
            title="Download CSV"
          >
            <FontAwesomeIcon icon={faDownload} />
          </button>

          <Link
            href="/product-type/add"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-black text-white
                       shadow-md hover:bg-gray-800 transition-colors"
            aria-label="Add product type"
            title="Add product type"
          >
            <FontAwesomeIcon icon={faPlus} />
          </Link>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-gray-100/80 px-6 py-3">
          <div className="grid grid-cols-12 text-sm font-semibold text-gray-600">
            <div className="col-span-1"></div>
            <div className="col-span-2">ID</div>
            <div className="col-span-7">Name</div>
            <div className="col-span-2 text-right">Action</div>
          </div>
        </div>

        <ul className="divide-y divide-gray-100">
          {productTypes.map((pt) => (
            <li key={pt.id} className="px-6">
              <div className="grid grid-cols-12 items-center py-3">
                <div className="col-span-1">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 ring-1 ring-gray-200">
                    <FontAwesomeIcon icon={faWarehouse} className="text-gray-400" />
                  </span>
                </div>

                <div className="col-span-2 text-gray-700">{pt.id}</div>
                <div className="col-span-7 text-gray-700">{pt.name}</div>

                <div className="col-span-2">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/product-type/edit/${pt.id}`}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Edit"
                      aria-label={`Edit ${pt.name}`}
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </Link>
                    <Button
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Delete"
                      aria-label={`Delete ${pt.name}`}
                      onClick={() => handleDelete(pt.id)}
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
};

export default ProductTypes;
