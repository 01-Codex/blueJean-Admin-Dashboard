"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

const Buyers = ({ buyers }) => {
  const handleDownloadCSV = () => {
    if (!buyers?.length) return;

    const headers = ["Sr. No.", "Name", "Email", "Address", "City"];
    const rows = buyers.map((b, i) => [
      i + 1,
      b.customerName,
      b.email,
      b.address,
      b.city,
    ]);

    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "buyers.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-2xl text-gray-800">
          User Management
        </h1>

        <button
          onClick={handleDownloadCSV}
          className="h-9 w-9 inline-flex cursor-pointer items-center justify-center rounded-full bg-green-600 text-white shadow-md hover:bg-green-700 transition-colors"
          aria-label="Download CSV"
          title="Download CSV"
        >
          <FontAwesomeIcon icon={faDownload} />
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-gray-100/80 px-6 py-3">
          <div className="grid grid-cols-12 text-sm font-semibold text-gray-600">
            <div className="col-span-1">Sr. No.</div>
            <div className="col-span-3">Name</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-3">Address</div>
            <div className="col-span-2">City</div>
          </div>
        </div>

        <ul className="divide-y divide-gray-100">
          {buyers.length > 0 ? (
            buyers.map((buyer, i) => (
              <li key={buyer.id} className="px-6">
                <div className="grid grid-cols-12 items-center py-3 text-gray-700">
                  <div className="col-span-1">{i + 1}</div>
                  <div className="col-span-3">{buyer.customerName}</div>
                  <div className="col-span-3">{buyer.email}</div>
                  <div className="col-span-3">{buyer.address}</div>
                  <div className="col-span-2">{buyer.city}</div>
                </div>
              </li>
            ))
          ) : (
            <li className="px-6 py-6 text-center text-gray-500">
              No Buyers Found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Buyers;
