"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faFileInvoice
} from "@fortawesome/free-solid-svg-icons";
import {setInvoiceStatus} from "@/actions/invoiceActions"
import { useTransition } from "react";

function badgeClass(status) {
  return status === true
    ? "bg-green-500 text-white"
    : "bg-red-500 text-white";
}

function badgeName(status) {
  return status === true
    ? "PAID"
    : "UNPAID";
}

export default function InvoicesScreen({invoices}) {

  const [isPending, startTransition] = useTransition();

  const getChangeStatus = (invoiceId, currentStatus) => {
    const next = !currentStatus;
    startTransition(async () => {
      await setInvoiceStatus(invoiceId, next);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-2xl text-gray-800">Invoices</h1>

        <Link
          href="/invoices/add"
          className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-black text-white
                     shadow-md hover:bg-gray-800 transition-colors"
          aria-label="Add invoice"
          title="Add invoice"
        >
          <FontAwesomeIcon icon={faPlus} />
        </Link>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {invoices.map((inv) => (
            <div key={inv.id} className="w-full rounded-2xl bg-white shadow-sm p-4 flex items-center justify-between transition-all hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-gray-100 flex items-center justify-center">
                  <a
                    href={inv.pdfPath}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                    aria-label={`Download invoice ${inv.id}`}
                    title={`Download invoice ${inv.id}`}
                  >
                    <FontAwesomeIcon
                      icon={faFileInvoice}
                      className="text-3xl text-gray-300"
                    />
                  </a>
                </div>
                <div className="leading-tight">
                  <div className="font-extrabold tracking-wide text-gray-700">
                    INVOICE
                  </div>
                  <div className="text-sm text-gray-500">{inv.name}</div>
                </div>
              </div>

              <button
                className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${badgeClass(
                  inv.status
                )}`}
                onClick={()=>getChangeStatus(inv.id, inv.status)}
              >
                {badgeName(inv.status)}
              </button>
            </div>
        ))}
      </div>
    </div>
  );
}
