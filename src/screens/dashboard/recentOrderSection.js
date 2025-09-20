"use client";

import Button from "@/components/ui/button";
import PurchasedProductsModal from "@/components/ui/purchasedProductsModal";
import { formatDate } from "@/lib/utils";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReceipt } from "@fortawesome/free-solid-svg-icons";

const RecentOrderSection = ({ orders }) => {
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <>
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gray-100/80 px-6 py-3">
            <div className="grid grid-cols-12 text-sm font-semibold text-gray-600">
              <div className="col-span-1">#</div>
              <div className="col-span-3">Buyer</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2">Total</div>
              <div className="col-span-2">Payment</div>
              <div className="col-span-2 text-right">Products</div>
            </div>
          </div>

          {orders?.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {orders.map((order, key) => (
                <li key={order.id} className="px-6">
                  <div className="grid grid-cols-12 items-center py-3 text-gray-700">
                    <div className="col-span-1">{key + 1}</div>
                    <div className="col-span-3">{order.buyer.customerName}</div>
                    <div className="col-span-2">{formatDate(order.SODateTime)}</div>
                    <div className="col-span-2">{order.grandTotalPrice}</div>
                    <div className="col-span-2">{order.paymentMode}</div>
                    <div className="col-span-2 flex justify-end">
                      <Button
                        type="button"
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        onClick={() => {
                          setIsProductModalOpen(true);
                          setSelectedOrder(order);
                        }}
                      >
                        <FontAwesomeIcon icon={faReceipt} />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-6 py-6 text-center text-gray-500">
              No Orders Found.
            </div>
          )}
        </div>
      </div>

      {isProductModalOpen && (
        <PurchasedProductsModal
          setIsOpen={setIsProductModalOpen}
          products={selectedOrder?.salesTransactions}
        />
      )}
    </>
  );
};

export default RecentOrderSection;
